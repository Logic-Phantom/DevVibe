// 각 저장소 README(2027-01-01 기준)와 본인 확인을 바탕으로 정리한 내용입니다.
// 새 소식이 생기면 이 파일만 고치면 됩니다. 아이콘은 public/apps/<id>.webp (160px).

export type ProjectStatus = 'released' | 'review' | 'building' | 'live' | 'archived';
export type Platform = '토스 미니앱' | 'Google Play' | 'iOS · Android' | 'Android' | '데스크톱' | '웹' | '게임';

export interface Project {
  id: string; // 아이콘 파일 이름
  repo: string; // GitHub 저장소 이름
  name: string;
  kind: string;
  platform: Platform;
  summary: string;
  facts: string[];
  stack: string[];
  status: ProjectStatus;
  statusNote: string;
  icon?: boolean;
  automation?: boolean; // true면 앱 목록 대신 자동화 섹션에 나옵니다
  closed?: boolean; // 비공개 저장소. 방문자에게 404가 되므로 저장소 링크를 달지 않습니다
  spotlight?: boolean; // true면 앱 목록 대신 앱 섹션 맨 위 카드로 나옵니다(지금은 랭 하나)
  link?: { href: string; label: string };
}

export const STATUS_LABEL: Record<ProjectStatus, string> = {
  released: '출시',
  review: '스토어 검토 중',
  building: '개발 중',
  live: '운영 중',
  archived: '이전 작업',
};

export const GITHUB_USER = 'Logic-Phantom';
export const repoUrl = (repo: string) => `https://github.com/${GITHUB_USER}/${repo}`;

export const released: Project[] = [
  {
    id: 'saeit',
    repo: 'SaEit',
    name: '사잇',
    kind: '약속 장소 추천',
    platform: '토스 미니앱',
    summary:
      '2~6명이 각자 출발역을 넣으면, 가장 멀리서 오는 사람도 덜 힘든 역을 추천합니다. 각자 몇 분 걸리고 몇 번 갈아타는지도 함께 보여 줍니다.',
    facts: ['수도권 21개 노선 · 역 581개', '지하철 공식 시간표 기준'],
    stack: ['TypeScript', '앱인토스 SDK', '공공데이터'],
    status: 'released',
    statusNote: '2026-10-30 출시',
    icon: true,
  },
  {
    id: 'lunchagree',
    repo: 'lunchagree',
    name: '점심합의',
    kind: '점심 메뉴 투표',
    platform: '토스 미니앱',
    summary:
      '링크를 돌리면 동료들이 가입 없이 예산, 못 먹는 음식, 걸어갈 거리를 고릅니다. 조건에 맞는 주변 식당만 추려 투표로 정합니다.',
    facts: ['전국 음식점 641,783곳', '내 위치는 휴대폰 밖으로 나가지 않음'],
    stack: ['TypeScript', '앱인토스 SDK', 'Supabase'],
    status: 'released',
    statusNote: '2026-11-02 출시',
    icon: true,
  },
  {
    id: 'whereiscar',
    repo: 'WhereIsCar',
    name: '내 차 어딨지?',
    kind: '주차 위치 · 요금 기록',
    platform: '토스 미니앱',
    summary:
      '주차한 위치와 층, 구역, 사진을 남겨 두고 지금까지의 예상 주차요금을 보여 줍니다. 로그인이 없고 기록은 휴대폰에만 저장됩니다.',
    facts: ['요금표를 사진으로 찍어 채우기', '지난 주차 기록 검색'],
    stack: ['TypeScript', 'Vite', '앱인토스 SDK'],
    status: 'released',
    statusNote: '2026-11 출시',
    icon: true,
  },
  {
    id: 'gyushot',
    repo: 'gyushot',
    name: '제출맞춤',
    kind: '증명·제출용 사진 규격 맞춤',
    platform: '토스 미니앱',
    summary:
      '여권, 운전면허, 증명사진처럼 쓸 곳을 고르고 사진을 넣으면 그 규격에 맞는 크기와 용량으로 만들어 줍니다.',
    facts: ['자주 쓰는 규격 8개', '사진은 서버로 보내지 않음'],
    stack: ['TypeScript', '앱인토스 SDK 3.10'],
    status: 'released',
    statusNote: '2026-11 출시',
    icon: true,
  },
  {
    id: 'sizenote',
    repo: 'SizeNote',
    name: '사이즈 어때?',
    kind: '가구·가전 치수 비교',
    platform: '토스 미니앱',
    summary:
      '집 안 공간의 치수를 저장해 두고, 사려는 가구나 가전이 그 자리에 들어가는지, 현관과 문을 지나 옮길 수 있는지 비교합니다.',
    facts: ['포장한 크기로도 확인', '사진 위에 선을 그어 치수 재기'],
    stack: ['React 19', 'Vite', '앱인토스 SDK'],
    status: 'released',
    statusNote: '2026-11 출시',
    icon: true,
  },
  {
    id: 'careercompass',
    repo: 'CareerCompass',
    name: 'AI직업팔자',
    kind: '커리어 분석',
    platform: '토스 미니앱',
    summary:
      '내가 하는 일을 입력하면 AI의 영향을 얼마나 받는지, 어울리는 직업 5개와 1개월~3년 계획을 보여 줍니다. 결과는 PDF와 이미지로 저장할 수 있습니다.',
    facts: ['입력한 내용은 기기에만 저장', '토스와 웹에서 모두 사용'],
    stack: ['React 19', 'Vite', '앱인토스 SDK'],
    status: 'released',
    statusNote: '2026-12-04 출시',
    icon: true,
  },
];

