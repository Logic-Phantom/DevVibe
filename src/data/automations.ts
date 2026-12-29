// 자동화 섹션 내용. 공개 저장소 항목은 projects.ts(automation: true)에서 그대로 가져오므로
// 매일 자동 갱신은 projects.ts만 고치면 됩니다. 여기에는 비공개 저장소 항목과 화면 구성만 둡니다.
import { allProjects, repoUrl, type Project } from './projects';
import stats from './automation-stats.json';

// 플랫폼에 글·영상을 만들어 올리는 대표 자동화
export interface Publisher {
  id: string;
  name: string;
  channel: string;
  platform: string;
  time: string;
  summary: string;
  steps: { icon: string; label: string }[];
  facts: string[];
  stack: string[];
  link?: { href: string; label: string };
}

export const publishers: Publisher[] = [
  {
    id: 'strangerecords',
    name: '기묘한 기록',
    channel: 'YouTube',
    platform: 'youtube',
    time: '06:30',
    summary:
      '매일 새 주제를 골라 미스터리·역사 쇼츠를 만들고 YouTube에 올립니다. 주제 선정부터 업로드와 이력 저장까지 PC 없이 돌아갑니다.',
    steps: [
      { icon: 'search', label: '주제 조사' },
      { icon: 'file-text', label: '대본' },
      { icon: 'mic', label: '음성' },
      { icon: 'image', label: '장면·자막' },
      { icon: 'shield-check', label: '품질 검사' },
      { icon: 'upload', label: '업로드' },
      { icon: 'message-square', label: '게시글 준비' },
    ],
    facts: [
      '품질 검사에 실패하면 업로드하지 않음',
      '영상마다 다른 손그림 화풍',
      '채널 게시글은 글과 이미지까지 자동으로 준비',
    ],
    stack: ['Python', 'Gemini', 'FFmpeg', 'GitHub Actions'],
    link: { href: 'https://www.youtube.com/@strangerReocrd', label: 'YouTube 채널' },
  },
  {
    id: 'factbok',
    name: '팩폭선배',
    channel: 'Instagram',
    platform: 'instagram',
    time: '07:00',
    summary:
      '돈·직장·연애처럼 외면하기 쉬운 현실을 짚는 릴스를 매일 최대 한 편 만들어 Instagram에 올립니다. 사람이 승인한 문장만 씁니다.',
    steps: [
      { icon: 'user-check', label: '승인 문장' },
      { icon: 'layers', label: '장면 구성' },
      { icon: 'mic', label: '대사 음성' },
      { icon: 'image', label: '영상·표지' },
      { icon: 'shield-check', label: '규칙 검사' },
      { icon: 'upload', label: '게시' },
      { icon: 'chart-no-axes-column', label: '성과 수집' },
    ],
    facts: ['상황극, 사건파일, A냐 B냐, 미래 상상 네 가지 형식', '릴스 업로드에 실패하면 카드뉴스로 대체'],
    stack: ['Python', 'Instagram API', 'FFmpeg', 'GitHub Actions'],
  },
  {
    id: 'issueflow',
    name: 'IssueFlow',
    channel: 'Threads',
    platform: 'threads',
    time: '07:00',
    summary:
      '결혼·직장·세대·소비처럼 사람들이 토론할 만한 사회 이슈를 매일 하나 골라 글·이미지·카드뉴스·세로 영상 중 하나로 만들고, 검사를 통과한 것만 Threads에 올립니다.',
    steps: [
      { icon: 'search', label: '뉴스 흐름' },
      { icon: 'chart-no-axes-column', label: '공식 통계' },
      { icon: 'file-text', label: '글 작성' },
      { icon: 'image', label: '카드·영상' },
      { icon: 'shield-check', label: '정책 검사' },
      { icon: 'upload', label: '게시' },
      { icon: 'activity', label: '성과 수집' },
    ],
    facts: [
      '숫자는 한국은행 공식 통계만 쓰고, 출처가 없으면 넣지 않음',
      '의견이 갈릴 만한 주제에는 투표를 붙임',
      '연결이 끊겨도 같은 글이 두 번 올라가지 않음',
    ],
    stack: ['Python', 'Gemini', 'Threads API', 'GitHub Actions'],
    link: { href: 'https://www.threads.com/@lim_loni', label: 'Threads 계정' },
  },
  {
    id: 'haru-discovery',
    name: '하루발견',
    channel: 'Facebook',
    platform: 'facebook',
    time: '07:00',
    summary:
      '알아 두면 좋은 이야기와 세계은행 데이터를 카드뉴스로 만들어, 매일 아침 07:00에 Facebook에 올라가도록 한 달 치를 미리 예약합니다. 글은 출처에서 확인한 내용으로만 씁니다.',
    steps: [
      { icon: 'search', label: '주제 선정' },
      { icon: 'file-text', label: '출처 재확인' },
      { icon: 'chart-no-axes-column', label: '데이터 그래프' },
      { icon: 'image', label: '카드 제작' },
      { icon: 'shield-check', label: '자동 검사' },
      { icon: 'clock', label: '예약' },
      { icon: 'upload', label: '07:00 게시' },
    ],
    facts: [
      '올리기 전에 출처를 다시 열어 내용이 맞는지 확인',
      '나라끼리 비교할 때는 같은 해의 자료만 사용',
      '예약해 두므로 PC가 꺼져 있어도 게시',
    ],
    stack: ['Python', 'Playwright', 'World Bank API', 'GitHub Actions'],
  },
  {
    id: 'imjr',
    name: '조랭이',
    channel: 'TikTok',
    platform: 'tiktok',
    time: '07:30',
    summary:
      '우리 집 강아지 조랭이의 실제 사진을 바탕으로 춤추거나 요리하는 짧은 AI 영상을 매일 하나 만듭니다. 검사를 통과한 영상만 다음 날 아침 07:30에 TikTok에 올라가도록 예약합니다.',
    steps: [
      { icon: 'search', label: '장면 고르기' },
      { icon: 'image', label: '장면 사진' },
      { icon: 'user-check', label: '닮음 심사' },
      { icon: 'layers', label: '영상·음악' },
      { icon: 'shield-check', label: '품질 검사' },
      { icon: 'file-text', label: '제목·설명' },
      { icon: 'clock', label: '07:30 예약' },
    ],
    facts: [
      '조랭이와 닮지 않은 영상은 올리지 않음',
      '최근 30일 안에 쓴 장면은 다시 쓰지 않음',
      'AI로 만든 영상이라는 표시를 항상 붙임',
    ],
    stack: ['Python', 'Gemini', 'FFmpeg', 'GitHub Actions'],
  },
  {
    id: 'techlog',
    name: 'TechLog',
    channel: '기술 블로그',
    platform: 'gatsby',
    time: '00:17',
    summary:
      '매일 새벽에 기술 글과 썸네일을 만들고, 검사를 통과한 글만 블로그에 발행합니다. 글마다 조회수도 볼 수 있습니다.',
    steps: [
      { icon: 'search', label: '주제 선정' },
      { icon: 'file-text', label: '글 작성' },
      { icon: 'image', label: '썸네일' },
      { icon: 'shield-check', label: '품질 검사' },
      { icon: 'upload', label: '발행' },
      { icon: 'layers', label: '구독·검색 반영' },
      { icon: 'repeat', label: '실패 시 재시도' },
    ],
    facts: ['썸네일 배치 5종과 색 6종을 돌려 가며 사용', '실패하면 그날 안에 다시 시도'],
    stack: ['Python', 'Gemini', 'Gatsby', 'GitHub Actions'],
    link: { href: 'https://logic-phantom.github.io/', label: '블로그' },
  },
];

