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
      '영상마다 손그림 화풍을 무작위로 선택',
      '채널 게시글은 본문과 이미지까지 자동 생성(등록 API는 YouTube 승인 필요)',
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
    facts: ['상황극·사건파일·A냐 B냐·미래 시뮬레이션 네 형식', '릴스 업로드에 실패하면 카드뉴스로 대체'],
    stack: ['Python', 'Instagram API', 'FFmpeg', 'GitHub Actions'],
  },
  {
    id: 'issueflow',
    name: 'IssueFlow',
    channel: 'Threads',
    platform: 'threads',
    time: '07:00',
    summary:
      '결혼·직장·세대·소비처럼 사람들이 토론할 만한 사회 이슈를 매일 하나 골라 글·이미지·카드뉴스·세로 영상 중 하나로 만들고, 품질·정책 검사를 통과한 것만 Threads에 올립니다.',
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
      '숫자는 한국은행 ECOS 공식 통계만 쓰고, 출처 없는 수치는 막음',
      '논쟁이 붙을 만한 날은 투표를 붙인 글로 게시',
      '응답이 끊겨도 다시 보내지 않고 게시 상태를 조회해 중복 게시를 막음',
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
      '알아 두면 좋은 이야기와 세계은행 데이터를 카드뉴스로 만들어, 매일 아침 07:00에 Facebook에 올라가도록 한 달 치를 미리 예약합니다. 글은 출처의 실제 문장에 묶어 두어 사실을 지어낼 수 없습니다.',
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
      '게시 전에 출처 페이지를 다시 열어 근거 문장이 남아 있는지 확인',
      '나라 비교는 같은 연도의 세계은행 값끼리만',
      '예약해 두므로 PC가 꺼져 있어도 게시',
    ],
    stack: ['Python', 'Playwright', 'World Bank API', 'GitHub Actions'],
  },
  {
    id: 'techlog',
    name: 'TechLog',
    channel: '기술 블로그',
    platform: 'gatsby',
    time: '12:17',
    summary:
      '매일 점심에 기술 글과 썸네일을 만들고, 품질·SEO 검사를 통과한 글만 Gatsby 블로그에 발행합니다. RSS와 사이트맵도 함께 갱신되고 조회수는 공개로 보여 줍니다.',
    steps: [
      { icon: 'search', label: '주제 선정' },
      { icon: 'file-text', label: '글 작성' },
      { icon: 'image', label: '썸네일' },
      { icon: 'shield-check', label: '품질·SEO 검사' },
      { icon: 'upload', label: '발행' },
      { icon: 'layers', label: 'RSS·사이트맵' },
      { icon: 'repeat', label: '실패 시 재시도' },
    ],
    facts: ['썸네일 레이아웃 5종 × 테마 6종을 돌려 가며 사용', '실패하면 그날 안에 다시 시도', '발행 전 품질·SEO 검증'],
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
  techlog: { time: '12:17', brand: 'gatsby' },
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
  note = '허브로 전달',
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
    '브리핑 허브',
    '아래 네 서비스가 digest.v1 형식으로 남긴 결과를 07:15까지 기다려 모으고, 200자 이내 카톡 1건과 암호화 대시보드로 보냅니다.',
    '07:12',
    '개인 운영 중',
  ),
  brief('jarvis', '자비스', '날씨·뉴스', '날씨와 우산·옷차림, 최근 7일 주요 이슈를 정리합니다.', '06:47'),
  brief('subscriptionradar', '서울청약알리미', '청약', '서울 아파트 청약을 모아 내 조건으로 자격을 판정합니다.', '06:55'),
  brief('fixedcost', '고정비 레이더', '가계', '공과금·구독료·결제 예정을 메일에서 모읍니다. 허브에는 암호화해 넘깁니다.', '06:55'),
  brief('chiply', 'CHIPLY', '반도체·증시', '간밤 미국 증시와 반도체 뉴스를 근거와 함께 정리합니다.', '06:56'),
];

// 아침 브리핑 허브의 설계. 대시보드 주소와 열쇠는 개인 금액이 담긴 페이지라 적지 않습니다.
export const hubFacts = [
  '서비스마다 카톡을 보내던 것을 digest.v1 계약 하나로 묶어 하루 1건으로 줄임',
  '대시보드는 페이지 전체를 AES-256-GCM으로 암호화하고 열쇠는 링크 fragment에만 둠, CSP는 해시로 허용한 인라인 스크립트만 실행(외부 요청 없음)',
  '07:15 마감까지 30초 간격으로 수집하고, 늦게 온 결과는 백업 실행이 카톡 없이 대시보드만 다시 게시',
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