export const building: Project[] = [
  {
    id: 'keepon',
    repo: 'KeepOn',
    name: '킵온',
    kind: '쿠폰·일정 보관함',
    platform: 'Google Play',
    summary:
      '다른 앱에서 공유한 링크나 글, 문서에서 날짜와 금액, 쿠폰 번호를 찾아 줍니다. 확인한 날짜에만 알림을 보냅니다.',
    facts: ['로그인 없이 사용', '기록은 휴대폰에만 저장'],
    stack: ['React Native', 'Expo Router', 'SQLite'],
    status: 'review',
    statusNote: 'Google Play 검토 중',
    icon: true,
    link: { href: 'https://logic-phantom.github.io/KeepOn/', label: '소개 페이지' },
  },
  {
    id: 'ourshare',
    repo: 'OurShare',
    name: '우리몫',
    kind: '집안일 분담',
    platform: 'iOS · Android',
    summary:
      '한 주 동안 할 집안일을 정하고, 서로 정한 비율에 맞춰 담당을 나눕니다. 원하면 여러 휴대폰에서 함께 볼 수 있습니다.',
    facts: ['서로 정한 비율대로 분담'],
    stack: ['React Native', 'Expo', 'SQLite', 'Supabase'],
    status: 'review',
    statusNote: 'Google Play 검토 중',
    icon: true,
  },
  {
    id: 'cutpick',
    repo: 'CutPick',
    name: '컷픽',
    kind: '사진 추천',
    platform: 'iOS · Android',
    summary:
      '고른 사진들 중에서 인스타그램 게시물과 스토리, 카카오톡 프로필에 어울리는 사진을 이유와 함께 추천합니다.',
    facts: ['사진 분석은 휴대폰 안에서만'],
    stack: ['React Native', 'Expo', 'Supabase'],
    status: 'review',
    statusNote: 'Google Play 검토 중',
    icon: true,
  },
  {
    id: 'wearlog',
    repo: 'WearLog',
    name: '웨어로그',
    kind: '디지털 옷장',
    platform: 'iOS · Android',
    summary:
      '내 옷을 등록해 두면 날씨와 취향에 맞춰 오늘 입을 옷을 추천하고, 왜 골랐는지도 알려 줍니다.',
    facts: ['기상청 날씨 반영', '카카오·Google 로그인'],
    stack: ['React Native', 'Expo', 'Supabase'],
    status: 'building',
    statusNote: '휴대폰 테스트 중',
    icon: true,
  },
  {
    id: 'gudopick',
    repo: 'GudoPick',
    name: '구도픽',
    kind: '구도 코치 카메라',
    platform: 'iOS · Android',
    summary:
      '마음에 드는 사진을 고르면 그 느낌대로 찍을 수 있게 인물의 위치와 크기, 여백, 수평을 촬영 화면에서 바로 안내합니다.',
    facts: ['얼굴과 사물을 자동으로 인식', '로그인·광고 없음'],
    stack: ['React Native', 'ML Kit'],
    status: 'building',
    statusNote: '설치 파일 제작까지 완료',
    icon: true,
  },

  {
    id: 'moodmix',
    repo: 'MoodMix',
    name: '무드믹스',
    kind: '키워드 플레이리스트',
    platform: 'iOS · Android',
    summary:
      '키워드 한 줄이나 좋아하는 곡 하나로 플레이리스트를 만들어 YouTube Music으로 보냅니다.',
    facts: ['6,711곡 수록', '회원가입 없음'],
    stack: ['React Native', 'Expo', 'SQLite'],
    status: 'building',
    statusNote: '휴대폰 테스트 전',
    icon: true,
  },
  {
    id: 'appdeck',
    repo: 'AppDeck',
    name: '앱덱',
    kind: '앱 정리·검색',
    platform: 'iOS · Android',
    summary:
      '휴대폰에 설치한 앱을 한곳에 모아 쓰임새로 찾고, 종류별로 나누고, 안 쓰는 앱을 정리합니다. 앱 목록은 휴대폰 밖으로 나가지 않습니다.',
    facts: ['Android는 설치한 앱을 자동으로 불러옴', '로그인·광고 없음'],
    stack: ['React Native', 'Expo', 'SQLite'],
    status: 'building',
    statusNote: '휴대폰 테스트 전',
    icon: true,
  },
  {
    id: 'dailyroll',
    repo: 'DaliyMoney',
    name: 'DailyRoll',
    kind: '월 예산 위젯',
    platform: 'Android',
    summary:
      '카카오뱅크 카드 결제 알림을 읽어 지출을 자동으로 적고, 이번 달 남은 예산과 오늘 써도 되는 금액을 홈 화면에 보여 줍니다.',
    facts: ['결제 내역은 휴대폰 밖으로 나가지 않음', '회원가입·광고 없음'],
    stack: ['React Native', 'Expo', 'Kotlin', 'SQLite'],
    status: 'building',
    statusNote: '휴대폰 테스트 전',
    icon: true,
  },
  {
    id: 'digitalmemory',
    repo: 'DigitalMemory',
    name: 'Digital Memory',
    kind: '개인 기억 보관함',
    platform: '웹',
    summary:
      '사진, 영상, 목소리와 그날의 이야기를 시간순으로 모아 두고 다시 찾아봅니다. 내 사진을 건 전시실을 걷다가 사진을 누르면 그 장면 속으로 들어갑니다.',
    facts: ['기억은 이 브라우저에만 저장', '암호를 넣어야 열림'],
    stack: ['TypeScript', 'Three.js', 'Transformers.js'],
    status: 'building',
    statusNote: '휴대폰 테스트 전',
    icon: true,
  },
  {
    id: 'automatehq',
    repo: 'AutoMateHQ',
    name: 'AI Automation HQ',
    kind: '자동화 관리 화면',
    platform: '웹',
    summary:
      '여러 자동화가 잘 돌고 있는지 한곳에서 지켜보고, 문제가 생기면 원인을 찾습니다. 매일 아침 8시에 카카오톡으로 운영 보고서를 보냅니다.',
    facts: ['이상 징후 감지', '장애 원인 분석과 복구 안내'],
    stack: ['React 19', 'Cloudflare Workers', 'D1'],
    status: 'building',
    statusNote: '개인 운영 중 · 보고서 수신 확인 전',
    automation: true,
    icon: true,
  },
  {
    id: 'rang',
    repo: 'Rang',
    name: '랭',
    kind: '개인 비서',
    platform: '웹',
    summary:
      '오늘 일정과 날씨, 고정비, 증시, 청약 소식을 물어보고 알림을 맡기는 개인 비서입니다. 말로 부르면 화면 속 얼굴이 듣고 대답합니다. 일정 등록처럼 중요한 일은 먼저 허락을 받습니다.',
    facts: ['말로 묻고 말로 답하기', '캘린더·카카오톡 알림 연결', '결제나 비밀번호 입력은 하지 않음'],
    stack: ['React 19', 'three.js', 'Cloudflare Workers'],
    status: 'building',
    statusNote: '배포됨 · 휴대폰 테스트 전',
    spotlight: true,
    icon: true,
  },
  {
    id: 'issueflow',
    repo: 'IssueFlow-',
    name: 'IssueFlow',
    kind: 'Threads 콘텐츠 자동 게시',
    platform: '웹',
    summary:
      '편이 갈리는 사회 이슈를 매일 하나 골라 글로 만들고, 검사를 통과한 것만 Threads에 올립니다. 논쟁이 붙을 만한 날에는 투표를 함께 올립니다.',
    facts: ['숫자는 한국은행 공식 통계 사용', '2027-01-01부터 투표 글과 사진 글을 섞어 게시'],
    stack: ['Python', 'FastAPI', 'GitHub Actions'],
    status: 'live',
    statusNote: '매일 07:00 자동 게시 중',
    automation: true,
    icon: true,
  },
  {
    id: 'haru-discovery',
    repo: 'haru-discovery',
    name: '하루발견',
    kind: 'Facebook 카드뉴스 예약 게시',
    platform: '웹',
    summary:
      '매일 아침 07:00에 카드뉴스 하나가 Facebook에 올라가도록 여러 날 치를 미리 만들어 예약합니다. 글은 출처에서 확인한 내용으로만 씁니다.',
    facts: ['글 주제 77개 · 데이터 주제 42개', '올리기 전에 출처를 다시 확인'],
    stack: ['Python', 'Playwright', 'GitHub Actions'],
    status: 'building',
    statusNote: '예약 게시 확인 중',
    automation: true,
    icon: true,
  },
  {
    id: 'imjr',
    repo: 'ImJR',
    name: '조랭이',
    kind: 'TikTok 강아지 AI 영상 자동 게시',
    platform: '웹',
    summary:
      '우리 집 강아지 조랭이의 실제 사진을 바탕으로 춤추거나 요리하는 짧은 AI 영상을 매일 하나 만듭니다. 검사를 통과한 영상만 다음 날 아침 07:30에 TikTok에 올라가도록 예약합니다.',
    facts: ['최근 30일 안에 쓴 장면은 다시 쓰지 않음', 'AI로 만든 영상이라는 표시를 항상 붙임'],
    stack: ['Python', 'Gemini', 'FFmpeg', 'GitHub Actions'],
    status: 'building',
    statusNote: '첫 영상 게시 확인',
    automation: true,
    icon: true,
  },
  {
    id: 'autodesk',
    repo: 'AutoDesk',
    name: 'AutoDesk',
    kind: '개인용 PC 자동화',
    platform: '데스크톱',
    summary:
      'PC에 켜 두면 파일을 버전별로 백업하고, 내려받은 파일을 분류하고, 복사한 글을 정리합니다. 파일을 옮기기 전에는 먼저 확인을 받습니다.',
    facts: ['Windows · macOS', '인터넷 없이도 동작'],
    stack: ['Tauri 2', 'React 19', 'Rust'],
    status: 'building',
    statusNote: 'Mac 확인 전',
    closed: true,
    automation: true,
    icon: true,
  },
  {
    id: 'cloudrepo',
    repo: 'CloudRepo',
    name: 'RepoVault',
    kind: '코드 자동 백업',
    platform: '데스크톱',
    summary:
      'GitHub에 있는 코드를 매일 Google Drive에 백업하고, 다른 PC에서도 그대로 되살립니다. 원본이 지워져도 예전 상태가 남습니다.',
    facts: ['저장소 36개 백업', 'PC가 꺼져 있어도 백업'],
    stack: ['Electron', 'React', 'TypeScript'],
    status: 'building',
    statusNote: 'Mac에서 사용 중 · Windows 확인 전',
    automation: true,
    icon: true,
  },
];

