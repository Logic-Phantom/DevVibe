# DevVibe — 임채명(Forest_LIM) 포트폴리오

AI를 활용하는 개발자 임채명의 포트폴리오입니다. 자동화 작업과 앱을 소개합니다. 지금 출시한 앱은 토스 미니앱 6개이고, Google Play 앱은 검토 중입니다.

- 배포: https://dev-vibe.vercel.app
- 스택: Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 3
- 폰트: Pretendard Variable (`pretendard` 패키지, 화면에 쓰인 글자만 나눠 받음)
- 아이콘: Simple Icons(CC0)와 Lucide(ISC)의 경로를 `src/components/icon-paths.ts`에 옮겨 씀

## 동작 방식

- 페이지는 빌드할 때 정적으로 만들어집니다. 앱과 공개 자동화 내용은 `src/data/projects.ts`, 비공개 자동화는 `src/data/automations.ts`, 차트 숫자는 `src/data/automation-stats.json`에서 옵니다.
- 매일 한 번 클라우드 에이전트(Claude Code 루틴)가 GitHub 저장소 README를 읽고 `projects.ts`를 갱신해 `master`에 푸시하면 Vercel이 다시 배포합니다. 규칙은 [docs/AUTO_UPDATE.md](docs/AUTO_UPDATE.md).
- 차트는 저장된 기록을 보여 줍니다. 새 숫자로 바꾸려면 `gh`에 로그인한 PC에서 `node scripts/update-automation-stats.mjs`를 실행하고 커밋합니다. 어제까지 30일을 셉니다.
- 프로젝트 소개 문구는 각 저장소 README에서 옮겨 `src/data/projects.ts`에 둡니다. 앱 아이콘은 각 저장소의 아이콘을 160px WebP로 줄여 `public/apps/<id>.webp`에 둡니다. Digital Memory와 조랭이 아이콘은 이 저장소에서 그렸고 원본은 `assets/icons/`에 있습니다.
- 첫 화면과 맨 아래 지평선은 어두운 우주, 그 사이 섹션은 흰 바탕의 청사진입니다. 첫 화면 궤도의 네 색(`src/data/space.ts`)을 아래 섹션 머리말·작은 행성에도 씁니다.
- 연락 폼은 `/api/contact`(nodemailer)로 메일을 보냅니다. `NAVER_APP_PASSWORD`(필요하면 `NAVER_USER`) 환경 변수가 필요합니다.
- `public/sw.js` 서비스 워커와 `public/manifest.json`으로 홈 화면에 추가할 수 있습니다. 페이지는 네트워크 우선이라 내용 갱신에는 캐시 버전을 올릴 필요가 없고, `sw.js` 자체를 바꿀 때만 `CACHE_NAME`을 올립니다.

## 구조

```
src/
├── app/
│   ├── layout.tsx          # 폰트, 메타데이터, 서비스 워커 등록
│   ├── page.tsx            # 섹션 조립
│   ├── globals.css         # 색 토큰(:root), 공통 클래스, 첫 화면 진입 애니메이션
│   └── api/contact/route.ts
├── components/
│   ├── Header.tsx          # 고정 헤더, 모바일 전체 화면 메뉴 (client)
│   ├── Space.tsx           # 별 배경, 스크롤 등장, 오른쪽 섹션 항로 (client)
│   ├── SectionHead.tsx     # 섹션 머리말: 작은 행성 + 구역 번호 + 치수선
│   ├── Hero.tsx            # 첫 화면: 소개, 핵심 숫자, 하루 일정
│   ├── Automation.tsx      # 대표 자동화, 차트, 자동화 목록
│   ├── Charts.tsx          # 게시 기록, 실행 결과, 하루 일정, 앱 단계 차트
│   ├── Icons.tsx           # 로고·선 아이콘·앱 아이콘
│   ├── Projects.tsx        # 앱: 출시 / Google Play 검토 중 / 개발 중 / 이전 작업
│   ├── About.tsx           # 일하는 방식
│   ├── Skills.tsx          # 스택과 실제 쓰는 저장소, 묶음별 별자리 (client)
│   ├── Contact.tsx         # 연락처 + 메일 폼 (client)
│   └── Footer.tsx
└── data/
    ├── projects.ts         # 앱·공개 자동화 — 매일 자동 갱신 대상
    ├── automations.ts      # 비공개 자동화, 예약 시각
    ├── space.ts            # 궤도 색, 섹션 번호
    └── automation-stats.json # 차트 숫자(스크립트가 만듦)
scripts/list-repos.mjs      # 저장소 목록 (API 없이 github.com 공개 페이지)
scripts/update-automation-stats.mjs # 차트 숫자 갱신(gh 로그인 필요)
scripts/fetch-icon.mjs      # 저장소 아이콘 → public/apps/<id>.webp
docs/AUTO_UPDATE.md         # 매일 자동 갱신 규칙
```

