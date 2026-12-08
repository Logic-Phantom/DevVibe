// 자동화 게시 기록과 GitHub Actions 실행 결과를 src/data/automation-stats.json에 저장합니다.
// 비공개 저장소도 읽으므로 저장소 주인이 로그인한 gh CLI가 필요합니다(Node 22.13 이상).
// 공개 화면에는 날짜별 게시 수와 실행 횟수만 남기고, 글 내용이나 계정 정보는 저장하지 않습니다.
// 사용법: node scripts/update-automation-stats.mjs
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const DAYS = 30;
const OWNER = 'Logic-Phantom';
const gh = (path, raw = false) =>
  execFileSync('gh', ['api', path, ...(raw ? ['-H', 'Accept: application/vnd.github.raw'] : [])], {
    maxBuffer: 200 * 1024 * 1024,
  });
const json = (path) => JSON.parse(gh(path).toString('utf8'));
const file = (repo, path, ref) => gh(`repos/${OWNER}/${repo}/contents/${path}?ref=${ref}`, true);

// 오늘은 아직 끝나지 않았으므로 어제(한국 시간)까지 셉니다.
const kstDate = (ms) => new Date(ms + 9 * 3600e3).toISOString().slice(0, 10);
const dates = Array.from({ length: DAYS }, (_, i) => kstDate(Date.now() - (DAYS - i) * 86400e3));
const [from, to] = [dates[0], dates[DAYS - 1]];

const count = (list) => {
  const m = new Map();
  list.forEach((d) => m.set(d, (m.get(d) ?? 0) + 1));
  return dates.map((d) => m.get(d) ?? 0);
};

function youtube() {
  const dir = mkdtempSync(join(tmpdir(), 'stats-'));
  try {
    const path = join(dir, 'db.sqlite');
    writeFileSync(path, file('StrangeRecords', 'database.sqlite', 'pipeline-state'));
    const db = new DatabaseSync(path, { readOnly: true });
    const rows = db
      .prepare("SELECT uploaded_at AS t FROM jobs WHERE status = 'success' AND youtube_video_id IS NOT NULL AND uploaded_at IS NOT NULL")
      .all();
    db.close();
    return rows.map((r) => kstDate(Date.parse(r.t)));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

function instagram() {
  const lines = (p) =>
    file('FactBokAI', p, 'state').toString('utf8').split('\n').filter((l) => l.trim()).map((l) => JSON.parse(l));
  return [
    ...lines('data/cards.jsonl').filter((x) => x.status === 'PUBLISHED').map((x) => x.date),
    ...lines('data/history.jsonl').filter((x) => x.status === 'PUBLISHED' && x.published_media_id).map((x) => x.created_date),
  ];
}

function blog() {
  const days = new Set();
  for (let page = 1; page <= 5; page++) {
    const list = json(`repos/${OWNER}/TechLog/commits?path=blog-front/contents&since=${from}T00:00:00%2B09:00&per_page=100&page=${page}`);
    list
      .filter((c) => c.commit.message.startsWith('[auto]'))
      .forEach((c) => days.add(kstDate(Date.parse(c.commit.author.date))));
    if (list.length < 100) break;
  }
  return [...days];
}

function threads() {
  // 같은 날 상태를 여러 번 저장하므로, 게시한 날짜만 셉니다.
  const days = new Set();
  const list = json(`repos/${OWNER}/IssueFlow-/commits?sha=state&path=status.json&since=${from}T00:00:00%2B09:00&per_page=100`);
  for (const c of list) {
    const s = JSON.parse(file('IssueFlow-', 'status.json', c.sha).toString('utf8'));
    if (s.status === 'PUBLISHED') days.add(s.date);
  }
  return [...days];
}

function facebook() {
  // 하루발견은 Facebook에 미리 예약해 둡니다. 게시된 글과, 날짜가 지난 예약 글을 셉니다.
  const list = JSON.parse(file('haru-discovery', 'history.json', 'state').toString('utf8'));
  return list.filter((x) => x.status === 'PUBLISHED' || (x.status === 'SCHEDULED' && x.date <= to)).map((x) => x.date);
}

// 워크플로 실행 결과만 셉니다. 2026-12-08부터 네 브리핑 서비스는 digest 모드(카톡 대신 결과만 기록)지만
// 같은 daily.yml이 돌므로 숫자는 그대로 맞습니다. 카톡은 MorningBrief가 하루 1건 보내며, 백업 cron 실행도 각각 한 번씩 셉니다.
const WORKFLOWS = [
  ['strangerecords', 'StrangeRecords', 'daily-shorts.yml'],
  ['factbok', 'FactBokAI', 'daily.yml'],
  ['issueflow', 'IssueFlow-', 'daily.yml'],
  ['techlog', 'TechLog', 'daily-post.yml'],
  ['chiply', 'CHIPLY', 'daily.yml'],
  ['jarvis', 'JARVIS', 'daily.yml'],
  ['fixedcost', 'FixedCost', 'daily.yml'],
  ['subscriptionradar', 'SubscriptionRadar', 'daily.yml'],
  ['morningbrief', 'MorningBrief', 'daily.yml'],
  ['cloudrepo', 'CloudRepo', 'cloud-backup.yml'],
];
const range = encodeURIComponent(`${from}T00:00:00+09:00..${to}T23:59:59+09:00`);
// status=completed·success 필터의 total_count는 일부 실행을 빠뜨려(2026-12-08 CHIPLY 179건 중 2건 누락 확인)
// 기간 안의 실행을 모두 받아 직접 셉니다.
const runs = WORKFLOWS.map(([id, repo, wf]) => {
  const list = [];
  for (let page = 1; page <= 20; page++) {
    const { workflow_runs } = json(`repos/${OWNER}/${repo}/actions/workflows/${wf}/runs?created=${range}&per_page=100&page=${page}`);
    list.push(...workflow_runs);
    if (workflow_runs.length < 100) break;
  }
  const done = list.filter((r) => r.status === 'completed');
  return { id, total: done.length, success: done.filter((r) => r.conclusion === 'success').length };
});

const stats = {
  from,
  to,
  posts: [
    { id: 'strangerecords', counts: count(youtube()) },
    { id: 'factbok', counts: count(instagram()) },
    { id: 'techlog', counts: count(blog()) },
    { id: 'issueflow', counts: count(threads()) },
    { id: 'haru-discovery', counts: count(facebook()) },
  ],
  runs,
};
writeFileSync('src/data/automation-stats.json', JSON.stringify(stats) + '\n');
console.log(stats.from, '~', stats.to);
stats.posts.forEach((p) => console.log(p.id, p.counts.reduce((a, b) => a + b, 0), p.counts.join('')));
runs.forEach((r) => console.log(r.id, `${r.success}/${r.total}`));
