import { building, earlier, released, repoUrl, type Project } from '@/data/projects';
import { StageBar } from './Charts';
import { AppIcon, Brand, Line } from './Icons';

// 자동화는 위 섹션에서 보여 주므로 여기서는 뺍니다.
const apps = building.filter((p) => !p.automation);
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
    <ul className="mt-5 border-t border-line">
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

export default function Projects() {
  return (
    <section id="work" className="section">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-end">
          <div>
            <h2 className="h2">앱</h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
              지금 출시한 앱은 토스 미니앱 {released.length}개입니다. Google Play 앱은 아직 출시 전입니다.
            </p>
          </div>
          <StageBar
            parts={[
              { label: '토스 출시', value: released.length, tone: 'bg-data', text: 'text-data-ink' },
              { label: 'Google Play 검토 중', value: review.length, tone: 'bg-wait', text: 'text-wait-ink' },
              { label: '개발·테스트 중', value: making.length, tone: 'bg-line-strong', text: 'text-ink' },
            ]}
          />
        </div>

        <h3 className="mt-16 text-xl font-semibold">출시</h3>
        <ul className="mt-5 grid gap-x-12 md:grid-cols-2">
          {released.map((p) => (
            <li key={p.id} id={`app-${p.id}`} className="scroll-mt-24 border-t border-line py-8">
              <article className="flex h-full flex-col">
                <div className="flex items-center gap-4">
                  <AppIcon id={p.id} name={p.name} icon={p.icon} size="h-14 w-14" />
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
            </li>
          ))}
        </ul>

        {review.length > 0 && (
          <>
            <h3 className="mt-14 text-xl font-semibold">Google Play 검토 중</h3>
            <Rows items={review} />
          </>
        )}

        <h3 className="mt-14 text-xl font-semibold">개발·테스트 중</h3>
        <Rows items={making} />

        <h3 className="mt-14 text-xl font-semibold">이전 작업</h3>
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