export interface AutomationItem {
  id: string;
  name: string;
  kind: string;
  summary: string;
  note: string;
  time: string;
  icon: boolean;
  brand: string;
  href?: string;
}

// 예약 시각과 앱 아이콘이 없을 때 쓸 플랫폼 로고
const view: Record<string, { time: string; brand: string }> = {
  issueflow: { time: '07:00', brand: 'threads' },
  'haru-discovery': { time: '07:00', brand: 'facebook' },
  imjr: { time: '07:30', brand: 'tiktok' },
  techlog: { time: '00:17', brand: 'gatsby' },
  cloudrepo: { time: '03:30', brand: 'googledrive' },
  automatehq: { time: '08:00', brand: 'cloudflare' },
  autodesk: { time: '상시', brand: 'tauri' },
};

const fromProject = (p: Project): AutomationItem => ({
  id: p.id,
  name: p.name,
  kind: p.kind,
  summary: p.summary,
  note: p.statusNote,
  time: view[p.id]?.time ?? '',
  icon: Boolean(p.icon),
  brand: view[p.id]?.brand ?? 'github',
  href: p.link?.href ?? (p.closed ? undefined : repoUrl(p.repo)),
});

const PUBLISHED = publishers.map((p) => p.id); // 위 카드로 보여 주는 것
const marked = allProjects.filter((p) => p.automation);

