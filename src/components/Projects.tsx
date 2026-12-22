import { building, earlier, released, repoUrl, type Project } from '@/data/projects';
import { ORBIT } from '@/data/space';
import { StageBar } from './Charts';
import { AppIcon, Brand, Line } from './Icons';
import SectionHead from './SectionHead';

// 자동화는 위 섹션에서 보여 주므로 여기서는 뺍니다. spotlight(랭)는 목록 대신 맨 위 카드로 보여 줍니다.
const apps = building.filter((p) => !p.automation);
const spotlight = apps.find((p) => p.spotlight);
const review = apps.filter((p) => p.status === 'review');
const making = apps.filter((p) => p.status !== 'review');
const past = earlier.filter((p) => !p.automation);

const dot: Record<Project['status'], string> = {
  released: 'bg-ok',
  live: 'bg-ok',
  review: 'bg-wait',
  building: 'bg-faint',
  archived: 'bg-faint',
};

function Status({ p }: { p: Project }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm text-muted">
      <span className={`h-1.5 w-1.5 rounded-full ${dot[p.status]}`} aria-hidden />
      {p.statusNote.startsWith('Google Play') && <Brand name="googleplay" className="h-3.5 w-3.5" />}
      {p.statusNote}
    </span>
  );
}

function Rows({ items }: { items: Project[] }) {
  return (
    <ul className="mt-5 border-t border-line" data-reveal>
      {items.map((p) => (
        <li key={p.id} id={`app-${p.id}`} className="scroll-mt-24 border-b border-line">
          <a href={p.link?.href ?? repoUrl(p.repo)} target="_blank" rel="noopener noreferrer" className="row row-link">
            <AppIcon id={p.id} name={p.name} icon={p.icon} />
            <div className="min-w-0">
              <p className="flex items-center gap-1.5 font-semibold">
                {p.name}
                <Line name="arrow-up-right" className="h-3.5 w-3.5 text-faint" />
              </p>
              <p className="text-sm text-muted">
                {p.kind} · {p.platform}
              </p>
            </div>
            <p className="col-span-2 text-sm leading-relaxed text-muted md:col-span-1">{p.summary}</p>
            <div className="col-span-2 md:col-span-1 md:text-right">
              <Status p={p} />
            </div>
          </a>
        </li>
      ))}
    </ul>
  );
}

// 앱 카드 안쪽. 출시한 앱과 랭이 같은 모양을 씁니다.
function Card({ p, color, turn }: { p: Project; color: string; turn: number }) {
  return (
    <article className="flex h-full flex-col">
      <div className="flex items-center gap-5">
        <span
          className="orbit-slot"
          style={{ ['--pc' as string]: color, ['--d' as string]: `${turn}s` }}
        >
          <span className="moon-track" aria-hidden />
          <AppIcon id={p.id} name={p.name} icon={p.icon} size="h-14 w-14" />
        </span>
        <div className="min-w-0">
          <h4 className="text-lg font-semibold">{p.name}</h4>
          <p className="text-sm text-muted">{p.kind}</p>
        </div>
      </div>
      <div className="mt-4">
        <Status p={p} />
      </div>
      <p className="mt-2 leading-relaxed text-muted">{p.summary}</p>
      <p className="mb-5 mt-3 text-sm text-muted">{p.facts.join(' · ')}</p>
      <div className="mt-auto flex flex-wrap items-baseline justify-between gap-3">
        <span className="text-sm text-faint">{p.stack.join(' · ')}</span>
        <a
          href={repoUrl(p.repo)}
          target="_blank"
          rel="noopener noreferrer"
          className="link inline-flex items-center gap-1.5 text-sm"
        >
          <Brand name="github" className="h-3.5 w-3.5" /> GitHub
        </a>
      </div>
    </article>
  );
}

// 묶음 머리말: 이 묶음이 첫 화면의 몇 번째 궤도인지 함께 적습니다.
function Orbit({ no, code, color, title }: { no: string; code: string; color: string; title: string }) {
  return (
    <div className="mt-20" data-reveal>
      <p className="kicker flex items-center gap-2">
        <span className="planet h-2.5 w-2.5" style={{ ['--pc' as string]: color }} aria-hidden />
        ORBIT {no} · {code}
      </p>
      <h3 className="mt-3 text-xl font-semibold">{title}</h3>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="work" className="section">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-end">
          <SectionHead
            id="work"
            title="앱"
            planets={[ORBIT.released.color, ORBIT.building.color]}
            meta={`${released.length + apps.length} BODIES`}
          >
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
              지금 출시한 앱은 토스 미니앱 {released.length}개입니다. Google Play 앱 {review.length}개는 검토 중입니다.
            </p>
          </SectionHead>
          <div data-reveal style={{ '--i': 1 } as React.CSSProperties}>
          <StageBar
            parts={[
              { label: '토스 출시', value: released.length, tone: 'bg-data', text: 'text-data-ink' },
              { label: 'Google Play 검토 중', value: review.length, tone: 'bg-wait', text: 'text-wait-ink' },
              { label: '개발·테스트 중', value: making.length, tone: 'bg-line-strong', text: 'text-ink' },
            ]}
          />
          </div>
        </div>

        {spotlight && (
          <div id={`app-${spotlight.id}`} className="hud mt-14 scroll-mt-24 p-6" data-reveal>
            <Card p={spotlight} color={ORBIT.building.color} turn={14} />
          </div>
        )}

        <Orbit no="03" code="LAUNCHED" color={ORBIT.released.color} title="출시" />
        <ul className="mt-6 grid gap-6 md:grid-cols-2">
          {released.map((p, i) => (
            <li
              key={p.id}
              id={`app-${p.id}`}
              className="hud scroll-mt-24 p-6"
              data-reveal
              style={{ '--i': i % 2 } as React.CSSProperties}
            >
              <Card p={p} color={ORBIT.released.color} turn={12 + i * 3} />
            </li>
          ))}
        </ul>

        {review.length > 0 && (
          <>
            <Orbit no="04" code="AWAITING LAUNCH" color={ORBIT.building.color} title="Google Play 검토 중" />
            <Rows items={review} />
          </>
        )}

        <Orbit no="04" code="UNDER CONSTRUCTION" color={ORBIT.building.color} title="개발·테스트 중" />
        <Rows items={making.filter((p) => !p.spotlight)} />

        <Orbit no="··" code="DRIFTING" color="#5d636c" title="이전 작업" />
        <Rows items={past} />

        <a
          href="https://github.com/Logic-Phantom?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ghost mt-10 w-full sm:w-auto"
        >
          <Brand name="github" /> 전체 저장소 보기
        </a>
      </div>
    </section>
  );
}
