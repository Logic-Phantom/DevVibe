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
    facts: ['상황극·사건파일·A냐 B냐·미래 시뮬레이션 네 형식', '릴스 업로드에 실패하면 카드뉴스로 대체', '유료 API를 쓰지 않음'],
    stack: ['Python', 'Instagram API', 'FFmpeg', 'GitHub Actions'],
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
  href: p.link?.href ?? repoUrl(p.repo),
});

const CONTENT = ['issueflow', 'haru-discovery', 'techlog'];
const marked = allProjects.filter((p) => p.automation);

export const contentBots = marked.filter((p) => CONTENT.includes(p.id)).map(fromProject);
export const operations = marked.filter((p) => !CONTENT.includes(p.id)).map(fromProject);

const brief = (id: string, name: string, kind: string, summary: string, time: string): AutomationItem => ({
  id,
  name,
  kind,
  summary,
  note: '개인 운영 중',
  time,
  icon: true,
  brand: 'kakaotalk',
});

// 비공개 저장소. 개인 데이터가 들어 있어 무엇을 하는지만 적습니다.
export const briefings: AutomationItem[] = [
  brief('jarvis', '자비스', '날씨·뉴스', '날씨와 우산·옷차림, 최근 7일 주요 이슈를 보냅니다.', '06:47'),
  brief('subscriptionradar', '서울청약알리미', '청약', '서울 아파트 청약을 모아 내 조건으로 자격을 판정합니다.', '06:55'),
  brief('fixedcost', '고정비 레이더', '가계', '공과금·구독료·결제 예정을 메일에서 모읍니다.', '06:55'),
  brief('chiply', 'CHIPLY', '반도체·증시', '간밤 미국 증시와 반도체 뉴스를 근거와 함께 정리합니다.', '06:56'),
];

export const automationCount = publishers.length + contentBots.length + briefings.length + operations.length;

const everything = [...contentBots, ...briefings, ...operations];
export const nameOf = (id: string) => [...publishers, ...everything].find((a) => a.id === id)?.name ?? id;

// 하루 일정(정해진 시각이 있는 것만). 시각은 각 저장소의 예약 설정 기준입니다.
export const schedule = [
  ...publishers.map((p) => ({ id: p.id, name: p.name, time: p.time, brand: p.platform, icon: true })),
  ...everything.map(({ id, name, time, brand, icon }) => ({ id, name, time, brand, icon })),
]
  .filter((s) => /^\d\d:\d\d$/.test(s.time))
  .sort((a, b) => a.time.localeCompare(b.time));

export { stats };
