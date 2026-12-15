// 페이지 끝: 아래에서 떠오르는 행성의 지평선
export default function Footer() {
  return (
    <footer className="relative overflow-hidden">
      <div className="relative h-40 sm:h-56" aria-hidden>
        <div
          className="absolute left-1/2 top-10 aspect-square w-[400vw] -translate-x-1/2 rounded-full sm:top-14"
          style={{
            background:
              'radial-gradient(circle at 50% 0%, #1c2a44 0%, #121a2a 6%, #0b0d11 14%)',
            borderTop: '1px solid rgba(111,147,216,0.55)',
            boxShadow: '0 -18px 60px -10px rgba(111,147,216,0.28)',
          }}
        />
      </div>
      <div className="on-dark relative -mt-16 sm:-mt-24">
      <div className="wrap flex flex-col gap-3 pb-10 text-sm text-faint sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} 임채명 · Forest_LIM</p>
        <p className="mono text-[11px]">Next.js · Vercel · 프로젝트 정보는 GitHub README 기준</p>
        <a href="#top" className="link self-start text-muted sm:self-auto">
          맨 위로
        </a>
      </div>
      </div>
    </footer>
  );
}