export const earlier: Project[] = [
  {
    id: 'techlog',
    repo: 'TechLog',
    name: 'TechLog',
    kind: '기술 블로그',
    platform: '웹',
    summary:
      '매일 새벽에 기술 글과 썸네일을 만들고, 검사를 통과한 글만 발행하는 블로그입니다.',
    facts: ['실패하면 그날 다시 시도', '썸네일 디자인을 돌려 가며 사용'],
    stack: ['Python', 'Gemini', 'Gatsby'],
    status: 'live',
    statusNote: '운영 중',
    automation: true,
    icon: true,
    link: { href: 'https://logic-phantom.github.io/', label: 'logic-phantom.github.io' },
  },
  {
    id: 'invitation',
    repo: 'invitation',
    name: '모바일 청첩장',
    kind: '웹 앱',
    platform: '웹',
    summary:
      '제 결혼식에 쓰려고 만든 모바일 청첩장입니다. 일정과 날씨, 사진, 길찾기, 계좌 복사, 카카오톡 공유를 한 페이지에 담았습니다.',
    facts: [],
    stack: ['Next.js', 'TypeScript'],
    status: 'live',
    statusNote: '배포됨',
    icon: true,
    link: { href: 'https://invitation-dusky-psi.vercel.app/', label: '사이트 보기' },
  },
];

export const allProjects = [...released, ...building, ...earlier];