## 디자인 원칙

[taste-skill](https://github.com/Leonxlnx/taste-skill)의 규칙을 참고했습니다.

- 색은 `globals.css`의 `:root` 토큰에서만 정합니다. 파랑(`--data`)은 차트에, 청사진 파랑(`--hud`)은 틀 모서리·치수선·작은 표기에만 씁니다. 보라색·그라디언트 텍스트는 쓰지 않습니다.
- 첫 화면은 한 번 들어오고(`data-enter`), 아래 섹션은 화면에 들어올 때 떠오릅니다(`data-reveal`, `Space.tsx`의 `Reveal`). 페이지 뒤에는 별과 파편이 스크롤 깊이에 따라 다르게 움직이고(`SpaceBackdrop`), 넓은 화면 오른쪽에 섹션 항로(`Trajectory`)가 보입니다. 묶음은 네 모서리 꺾쇠 틀(`.hud`)로 나눕니다. `prefers-reduced-motion`이면 모든 움직임을 끕니다.
- 숙련도 퍼센트, 꾸며 낸 숫자는 넣지 않습니다. 화면의 숫자는 저장소 README와 실제 게시·실행 기록에서 확인한 값입니다.
- 키보드 포커스는 모든 요소에서 강조색 테두리(`:focus-visible`)로 보입니다. 입력칸도 테두리를 지우지 않습니다.

## 실행

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## 작업 내역

### 2026-12-29 — 조랭이(TikTok) 자동화 추가

- 강아지 AI 영상을 만들어 TikTok에 예약하는 [ImJR](https://github.com/Logic-Phantom/ImJR)을 자동화 섹션의 자동 게시 카드로 추가. 첫 화면 궤도, 하루 일정(07:30), 스택(TikTok)에도 나옴
- 공개 저장소라 `projects.ts`에도 `automation: true`로 넣어 매일 자동 갱신이 README 변화를 따라감
- 아이콘은 새로 그림(`assets/icons/imjr.svg`). 실제 강아지 사진은 ImJR에서 비공개라 쓰지 않음
- 차트: 여섯 번째 채널 색 `--c6` 추가. 기간 안에 게시가 없는 채널은 숨기므로, 조랭이는 첫 게시가 집계된 뒤 통계를 갱신하면 나옴
- 통계 스크립트 수정
  - 조랭이 게시(ImJR `state` 브랜치)와 `daily.yml` 실행 횟수를 셈
  - 기묘한 기록의 제작 DB가 암호화되어 스크립트가 멈추던 문제: 채널 공개 피드로 셈. 피드에 없는 앞선 날짜는 저장해 둔 숫자를 이어 씀
  - IssueFlow 커밋을 100개까지만 읽어 앞쪽 날짜가 빠지던 문제: 끝까지 읽음
- 차트 숫자를 11-29~12-28로 갱신

### 2026-12-22 — 설명 글을 쉬운 말로

- 앱·자동화 소개를 개발자가 아닌 방문자도 읽을 수 있게 고침. 테스트 개수, RLS·폴링·암호화 방식 같은 개발 용어는 뺌(기술 이름은 스택 줄에만 남김)
- 같은 기준을 `docs/AUTO_UPDATE.md`에 적어 매일 자동 갱신도 따르게 함
- 연락 폼이 실패하면 서버 오류 문구 대신 이메일로 보내 달라는 안내만 보여 줌

### 2026-12-22 — 랭 카드로 간소화

- 아래의 랭 전용 섹션이 너무 길어, 앱 섹션 맨 위의 카드 한 장으로 줄임. 메뉴·항로의 랭 항목과 상세 설명(`rang.ts`)·화면 사진을 지움
- 카드는 출시 앱과 같은 모양(`Projects.tsx`의 `Card`)을 씀. 랭 아이콘의 두상은 Lee Perry-Smith의 머리 스캔(CC BY 3.0)이 바탕
- 카드 내용은 모두 `projects.ts`에서 읽어 매일 자동 갱신이 그대로 반영됨

### 2026-12-22 — 랭 전용 섹션, 자동 갱신 점검

- 랭을 앱 목록에서 빼서 자동화와 앱 사이의 전용 섹션(`02 / RANG`)으로 옮김. 메뉴·항로·첫 화면 궤도의 “목록에서 보기”도 이 섹션으로 연결
  - 두상 상태 6종 고르기, “내일 오후 3시에 치과 일정 넣어줘” 한마디가 승인 카드를 거쳐 처리되는 과정, 승인 등급 A0~A4, 말하는 예시, 보호 장치, 버전 기록
  - 소개·숫자·상태는 `projects.ts`에서 읽어 매일 자동 갱신이 그대로 반영됨. `spotlight` 표시를 추가하고 규칙을 `docs/AUTO_UPDATE.md`에 적음
  - 화면은 Rang 6.0 데모 모드(예시 데이터)에서 새로 찍음. 두상은 Rang 저장소 `docs/shots/chrome`. 머리 스캔 출처(CC BY 3.0) 표기
- 자동 갱신 점검: 12-13~12-22 매일 실행됨. 저장소 28개를 github.com 공개 페이지에서 받음. `projects.ts`의 숫자를 README 21개와 따로 대조해 모두 일치. AutoDesk는 비공개라 README를 읽을 수 없어 기존 내용 유지
- 차트 숫자를 11-22~12-21로 갱신
- AutoDesk 저장소가 비공개라 방문자에게 404가 나던 링크를 뺌(`closed` 표시)
- 점검: `npx tsc --noEmit`, `npm run lint`, `npm run build` 통과. 로컬 `next start`에서 360·375·768·1024·1440px과 움직임 줄이기 설정으로 가로 넘침·깨진 이미지·끊긴 앵커·글자 대비(4.5:1)·콘솔 오류·메뉴·상태 버튼 확인. 메일 전송은 하지 않음

### 2026-12-15 — 행성 컨셉 리뉴얼(흰 청사진)

- 첫 화면(궤도)은 그대로 두고, 아래 섹션을 첫 화면 궤도와 같은 언어로 맞춤
  - 섹션 머리말: 궤도 색 작은 행성 + 구역 번호(`01 / AUTOMATION`) + 눈금 치수선(`SectionHead.tsx`). 궤도 색·섹션 번호는 `src/data/space.ts` 한 곳에서 정하고 첫 화면도 여기서 읽음
  - 자동화·앱·차트·스택·연락 폼을 네 모서리 꺾쇠 틀(`.hud`)로 묶음. 묶음 제목에 첫 화면 궤도 번호(`ORBIT 01`~`04`)를 붙임
  - 출시 앱 아이콘 둘레에 위성이 돌고, 일하는 방식은 항로 지점(`WAYPOINT`), 스택은 묶음별 별자리(이름에 손을 올리면 별 강조), 연락은 신호 탐지기 그림
  - 페이지 뒤에 별과 파편이 스크롤 깊이에 따라 다르게 움직이고(`SpaceBackdrop`), 섹션이 화면에 들어올 때 떠오름(`Reveal`). 1360px 이상 화면 오른쪽에 섹션 항로(`Trajectory`)
  - 첫 화면과 흰 섹션 사이는 곧은 지평선, 맨 아래는 어두운 행성 지평선
- 바탕을 흰색으로 고정하고 밝은·어두운 화면 전환 버튼을 없앰(첫 화면과 맨 아래 지평선만 어두움)
- 꾸밈 문구는 사실만 씀: 처음 넣었던 답장 시간·좌표·온라인 표시는 근거가 없어 뺌
- 바로잡음: 스크롤한 헤더에 넣었던 `backdrop-filter`가 고정 위치 모바일 메뉴의 기준 상자가 되어 메뉴 흰 바탕이 접히고 첫 화면이 비쳐 보였음. 헤더를 원래대로 불투명한 흰 바탕으로 되돌림
- 점검: `npx tsc --noEmit`, `npm run lint`, `npm run build` 통과. 배포 사이트를 데스크톱(1440px)·모바일(375px)로 위에서 끝까지 확인, 모바일 메뉴 열기·링크 이동 확인. 가로 넘침 없음. 앱 안 브라우저에서 서비스 워커 등록 오류가 보였으나 `sw.js`는 정상 응답이고 이번 작업과 무관

### 2026-12-08 — Actions 실행 횟수 바로잡기, 모바일 터치 영역, 전수 점검

- 실행 횟수 집계 수정(`scripts/update-automation-stats.mjs`)
  - GitHub API의 `status=completed`·`status=success` 필터 개수(`total_count`)가 일부 실행을 빠뜨림(CHIPLY 179건 중 2건 누락 확인)
  - 기간 안 실행을 모두 받아 직접 세도록 바꿈. `gh run list`로 따로 센 값과 10개 워크플로 모두 일치
  - 통계를 11-08~12-07로 갱신(CHIPLY 176/177 → 178/179, JARVIS 115 → 116 등). 아직 실행이 없는 아침 브리핑(0/0)은 막대 목록에서 숨김
- 모바일 터치 영역: 높이 16~20px이던 글자 링크(외부 채널·GitHub·연락처·표로 보기·맨 위로)와 헤더 이름 링크 16곳의 누르는 범위를 보이지 않는 영역으로 위아래 10px씩 넓힘(`.link`·`.hit`). 화면 배치는 그대로
- 점검: 배포 사이트를 데스크톱(1024px)·모바일(375px) × 밝은·어두운 화면으로 위에서 끝까지 확인, 메뉴·궤도 선택 동작 확인. 가로 넘침·잘린 글자·깨진 이미지·콘솔 오류 없음. 이 저장소에는 자동 테스트가 없음

### 2026-12-08 — 카톡 알림을 아침 브리핑 허브로 통합

- 자비스·CHIPLY·서울청약알리미·고정비 레이더가 각자 보내던 카톡을 MorningBrief 허브가 하루 1건으로 묶게 되어 자동화 섹션을 고침
  - “카카오톡 아침 브리핑” 묶음을 “아침 브리핑”으로 바꾸고, 맨 위에 허브(07:12)를 추가. 네 서비스는 “허브로 전달”로 표시
  - 허브 설계 3줄: digest.v1 계약으로 통합·200자 카톡 1건, AES-256-GCM 암호화 대시보드(열쇠는 링크 fragment, CSP 해시), 07:15 마감 수집·백업 실행은 재게시만
  - 저장소가 비공개라 링크는 달지 않음. 대시보드 주소와 열쇠는 개인 금액이 담긴 페이지라 넣지 않음
- 스택(카카오톡·Cloudflare)과 “일하는 방식”의 재시도 원칙에 허브를 반영
- `scripts/update-automation-stats.mjs`에 MorningBrief `daily.yml`을 추가. 실행 횟수만 세므로 digest 모드에서도 숫자는 그대로 맞음

### 2026-12-03 — AI·자동화 중심 개편

- 소개를 “풀스택 개발자”에서 “AI를 활용하는 개발자”로 바꾸고 자동화 섹션을 첫 순서로 추가
- 기묘한 기록, 팩폭선배와 글 자동 게시, 카카오톡 브리핑, 운영·백업 도구를 자동화로 묶음
- 차트 추가: 하루 일정, 날짜별 게시, GitHub Actions 실행, 앱 단계
- 킵온(기존 “출시”)과 우리몫·컷픽을 “Google Play 검토 중”으로 바로잡음. IssueFlow는 실제 게시가 확인되어 상태를 고침
- 흰 바탕, Pretendard, 선과 여백 중심의 화면으로 변경
- 기존 매일 자동 갱신(`projects.ts`, 저장소 목록 스크립트)과 연락 폼 API는 유지

### 2026-11-16 — 디자인 점검(Impeccable·Hallmark 기준)

두 오픈소스 디자인 스킬([pbakaus/impeccable](https://github.com/pbakaus/impeccable), [Nutlope/hallmark](https://github.com/Nutlope/hallmark))의 공개 규칙으로 운영 사이트(375·1024px, 라이트·다크)와 코드를 점검했습니다. 스킬 설치·외부 코드 실행은 없었습니다. 이미 위 디자인 원칙을 잘 지키고 있어 어긋난 두 곳만 고쳤고, 화면 구성·컴포넌트·자동 갱신 규칙은 그대로입니다.

- 연락 폼 오류 상자가 색 토큰 밖의 Tailwind 빨강(`red-500`·`red-700`·`dark:red-300`)을 쓰던 것을 `--danger`·`--danger-soft`·`--danger-line` 토큰(라이트·다크 각각)으로 옮김. 글자 대비: 라이트 5.65:1, 다크 8.39:1
  - 참고: 색을 CSS 변수로 두면 Tailwind 3의 투명도 표기(`border-danger/40`)가 만들어지지 않아 테두리 전용 토큰을 따로 둠
- 입력칸(`.field`)의 `focus:outline-none`을 지워 다른 요소와 같은 포커스 테두리가 보이게 함(테두리 색 변화는 유지)
- 그대로 둔 것: 영문 대문자 라벨(`GITHUB`·`LINKEDIN`)과 첫 화면 영문 머리말은 Hallmark 규칙과 다르지만 의도한 디자인이라 유지. 앱 아이콘 흰 바탕도 유지
- 검증: `npm ci`, `npx tsc --noEmit`, `npm run lint`, `npm run build` 통과(자동 갱신과 같은 검사). 빌드 CSS에 새 클래스 생성 확인, 로컬 `next start`에서 375px 라이트·다크 오류 상자 색과 입력칸 포커스 테두리 확인. 실제 메일 전송은 하지 않음(오류 상자는 화면에 임시로 넣어 확인)
