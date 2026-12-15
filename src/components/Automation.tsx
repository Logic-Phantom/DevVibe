import { briefings, hubFacts, operations, publishers, type AutomationItem } from '@/data/automations';
import { ORBIT } from '@/data/space';
import { DaySchedule, PostChart, RunBars } from './Charts';
import { AppIcon, Brand, Line } from './Icons';
import SectionHead from './SectionHead';

function Row({ a }: { a: AutomationItem }) {
  const body = (
    <>
      <AppIcon id={a.id} name={a.name} icon={a.icon} brand={a.brand} />
      <div className="min-w-0">
        <p className="flex items-center gap-1.5 font-semibold">
          {a.name}
          {a.href && <Line name="arrow-up-right" className="h-3.5 w-3.5 text-faint" />}
        </p>
        <p className="text-sm text-muted">{a.kind}</p>
      </div>
      <p className="col-span-2 text-sm leading-relaxed text-muted md:col-span-1">{a.summary}</p>
      <p className="col-span-2 text-sm text-muted md:col-span-1 md:text-right">
        <span className="font-medium tabular-nums text-ink">{a.time}</span>
        <span className="ml-2 md:ml-0 md:block">{a.note}</span>
      </p>
    </>
  );
  return (
    <li id={`app-${a.id}`} className="scroll-mt-24 border-b border-line">
      {a.href ? (
        <a href={a.href} target="_blank" rel="noopener noreferrer" className="row row-link">
          {body}
        </a>
      ) : (
        <div className="row">{body}</div>
      )}
    </li>
  );
}

function Group({
  title,
  code,
  note,
  items,
  facts,
}: {
  title: string;
  code: string;
  note: string;
  items: AutomationItem[];
  facts?: string[];
}) {
  return (
    <div className="mt-20" data-reveal>
      <p className="kicker flex items-center gap-2">
        <span className="planet h-2.5 w-2.5" style={{ ['--pc' as string]: ORBIT.ops.color }} aria-hidden />
        ORBIT 02 · {code}
      </p>
      <h3 className="mt-3 text-xl font-semibold">{title}</h3>
      <p className="mt-1 text-muted">{note}</p>
      {facts && (
        <ul className="mt-4 space-y-1.5 text-sm text-muted">
          {facts.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      )}
      <ul className="mt-5 border-t border-line">
        {items.map((a) => (
          <Row key={a.id} a={a} />
        ))}
      </ul>
    </div>
  );
}

export default function Automation() {
  return (
    <section id="automation" className="section">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
          <SectionHead
            id="automation"
            title="자동화"
            planets={[ORBIT.publish.color, ORBIT.ops.color]}
            meta={`${publishers.length + briefings.length + operations.length} BODIES`}
          >
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
              글과 영상을 만들고 검사해서 플랫폼에 올리는 일까지 이어서 처리합니다. 대부분 GitHub Actions에서 돌아 PC를 꺼 두어도 됩니다.
            </p>
            <p className="kicker mt-8 flex items-center gap-2">
              <span className="planet h-2.5 w-2.5" style={{ ['--pc' as string]: ORBIT.publish.color }} aria-hidden />
              ORBIT 01 · 가장 안쪽 궤도 — 매일 자동 게시
            </p>
          </SectionHead>
          <div className="hud p-5 sm:p-6" data-reveal style={{ '--i': 1 } as React.CSSProperties}>
            <DaySchedule />
          </div>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {publishers.map((p, i) => (
            <article
              key={p.id}
              id={`app-${p.id}`}
              className="hud scroll-mt-24 p-6 sm:p-7"
              data-reveal
              style={{ '--i': i % 2 } as React.CSSProperties}
            >
              <p className="kicker mb-5 flex justify-between">
                <span>BODY {String(i + 1).padStart(2, '0')}</span>
                <span className="tabular-nums">T {p.time} KST</span>
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <span className="relative">
                  <AppIcon id={p.id} name={p.name} icon size="h-14 w-14" />
                  <span
                    className="planet absolute -bottom-1 -right-1 h-3.5 w-3.5"
                    style={{ ['--pc' as string]: ORBIT.publish.color }}
                    aria-hidden
                  />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-2xl font-semibold tracking-[-0.02em]">{p.name}</h3>
                  <p className="mt-0.5 flex items-center gap-1.5 text-sm text-muted">
                    <Brand name={p.platform} /> {p.channel} · 매일 {p.time}
                  </p>
                </div>
                {p.link && (
                  <a
                    href={p.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link inline-flex items-center gap-1 text-sm"
                  >
                    {p.link.label} <Line name="arrow-up-right" className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
              <p className="mt-5 leading-relaxed text-muted">{p.summary}</p>
              <ol className="mt-7 grid grid-cols-4 gap-x-2 gap-y-6 sm:grid-cols-7">
                {p.steps.map((s, k) => (
                  <li key={s.label} className="text-xs leading-snug">
                    <span className="mb-2.5 flex items-center gap-1.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[color:var(--hud-dim)] text-hud">
                        <Line name={s.icon} className="h-4 w-4" />
                      </span>
                      <span className="h-px flex-1 border-t border-dashed border-line-strong" aria-hidden />
                    </span>
                    <span className="mono mb-0.5 block text-[10px] text-faint">{String(k + 1).padStart(2, '0')}</span>
                    {s.label}
                  </li>
                ))}
              </ol>
              <ul className="mt-6 space-y-1.5 text-sm text-muted">
                {p.facts.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-faint">{p.stack.join(' · ')}</p>
            </article>
          ))}
        </div>

        <div className="hud mt-20 p-6 sm:p-8" data-reveal>
          <p className="kicker mb-8 flex justify-between gap-4">
            <span>TELEMETRY · 최근 30일 기록</span>
            <span className="hidden sm:inline">SOURCE · GitHub Actions</span>
          </p>
          <div className="grid gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
            <PostChart />
            <RunBars />
          </div>
        </div>

        <Group
          title="아침 브리핑"
          code="BRIEFING"
          note="네 서비스의 결과를 허브가 모아 카톡 1건과 암호화 대시보드로 보냅니다. 비공개로 운영합니다."
          items={briefings}
          facts={hubFacts}
        />
        <Group title="운영과 백업" code="OPERATIONS" note="자동화가 멈추지 않았는지 살피고, 저장소와 파일을 지킵니다." items={operations} />
      </div>
    </section>
  );
}
