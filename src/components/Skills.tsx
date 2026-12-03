import { Brand } from './Icons';

// 숙련도 퍼센트 대신, 실제 저장소에서 쓰고 있는 곳을 적습니다.
const groups = [
  {
    area: 'AI · 자동화',
    items: [
      { icon: 'claude', name: 'Claude', where: '개발, 예약 작업, 포트폴리오 갱신' },
      { icon: 'googlegemini', name: 'Gemini', where: '기묘한 기록, IssueFlow, TechLog' },
      { icon: 'githubactions', name: 'GitHub Actions', where: '예약 제작·게시, 백업, 테스트' },
      { icon: 'python', name: 'Python', where: '콘텐츠 제작, 브리핑, 데이터 수집' },
      { icon: 'ffmpeg', name: 'FFmpeg', where: '쇼츠·릴스 영상 제작' },
      { icon: 'cloudflare', name: 'Cloudflare', where: 'AI Automation HQ, CHIPLY' },
    ],
  },
  {
    area: '앱 · 웹',
    items: [
      { icon: 'typescript', name: 'TypeScript', where: '토스 미니앱, 모바일 앱, 웹' },
      { icon: 'expo', name: 'React Native · Expo', where: '킵온, 컷픽, 웨어로그, 우리몫' },
      { icon: 'vite', name: '앱인토스 SDK · Vite', where: '내 차 어딨지?, 사이즈 어때?' },
      { icon: 'nextdotjs', name: 'Next.js · React', where: '이 사이트, 모바일 청첩장' },
      { icon: 'tauri', name: 'Tauri · Rust', where: 'AutoDesk' },
      { icon: 'unity', name: 'Unity 6 · C#', where: 'TOWERGLIDE' },
    ],
  },
  {
    area: '연결한 플랫폼',
    items: [
      { icon: 'youtube', name: 'YouTube', where: '기묘한 기록' },
      { icon: 'instagram', name: 'Instagram', where: '팩폭선배' },
      { icon: 'threads', name: 'Threads', where: 'IssueFlow' },
      { icon: 'facebook', name: 'Facebook', where: '하루발견' },
      { icon: 'kakaotalk', name: '카카오톡', where: '아침 브리핑, 운영 보고서' },
    ],
  },
  {
    area: '데이터 · 서버',
    items: [
      { icon: 'supabase', name: 'Supabase', where: '점심합의, 컷픽, 웨어로그, 우리몫' },
      { icon: 'sqlite', name: 'SQLite', where: '킵온, 우리몫, 기묘한 기록' },
      { icon: 'springboot', name: 'Java · Spring Boot', where: '실무' },
    ],
  },
];

export default function Skills() {
  return (
    <section id="stack" className="section">
      <div className="wrap">
        <h2 className="h2">스택</h2>
        <div className="mt-14 grid gap-x-12 gap-y-12 md:grid-cols-2">
          {groups.map((g) => (
            <div key={g.area}>
              <h3 className="font-semibold">{g.area}</h3>
              <dl className="mt-4 border-t border-line">
                {g.items.map((it) => (
                  <div
                    key={it.name}
                    className="flex flex-col gap-1 border-b border-line py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                  >
                    <dt className="flex items-center gap-2.5 font-medium">
                      <Brand name={it.icon} /> {it.name}
                    </dt>
                    <dd className="text-sm text-muted sm:text-right">{it.where}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
