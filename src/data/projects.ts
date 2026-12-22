// 각 저장소 README(2026-12-22 기준)와 본인 확인을 바탕으로 정리한 내용입니다.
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
  spotlight?: boolean; // true면 앱 목록 대신 전용 섹션에 나옵니다(지금은 랭 하나, 설명은 rang.ts)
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
      '2~6명이 각자 출발역을 넣으면 가장 오래 걸리는 사람의 이동 시간이 가장 짧은 역을 추천하고, 각자 몇 분·몇 번 환승인지 나란히 보여 줍니다.',
    facts: ['수도권 21개 노선 · 역 581개', '공식 시간표로 역간 시간 산출', '자동 테스트 47개'],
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
      '방장이 링크를 돌리면 동료들이 가입 없이 예산·못 먹는 것·걷기 한도를 넣고, 조건을 통과한 주변 식당을 후보로 좁혀 투표로 끝냅니다.',
    facts: ['전국 음식점 648,519곳 타일 배포', '위치 계산은 기기 안에서만', '공유 방은 Supabase'],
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
      '주차한 순간의 위치·층·구역·사진을 남기고, 경과 시간과 직접 입력한 요금표로 예상 주차요금을 계산합니다. 로그인·서버 없이 기기에만 저장합니다.',
    facts: ['요금표 저장·재사용 · 사진으로 채우기', '기록 검색·통계', '테스트 60개'],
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
      '여권·운전면허·증명사진 같은 용도를 고르고 사진 한 장을 불러오면, 그 규격의 픽셀·비율·용량·형식에 맞는 파일을 기기 안에서 만들고 다시 읽어 검사합니다.',
    facts: ['규격 프리셋 8개 검증', '테스트 66개', '사진은 서버로 보내지 않음'],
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
      '우리 집 공간 치수를 저장해 두고, 사려는 가구·가전이 설치 자리와 반입 경로에 맞는지 비교합니다. 사진 위에 기준 길이를 그어 치수를 재는 보조 측정도 있습니다.',
    facts: ['반입 경로 본체·포장 판정', '사진 보조 측정', '테스트 42개'],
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
      '내 직무의 실제 업무와 비중을 입력하면 AI 업무 노출도, 추천 직업 TOP 5, 1개월~3년 로드맵을 보여 주고 A4 PDF 결과서와 공유 이미지로 저장합니다.',
    facts: ['입력·결과는 기기에만 저장', '테스트 17개', '웹 · PWA · 토스 인앱 지원'],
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
    kind: '생활정보 인박스',
    platform: 'Google Play',
    summary:
      '다른 앱에서 공유한 링크·텍스트·문서에서 날짜·금액·쿠폰 코드를 후보로 찾아 주고, 사용자가 확인한 날짜로만 알림을 만듭니다.',
    facts: ['한국어 날짜·금액 규칙 추출', 'SQLite 로컬 저장', '로그인·서버 없음'],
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
    summary: '주간 집안일을 정하고 서로 정한 비율에 맞춰 담당자를 나눕니다. 여러 휴대폰 공유는 선택입니다.',
    facts: ['서버 RLS 테스트 15개'],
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
    summary: '고른 사진만 기기 안에서 분석해 인스타그램 캐러셀·스토리, 카카오톡 프로필용 후보를 근거와 함께 추천합니다.',
    facts: ['테스트 146개', 'Supabase RLS 테스트 13개'],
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
    summary: '내 옷을 등록하고 기상청 날씨와 취향을 반영해 오늘의 코디를 추천합니다. 왜 그 옷을 골랐는지 함께 보여 줍니다.',
    facts: ['단위 테스트 105개', '카카오·Google 로그인'],
    stack: ['React Native', 'Expo', 'Supabase'],
    status: 'building',
    statusNote: '실기기 확인 단계',
    icon: true,
  },
  {
    id: 'gudopick',
    repo: 'GudoPick',
    name: '구도픽',
    kind: '구도 코치 카메라',
    platform: 'iOS · Android',
    summary: '고른 사진 취향을 카메라 가이드로 바꿔, 촬영할 때 피사체의 위치·크기·여백·수평을 실시간으로 안내합니다.',
    facts: ['ML Kit 얼굴·객체 감지', '계정·서버·광고 SDK 없음'],
    stack: ['React Native', 'ML Kit'],
    status: 'building',
    statusNote: '릴리스 APK 빌드',
    icon: true,
  },

  {
    id: 'moodmix',
    repo: 'MoodMix',
    name: '무드믹스',
    kind: '키워드 플레이리스트',
    platform: 'iOS · Android',
    summary: '키워드 한 줄이나 좋아하는 곡 하나로 플레이리스트를 만들어 YouTube Music으로 보냅니다. 음원은 재생하거나 내려받지 않습니다.',
    facts: ['실제 곡 6,711곡 내장', '단위 테스트 85개', '회원가입·서버 없음'],
    stack: ['React Native', 'Expo', 'SQLite'],
    status: 'building',
    statusNote: '실기기 미검증',
    icon: true,
  },
  {
    id: 'appdeck',
    repo: 'AppDeck',
    name: '앱덱',
    kind: '앱 허브 · 목적별 검색',
    platform: 'iOS · Android',
    summary:
      '휴대폰에 설치된 앱을 모아 목적별 검색, 카테고리 분류, 즐겨찾기, 앱 정리를 제공합니다. 앱 목록은 기기 밖으로 나가지 않습니다.',
    facts: ['Android 설치 앱 자동 조회 · iOS는 직접 등록', '테스트 58개', '서버·로그인·광고 SDK 없음'],
    stack: ['React Native', 'Expo', 'SQLite'],
    status: 'building',
    statusNote: 'Android 실기기 미검증',
    icon: true,
  },
  {
    id: 'dailyroll',
    repo: 'DaliyMoney',
    name: 'DailyRoll',
    kind: '월 예산 위젯',
    platform: 'Android',
    summary:
      '카카오뱅크 카드 결제 알림을 스마트폰 안에서만 읽어 지출을 기록하고, 한 달 예산(기본 50만 원)에서 쓴 만큼 빼서 남은 금액과 하루 권장 사용액을 홈 화면 위젯에 보여 줍니다.',
    facts: ['코어 Kotlin 테스트 97개', '서버·회원가입·광고 SDK 없음', '배포용 빌드에 인터넷 권한 없음'],
    stack: ['React Native', 'Expo', 'Kotlin', 'SQLite'],
    status: 'building',
    statusNote: '실기기 QA 전',
    icon: true,
  },
  {
    id: 'digitalmemory',
    repo: 'DigitalMemory',
    name: 'Digital Memory',
    kind: '사진 속 걷기 기억 공간',
    platform: '웹',
    summary:
      '사진 한 장을 브라우저 안에서 3개 층으로 나누고 앞 물체에 가려졌던 곳을 채워, 스크롤하면 밤 숲길을 걷다 사진 속으로 1인칭으로 들어가게 합니다. 사진은 서버에 저장하지 않습니다.',
    facts: ['브라우저 안 AI 분석 · 깊이 추정·영역 분할', '사진은 브라우저(IndexedDB)에만 저장', '단위 테스트 29개'],
    stack: ['TypeScript', 'Three.js', 'Transformers.js'],
    status: 'building',
    statusNote: '0.1.0 · 휴대폰 실기기 미확인',
    icon: true,
  },
  {
    id: 'automatehq',
    repo: 'AutoMateHQ',
    name: 'AI Automation HQ',
    kind: '자동화 작업 관제',
    platform: '웹',
    summary:
      '여러 GitHub 저장소와 자동화 작업을 한곳에서 감시·운영하고, 매일 오전 8시(한국 시간) 카카오톡 나와의 채팅으로 운영 보고서를 보내는 개인용 관제 시스템입니다.',
    facts: ['GitHub Actions 실행 폴링', '이상 징후 감지 · 장애 분석 · 복구 Runbook', '테스트 209개 · E2E 26개'],
    stack: ['React 19', 'Cloudflare Workers', 'D1'],
    status: 'building',
    statusNote: '개인 운영 중 · 정기 보고서 수신 확인 전',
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
      '아침 브리핑·고정비·시세·청약·HQ 상태를 묻고 리마인더를 맡기는 개인 비서입니다. 흑백 3D 두상 화면이 듣고 생각하고 말하며, 위험한 일은 승인 카드로 확인받습니다.',
    facts: ['도구 41개 · 승인 정책 A0~A4', '웹 푸시·카카오 알림 · PWA', '테스트 664개'],
    stack: ['React 19', 'three.js', 'Cloudflare Workers'],
    status: 'building',
    statusNote: '배포됨 · 휴대폰 실기기 미확인',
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
      '사회 이슈를 매일 한 건 골라 텍스트·이미지·카드뉴스·세로 영상으로 만들고, 품질·정책 검사를 통과한 것만 Threads 공식 API로 게시합니다. GitHub Actions에서 돌아갑니다.',
    facts: ['한국은행 ECOS 공식 API로 근거 수치 조회', '테스트 150개', '텍스트·이미지·카드뉴스·영상 4개 형식 게시 확인'],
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
      '매일 아침 07:00(한국시간)에 카드뉴스 1개가 Facebook 프로필에 올라가도록 글과 카드를 여러 날 치 만들어 예약합니다. 글은 출처의 실제 문장에 묶어 둡니다.',
    facts: ['글 주제 25개 · 세계은행 데이터 주제 42개', '출처 근거 문장 재확인', '자동 시험 46개'],
    stack: ['Python', 'Playwright', 'GitHub Actions'],
    status: 'building',
    statusNote: '예약 글 07:00 게시 미확인',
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
      'PC에 상주하면서 폴더 파일 버전 백업, 다운로드 파일 분류, 클립보드 텍스트 정리를 조용히 처리합니다. 파일을 옮기는 일은 승인 센터에서 확인받고, 업무 모드와 캡처·표 변환·문서 비교 도구도 있습니다.',
    facts: ['Windows · macOS', 'Rust 테스트 179개', '오프라인 동작 · 텔레메트리 없음'],
    stack: ['Tauri 2', 'React 19', 'Rust'],
    status: 'building',
    statusNote: 'v0.4.1 · macOS 미검증',
    closed: true,
    automation: true,
    icon: true,
  },
  {
    id: 'cloudrepo',
    repo: 'CloudRepo',
    name: 'RepoVault',
    kind: 'Git 저장소 자동 백업',
    platform: '데스크톱',
    summary:
      'GitHub와 일반 Git 원격 저장소를 매일 Google Drive에 백업하고, 다른 PC에서 Drive만으로 복원합니다. GitHub에서 브랜치를 지우거나 강제 푸시해도 Drive에는 과거 상태가 남습니다.',
    facts: ['저장소 36개 첫 전체 백업', 'GitHub Actions 클라우드 백업', '테스트 52개'],
    stack: ['Electron', 'React', 'TypeScript'],
    status: 'building',
    statusNote: 'macOS 운영 중 · Windows 미검증',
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
    summary: '매일 12:17(한국시간)에 글과 썸네일을 만들고 품질 검사를 거쳐 발행하는 Gatsby 기술 블로그. RSS, 사이트맵, 공개 조회수도 갖췄습니다.',
    facts: ['썸네일 레이아웃 5종 × 테마 6종 순환', '실패하면 당일 재시도', '발행 전 품질·SEO 검증'],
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
    summary: '제 결혼식에 쓰려고 만든 모바일 청첩장. 일정·날씨, 갤러리, 길찾기, 계좌 복사, 카카오톡 공유를 한 페이지에 담았습니다.',
    facts: [],
    stack: ['Next.js', 'TypeScript'],
    status: 'live',
    statusNote: '배포됨',
    icon: true,
    link: { href: 'https://invitation-dusky-psi.vercel.app/', label: '사이트 보기' },
  },
];

export const allProjects = [...released, ...building, ...earlier];

