// 자동화 게시 기록과 GitHub Actions 실행 결과를 src/data/automation-stats.json에 저장합니다.
// 비공개 저장소도 읽으므로 저장소 주인이 로그인한 gh CLI가 필요합니다.
// 공개 화면에는 날짜별 게시 수와 실행 횟수만 남기고, 글 내용이나 계정 정보는 저장하지 않습니다.
// 사용법: node scripts/update-automation-stats.mjs
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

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

// 기묘한 기록의 제작 DB는 암호화되어 읽을 수 없습니다. 채널 공개 피드에서 올라간 날짜를 셉니다.
// 피드에는 최근 15개만 있어, 그보다 앞선 날짜는 지난번에 저장한 숫자를 이어 씁니다.
const YOUTUBE_CHANNEL = 'UCfsa3A5fXU-SFg7uvcmtDPg';
async function youtube() {
  const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${YOUTUBE_CHANNEL}`);
  if (!res.ok) throw new Error(`YouTube 피드를 받지 못했습니다: ${res.status}`);
  const feed = [...(await res.text()).matchAll(/<entry>[\s\S]*?<published>([^<]+)/g)].map((m) => kstDate(Date.parse(m[1])));
  if (feed.length === 0) throw new Error('YouTube 피드에 영상이 없습니다');
  const oldest = feed.reduce((a, d) => (d < a ? d : a));
  const old = JSON.parse(readFileSync('src/data/automation-stats.json', 'utf8'));
  if (feed.length >= 15 && old.to < kstDate(Date.parse(oldest) - 86400e3))
    throw new Error(`${old.to}과 ${oldest} 사이의 YouTube 기록이 빕니다. 채널에서 직접 확인해 주세요.`);
  const before = old.posts
    .find((p) => p.id === 'strangerecords')
    .counts.flatMap((n, i) => Array(n).fill(kstDate(Date.parse(old.from) + i * 86400e3)));
  return [...before.filter((d) => d < oldest), ...feed];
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
  // 같은 날 상태를 여러 번 저장하므로 게시한 날짜만 셉니다. 이미 게시를 확인한 날의 커밋은 열지 않습니다.
  const days = new Set();
  for (let page = 1; page <= 10; page++) {
    const list = json(`repos/${OWNER}/IssueFlow-/commits?sha=state&path=status.json&since=${from}T00:00:00%2B09:00&per_page=100&page=${page}`);
    for (const c of list) {
      if (days.has(kstDate(Date.parse(c.commit.author.date)))) continue;
      const s = JSON.parse(file('IssueFlow-', 'status.json', c.sha).toString('utf8'));
      if (s.status === 'PUBLISHED') days.add(s.date);
    }
    if (list.length < 100) break;
  }
  return [...days];
}

function facebook() {
  // 하루발견은 Facebook에 미리 예약해 둡니다. 게시된 글과, 날짜가 지난 예약 글을 셉니다.
  const list = JSON.parse(file('haru-discovery', 'history.json', 'state').toString('utf8'));
  return list.filter((x) => x.status === 'PUBLISHED' || (x.status === 'SCHEDULED' && x.date <= to)).map((x) => x.date);
}

function tiktok() {
  // 조랭이는 다음 날 아침 게시로 예약합니다. 게시된 영상과, 날짜가 지난 예약 영상을 예약한 날짜로 셉니다.
  // 예약 시각은 연도 없이 "12월 29일 07:30"으로 적혀 있어 만든 날짜보다 이르면 다음 해로 봅니다.
  const read = (name) => JSON.parse(file('ImJR', name, 'state').toString('utf8'));
  const jobs = new Map(read('animal_video_jobs.json').map((j) => [j.id, j]));
  const dateOf = (h) => {
    const job = jobs.get(h.job_id);
    const m = /^(\d+)월 (\d+)일/.exec(job?.post_at ?? '');
    if (!m) return kstDate(Date.parse(h.published_at ?? h.created_at));
    const md = `${m[1].padStart(2, '0')}-${m[2].padStart(2, '0')}`;
    const year = Number(job.date.slice(0, 4));
    return `${md < job.date.slice(5) ? year + 1 : year}-${md}`;
  };
  return read('animal_video_history.json')
    .filter((h) => h.publish_status === 'POSTED' || h.publish_status === 'SCHEDULED')
    .map((h) => ({ status: h.publish_status, date: dateOf(h) }))
    .filter((x) => x.status === 'POSTED' || x.date <= to)
    .map((x) => x.date);
}

// 워크플로 실행 결과만 셉니다. 2026-12-08부터 네 브리핑 서비스는 digest 모드(카톡 대신 결과만 기록)지만
// 같은 daily.yml이 돌므로 숫자는 그대로 맞습니다. 카톡은 MorningBrief가 하루 1건 보내며, 백업 cron 실행도 각각 한 번씩 셉니다.
const WORKFLOWS = [
  ['strangerecords', 'StrangeRecords', 'daily-shorts.yml'],
  ['factbok', 'FactBokAI', 'daily.yml'],
  ['issueflow', 'IssueFlow-', 'daily.yml'],
  ['imjr', 'ImJR', 'daily.yml'],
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
    { id: 'strangerecords', counts: count(await youtube()) },
    { id: 'factbok', counts: count(instagram()) },
    { id: 'techlog', counts: count(blog()) },
    { id: 'issueflow', counts: count(threads()) },
    { id: 'haru-discovery', counts: count(facebook()) },
    { id: 'imjr', counts: count(tiktok()) },
  ],
  runs,
};
writeFileSync('src/data/automation-stats.json', JSON.stringify(stats) + '\n');
console.log(stats.from, '~', stats.to);
stats.posts.forEach((p) => console.log(p.id, p.counts.reduce((a, b) => a + b, 0), p.counts.join('')));
runs.forEach((r) => console.log(r.id, `${r.success}/${r.total}`));
