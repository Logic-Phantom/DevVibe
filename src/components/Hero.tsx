import { released } from '@/data/projects';
import { automationCount, stats } from '@/data/automations';
import { DaySchedule } from './Charts';

const enter = (i: number) => ({ 'data-enter': true, style: { '--i': i } as React.CSSProperties });

export default function Hero() {
  const posts = stats.posts.reduce((n, p) => n + p.counts.reduce((a, b) => a + b, 0), 0);
  const figures = [
    { label: '만들어 쓰는 자동화', value: automationCount, unit: '개' },
    { label: '30일간 자동 게시', value: posts, unit: '건' },
    { label: '토스에 출시한 앱', value: released.length, unit: '개' },
  ];

  return (
    <section id="top" className="pb-20 pt-32 md:pt-36">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
        <div>
          <p className="text-muted" {...enter(0)}>
            임채명 · AI를 활용하는 개발자
          </p>
          <h1
            className="mt-5 text-[2.5rem] font-bold leading-[1.2] tracking-[-0.035em] sm:text-5xl lg:text-[4rem]"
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
          <dl className="mt-14 grid max-w-[34rem] grid-cols-3 gap-4" {...enter(4)}>
            {figures.map((f) => (
              <div key={f.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 text-xs text-muted sm:text-sm">{f.label}</dt>
                <dd className="text-3xl font-semibold tracking-[-0.03em]">
                  {f.value}
                  <span className="ml-0.5 text-lg font-medium">{f.unit}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div {...enter(5)}>
          <DaySchedule />
        </div>
      </div>
    </section>
  );
}
