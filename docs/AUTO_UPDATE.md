# 포트폴리오 자동 갱신 규칙

매일 한 번 클라우드 에이전트(Claude Code 루틴)가 이 문서를 읽고 `src/data/projects.ts`를 갱신합니다.
사람이 직접 고칠 때도 같은 규칙을 따릅니다.

## 할 일

1. 저장소 목록을 받습니다: `node scripts/list-repos.mjs`
   클라우드 세션에서는 `api.github.com`의 사용자·다른 저장소 엔드포인트가 막혀 있으니 쓰지 않습니다.
   이 스크립트는 github.com 공개 페이지 → 활동 피드 → `projects.ts` 순서로 목록을 만듭니다.
   stderr에 `projects.ts`만 쓰였다고 나오면 새 저장소는 찾지 못한 것이니 보고에 적습니다.
2. 목록에서 “넣지 않는 저장소”를 뺀 나머지 저장소의 README를 모두 읽습니다(푸시 날짜로 거르지 않습니다).
   `curl -sL https://raw.githubusercontent.com/Logic-Phantom/<repo>/HEAD/README.md`
   README의 현재 상태와 `projects.ts`를 비교해 달라진 부분만 고칩니다.
3. 아래 규칙에 맞춰 `src/data/projects.ts`만 고칩니다. 새 앱에 아이콘이 있으면 `scripts/fetch-icon.mjs`로 받습니다.
4. `npm ci && npx tsc --noEmit && npm run lint && npm run build`가 모두 통과할 때만 커밋하고 `master`에 푸시합니다.
5. 바꿀 것이 없으면 아무것도 커밋하지 않습니다.

## 넣지 않는 저장소

`Logic-Phantom`, `Logic-Phantom.github.io`, `DevVibe`, 포크, README가 제목 한 줄뿐인 저장소(예: `NDS`),
`Tlog`, `one-s-first-trip`, `Springboot_JPA`, `Springboot-Restful`,
`EmotiBurn`, `TOWERGLIDE`(2026-12-07 주인 요청으로 뺌).

## 내용 규칙

- 설명·숫자(데이터 건수, 노선 수 등)는 README에 적힌 것만 씁니다. 추측하거나 반올림해 부풀리지 않습니다.
- **개발자가 아닌 방문자도 바로 이해하는 말로 씁니다**(2026-12-22 주인 요청). 무엇을 해 주는 앱인지, 쓰는 사람에게 무엇이 좋은지를 적습니다.
  - 넣지 않는 것: 테스트 개수, 통과율, 버전 번호, DB·암호화·프로토콜·SDK 이름, RLS·폴링·빌드·QA 같은 개발 용어. 기술 이름은 `stack`에만 적습니다.
  - `statusNote`도 쉬운 말로 씁니다(예: “실기기 미검증” → “휴대폰 테스트 전”).
  - 이미 있는 문장은 앱의 기능·출시 상태·데이터 건수가 실제로 바뀌었을 때만 고칩니다. README의 표현과 다르다는 이유로, 또는 테스트 개수가 바뀌었다는 이유로 고치지 않습니다.
- `summary`는 1~3문장, `facts`는 1~3개, 각 항목은 짧게 씁니다. 기존 항목의 말투를 따릅니다.
- “무료 한도”, “유료 API를 쓰지 않음”, “비용 0원”처럼 비용을 아낀다는 문구는 README에 있어도 옮기지 않습니다(2026-12-07 주인 요청).
- 마케팅 문구, 이모지, “혁신적인”, “강력한”, “최고의” 같은 말은 쓰지 않습니다.
- 개인정보(이메일, 계정 ID, Supabase ref, 워크스페이스 번호 등)는 옮기지 않습니다.

## 상태 규칙

- 상태는 올리기만 합니다. `released`(출시)를 `building`으로 내리지 않습니다.
  저장소 주인이 직접 출시를 확인해 준 앱은 README에 “검토 중”으로 남아 있어도 출시로 둡니다.
- `building` → `released`로 올리는 것은 README에 “출시됨”, “출시(날짜)”, “현재 출시됨”처럼 출시가 끝났다는 말이 있을 때만 합니다.
  “검토 요청”, “출시 준비”, “비공개 테스트”는 출시가 아닙니다.
- 출시 날짜가 README에 있으면 `statusNote`를 `YYYY-MM-DD 출시`로, 없으면 기존 값을 그대로 둡니다.
- **Google Play 앱은 저장소 주인이 출시를 확인해 주기 전까지 `released`로 올리지 않습니다.** README에 출시라고 적혀 있어도 같습니다.
  킵온·우리몫·컷픽은 2026-12-03에 주인이 “검토 중”이라고 확인했습니다. README가 테스트 단계로 남아 있어도 `review`를 `building`으로 내리지 않습니다. 지금 출시한 앱은 토스 미니앱뿐입니다.
- 스토어 검토 중인 앱은 `building` 배열에 두고 `status: 'review'`로 적습니다.
- 자동화 저장소에는 `automation: true`를 붙입니다. 붙은 항목은 앱 목록 대신 자동화 섹션에 나옵니다. 기존 표시는 지우지 않습니다.
- `closed: true`는 비공개 저장소라 링크를 달지 않는다는 표시입니다(지금은 `AutoDesk`, README도 404). 내용은 그대로 두고 표시를 지우지 않습니다.
- `spotlight: true`가 붙은 항목(지금은 랭 하나)은 앱 섹션 맨 위의 카드로 나옵니다. 표시를 지우지 않습니다.
  카드 내용은 모두 `projects.ts`에서 읽으므로 평소처럼 고치면 됩니다.
- 새 저장소는 출시 증거가 없으면 `building`에 추가합니다.
- 화면과 메타데이터의 개수는 `projects.ts`에서 자동으로 계산하므로 따로 고치지 않습니다.
- `src/data/automations.ts`와 `src/data/automation-stats.json`은 매일 갱신 대상이 아닙니다(비공개 저장소 내용이라 클라우드에서 읽을 수 없음).

## 아이콘

토스 미니앱은 보통 `assets/brand/console-icon-600.png`, Expo 앱은 `assets/images/icon.png`에 있습니다.
아이콘을 찾지 못하면 `icon` 필드를 빼 두면 이름 첫 글자로 대신 표시됩니다.

## 커밋

메시지 형식: `[자동 갱신] 포트폴리오 프로젝트 정보 업데이트 (YYYY-MM-DD)`
본문에 바뀐 앱과 이유(README의 어느 문장 근거인지)를 한 줄씩 적습니다.
