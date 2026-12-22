import { repoUrl } from '@/data/projects';
import { abilities, flow, guards, levels, rang, versions } from '@/data/rang';
import { AppIcon, Brand } from './Icons';
import RangFace from './RangFace';
import SectionHead from './SectionHead';

// 흰 섹션과 만나는 경계. 랭의 픽셀 조립처럼 네모 조각이 흩어지며 검은 바탕으로 바뀝니다.
const COLS = 100;
const ROWS = 5;
const pixels = (() => {
  let s = 77;
  const rand = () => (s = (s * 16807) % 2147483647) / 2147483647;
  let d = '';
  for (let y = 0; y < ROWS; y++)
    for (let x = 0; x < COLS; x++) if (rand() < (y + 0.6) / ROWS) d += `M${x * 16} ${y * 16}h16v16h-16z`;
  return d;
})();

function PixelEdge({ flip }: { flip?: boolean }) {
  return (
    <svg
      viewBox={`0 0 ${COLS * 16} ${ROWS * 16}`}
      preserveAspectRatio="xMidYMax slice"
      shapeRendering="crispEdges"
      aria-hidden
      className={`block h-10 w-full sm:h-14 ${flip ? '-mt-px -scale-y-100' : '-mb-px'}`}
    >
      <path d={pixels} fill="#000" />
    </svg>
  );
}

function Sub({ code, title, children }: { code: string; title: string; children?: React.ReactNode }) {
  return (
    <div data-reveal>
      <p className="kicker">{code}</p>
      <h3 className="mt-3 text-2xl font-semibold tracking-[-0.02em]">{title}</h3>
      {children && <p className="mt-3 max-w-2xl leading-relaxed text-muted">{children}</p>}
    </div>
  );
}

const ruleStyle = {
  open: 'border-line-strong text-muted',
  ask: 'border-ink text-ink',
  never: 'border-ink bg-ink text-bg',
};

export default function Rang() {
  if (!rang) return null;
  return (
    <div>
      <PixelEdge />
      <section id="rang" className="on-dark rang py-20 md:py-28">
        <div className="wrap">
          <div id="app-rang" className="grid scroll-mt-24 gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
            <div>
              <SectionHead id="rang" title="랭" planets={['#c9ccd1']} meta="SINCE 2026-12-15">
                <p className="mt-4 text-xl font-medium leading-snug tracking-[-0.02em] sm:text-2xl">
                  나를 알고, 물어보고,
                  <br />
                  끝까지 확인하는 개인 비서
                </p>
                <p className="mt-5 max-w-xl leading-relaxed text-muted">{rang.summary}</p>
              </SectionHead>
              <div data-reveal>
                <ul className="mt-8 border-t border-line">
                  {rang.facts.map((f) => (
                    <li key={f} className="border-b border-line py-3 font-medium">
                      {f}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-sm text-muted">{rang.stack.join(' · ')}</p>
                <p className="mt-1 text-sm text-faint">{rang.statusNote}</p>
                <div className="mt-7 flex items-center gap-4">
                  <AppIcon id={rang.id} name={rang.name} icon={rang.icon} />
                  <a href={repoUrl(rang.repo)} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                    <Brand name="github" /> 코드와 설계 문서
                  </a>
                </div>
              </div>
            </div>
            <div data-reveal style={{ '--i': 1 } as React.CSSProperties}>
              <RangFace />
            </div>
          </div>

          <div className="mt-24 md:mt-32">
            <Sub code="ONE REQUEST" title="“내일 오후 3시에 치과 일정 넣어줘”">
              이 한마디가 지나가는 길입니다. 캘린더는 바깥을 바꾸는 일이라, 랭은 바로 넣지 않고 카드를 먼저 보여 줍니다.
            </Sub>
            <figure className="mt-10" data-reveal>
              <picture>
                <source media="(max-width: 767px)" srcSet="/rang/approval-card.webp" width={770} height={690} />
                <img
                  src="/rang/console-approval.webp"
                  alt="랭 콘솔 화면. 치과 일정을 부탁하자 무엇을, 어디에, 어떻게 되돌리는지 적은 승인 카드가 떠 있고 승인·수정·거절 버튼이 있다."
                  width={1920}
                  height={1200}
                  loading="lazy"
                  className="h-auto w-full border border-line-strong"
                />
              </picture>
              <figcaption className="mt-3 text-sm text-faint">데모 모드 화면입니다. 날씨·금액·장애는 예시 데이터입니다.</figcaption>
            </figure>
            <ol className="mt-10 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
              {flow.map((s, i) => (
                <li key={s.title} className="border-t border-line-strong pt-4" data-reveal style={{ '--i': i } as React.CSSProperties}>
                  <p className="mono text-[11px] text-faint">{String(i + 1).padStart(2, '0')}</p>
                  <h4 className="mt-1.5 font-semibold">{s.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-24 grid gap-10 md:mt-32 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
            <Sub code="APPROVAL POLICY" title="어디까지 맡길지 먼저 정했습니다">
              비서가 편하려면 알아서 해야 하고, 안심하려면 멋대로 하면 안 됩니다. 그래서 할 수 있는 일을 다섯 등급으로 나눴습니다.
            </Sub>
            <ul className="border-t border-line-strong" data-reveal>
              {levels.map((l) => (
                <li
                  key={l.id}
                  className="grid grid-cols-[2.5rem_1fr] items-center gap-x-4 gap-y-3 border-b border-line py-4 sm:grid-cols-[2.5rem_1fr_auto]"
                >
                  <span className="mono text-sm">{l.id}</span>
                  <div>
                    <p className="font-semibold">{l.what}</p>
                    <p className="text-sm text-muted">{l.example}</p>
                  </div>
                  <span className={`col-start-2 justify-self-start border px-2.5 py-1 text-sm sm:col-start-3 ${ruleStyle[l.tone]}`}>
                    {l.rule}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-24 md:mt-32">
            <Sub code="WHAT IT DOES" title="이렇게 말하면 됩니다" />
            <ul className="mt-10 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              {abilities.map((a, i) => (
                <li key={a.title} data-reveal style={{ '--i': i % 3 } as React.CSSProperties}>
                  <p className="inline-block border border-line-strong px-3.5 py-2.5 font-medium">{a.say}</p>
                  <h4 className="mt-4 font-semibold">{a.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{a.body}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-24 grid gap-14 md:mt-32 lg:grid-cols-2 lg:gap-16">
            <div>
              <Sub code="GUARDS" title="틀리거나 새지 않게" />
              <dl className="mt-8 border-t border-line-strong" data-reveal>
                {guards.map((g) => (
                  <div key={g.title} className="border-b border-line py-4">
                    <dt className="font-semibold">{g.title}</dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-muted">{g.body}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <Sub code="VERSIONS" title="나흘 동안 이렇게 자랐습니다" />
              <ol className="mt-8 border-t border-line-strong" data-reveal>
                {versions.map((v) => (
                  <li key={v.v} className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-b border-line py-4 sm:grid-cols-[2.5rem_1fr_auto]">
                    <span className="mono text-sm">{v.v}</span>
                    <span className="leading-relaxed">{v.body}</span>
                    <time dateTime={v.date} className="col-start-2 text-sm tabular-nums text-faint sm:col-start-3">
                      {v.date}
                    </time>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <p className="mt-14 text-xs text-faint">
            두상 모델: Lee Perry-Smith, “Infinite, 3D Head Scan”(
            <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener noreferrer" className="link">
              CC BY 3.0
            </a>
            )을 바탕으로 재질과 효과를 입혔습니다.
          </p>
        </div>
      </section>
      <PixelEdge flip />
    </div>
  );
}