export const operations = marked
  .filter((p) => !PUBLISHED.includes(p.id))
  .map(fromProject);

const brief = (
  id: string,
  name: string,
  kind: string,
  summary: string,
  time: string,
  note = '아침 브리핑에 포함',
): AutomationItem => ({
  id,
  name,
  kind,
  summary,
  note,
  time,
  icon: true,
  brand: 'kakaotalk',
});

// 비공개 저장소. 개인 데이터가 들어 있어 무엇을 하는지만 적습니다.
// 2026-12-08부터 네 서비스는 카톡을 직접 보내지 않고 결과만 남기며, MorningBrief가 모아 하루 한 번 보냅니다.
export const briefings: AutomationItem[] = [
  brief(
    'morningbrief',
    '아침 브리핑',
    '하루 한 건 알림',
    '아래 네 가지 소식을 모아 짧은 카톡 한 건으로 보내고, 자세한 내용은 링크로 열어 봅니다.',
    '07:02',
    '개인 운영 중',
  ),
  brief('jarvis', '자비스', '날씨·뉴스', '오늘 날씨와 옷차림, 우산이 필요한지, 최근 주요 뉴스를 정리합니다.', '06:50'),
  brief('subscriptionradar', '서울청약알리미', '청약', '서울 아파트 청약 소식을 모으고 내가 넣을 수 있는지 알려 줍니다.', '06:50'),
  brief('fixedcost', '고정비 레이더', '가계', '메일에서 공과금과 구독료, 곧 나갈 돈을 찾아 모읍니다.', '06:50'),
  brief('chiply', 'CHIPLY', '반도체·증시', '간밤의 미국 증시와 반도체 뉴스를 출처와 함께 정리합니다.', '06:50'),
];

// 아침 브리핑 허브의 설계. 대시보드 주소와 열쇠는 개인 금액이 담긴 페이지라 적지 않습니다.
export const hubFacts = [
  '따로따로 오던 카톡을 하루 한 건으로 줄였습니다.',
  '금액이 담긴 상세 화면은 암호화해서, 카톡으로 받은 링크로만 열립니다.',
  '늦게 도착한 소식은 카톡을 또 보내지 않고 상세 화면에만 더합니다.',
];

export const automationCount = publishers.length + briefings.length + operations.length;

const everything = [...briefings, ...operations];
export const nameOf = (id: string) => [...publishers, ...everything].find((a) => a.id === id)?.name ?? id;

// 하루 일정(정해진 시각이 있는 것만). 시각은 각 저장소의 예약 설정 기준입니다.
export const schedule = [
  ...publishers.map((p) => ({ id: p.id, name: p.name, time: p.time, brand: p.platform, icon: true })),
  ...everything.map(({ id, name, time, brand, icon }) => ({ id, name, time, brand, icon })),
]
  .filter((s) => /^\d\d:\d\d$/.test(s.time))
  .sort((a, b) => a.time.localeCompare(b.time));

export { stats };
