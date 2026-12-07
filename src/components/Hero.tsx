import { building, released, repoUrl } from '@/data/projects';
import { automationCount, briefings, operations, publishers, stats, type AutomationItem } from '@/data/automations';
import { CountUp } from './Charts';
import Orbit, { type OrbitBody, type OrbitRing } from './Orbit';

const enter = (i: number) => ({ 'data-enter': true, style: { '--i': i } as React.CSSProperties });

// 가운데(나)에서 가까운 궤도일수록 매일 돌아가는 일입니다.
const rings: OrbitRing[] = [
  { label: '콘텐츠 자동 게시', color: '#d9a441' },
  { label: '브리핑·운영 자동화', color: '#6f93d8' },
  { label: '토스에 출시한 앱', color: '#5fb88a' },
  { label: '검토·개발 중인 앱', color: '#9aa3ad' },
];

const fromAuto = (a: AutomationItem, ring: number): OrbitBody => ({
  id: a.id,
  name: a.name,
  kind: a.kind,
  summary: a.summary,
  note: a.time ? (/^\d/.test(a.time) ? `매일 ${a.time} · ${a.note}` : `${a.time} · ${a.note}`) : a.note,
  ring,
  icon: a.icon,
  brand: a.brand,
  href: a.href,
});

const bodies: OrbitBody[] = [
  ...publishers.map((p) => ({
    id: p.id,
    name: p.name,
    kind: `${p.channel} 자동 게시`,
    summary: p.summary,
    note: `매일 ${p.time} · ${p.stack.join(' · ')}`,
    ring: 0,
    icon: true,
    href: p.link?.href,
  })),
  ...briefings.map((a) => fromAuto({ ...a, href: undefined }, 1)),
  ...operations.map((a) => fromAuto(a, 1)),
  ...released.map((p) => ({
    id: p.id,
    name: p.name,
    kind: `${p.kind} · ${p.platform}`,
    summary: p.summary,
    note: p.statusNote,
    ring: 2,
    icon: Boolean(p.icon),
    href: repoUrl(p.repo),
  })),
  ...building
    .filter((p) => !p.automation)
    .map((p) => ({
      id: p.id,
      name: p.name,
      kind: `${p.kind} · ${p.platform}`,
      summary: p.summary,
      note: p.statusNote,
      ring: 3,
      icon: Boolean(p.icon),
      href: p.link?.href ?? repoUrl(p.repo),
    })),
];

export default function Hero() {
  const posts = stats.posts.reduce((n, p) => n + p.counts.reduce((a, b) => a + b, 0), 0);
  const figures = [
    { label: '만들어 쓰는 자동화', value: automationCount, unit: '개' },
    { label: '30일간 자동 게시', value: posts, unit: '건' },
    { label: '토스에 출시한 앱', value: released.length, unit: '개' },
  ];

  return (
    <section id="top" className="on-dark bg-bg pb-16 pt-24 text-ink md:pt-28">
      <div className="wrap grid items-end gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
        <div>
          <p className="text-muted" {...enter(0)}>
            임채명 · AI를 활용하는 개발자
          </p>
          <h1
            className="mt-5 text-[2.5rem] font-bold leading-[1.2] tracking-[-0.035em] sm:text-5xl lg:text-[3.75rem]"
            {...enter(1)}
          >
            AI로 만들고,
            <br />
            자동으로 운영합니다.
          </h1>
          <p className="mt-6 max-w-[32rem] text-lg leading-relaxed text-muted" {...enter(2)}>
            AI와 함께 앱을 만들어 출시하고, 콘텐츠 제작부터 플랫폼 게시까지 반복되는 일을 자동화합니다.
          </p>
          <div className="mt-9 flex flex-wrap gap-3" {...enter(3)}>
            <a href="#automation" className="btn-primary">
              자동화 보기
            </a>
            <a href="#work" className="btn-ghost">
              앱 보기
            </a>
          </div>
        </div>
        <dl className="grid grid-cols-3 gap-4 lg:pb-2" {...enter(4)}>
          {figures.map((f) => (
            <div key={f.label} className="flex flex-col-reverse justify-end border-t border-line-strong pt-3">
              <dt className="mt-1 text-xs text-muted sm:text-sm">{f.label}</dt>
              <dd className="text-3xl font-semibold tracking-[-0.03em]">
                <CountUp value={f.value} />
                <span className="ml-0.5 text-lg font-medium">{f.unit}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="mt-2" {...enter(5)}>
        <Orbit bodies={bodies} rings={rings} />
      </div>
    </section>
  );
}
