import SectionHead from './SectionHead';

const principles = [
  {
    title: 'AI는 만들고, 검사는 코드가 한다',
    body: '증시 소식을 정리하는 CHIPLY는 숫자를 모두 코드로 계산하고 AI는 설명만 씁니다. 근거 없는 숫자나 링크가 나오면 자동으로 지웁니다. 팩폭선배는 사람이 승인한 문장만 게시합니다.',
  },
  {
    title: '멈춰도 다시 이어지게 만든다',
    body: '예약한 작업은 늦거나 빠질 수 있습니다. 그래서 다시 시도할 시간을 따로 두고, 같은 글이 두 번 올라가지 않게 막습니다. 문제가 생기지 않았는지는 AI Automation HQ가 지켜봅니다.',
  },
  {
    title: '하나가 막혀도 그날 게시는 이어지게 한다',
    body: 'AI가 답하지 않으면 미리 준비한 문장이나 다른 방식으로 바꿉니다. 팩폭선배는 릴스 업로드가 실패하면 카드뉴스로 대신 올립니다.',
  },
  {
    title: '확인한 것과 아닌 것을 나눠 적는다',
    body: '직접 써 본 것과 아직 못 써 본 것을 따로 기록합니다. 확인하지 못한 일은 끝났다고 쓰지 않습니다.',
  },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHead id="about" title="일하는 방식" planets={['#c9741c']} meta={`${principles.length} RULES`}>
            <p className="mt-4 max-w-sm leading-relaxed text-muted">
              Java·Spring과 웹 개발로 실무를 시작했습니다. 지금은 AI와 함께 만들고, 결과를 검사하고 운영하는 과정까지 자동화합니다.
            </p>
          </SectionHead>
        </div>
        {/* 원칙 하나 = 항로의 한 지점. 왼쪽 점선이 항로입니다. */}
        <ol className="relative">
          <span className="absolute bottom-6 left-[15px] top-6 border-l border-dashed border-line-strong" aria-hidden />
          {principles.map((p, i) => (
            <li
              key={p.title}
              className="relative grid grid-cols-[32px_1fr] gap-x-6 pb-12 last:pb-0"
              data-reveal
              style={{ '--i': i } as React.CSSProperties}
            >
              <span className="relative mt-0.5 flex h-8 w-8 items-center justify-center rounded-full border border-hud bg-bg">
                <span className="mono text-[11px] text-hud">{String(i + 1).padStart(2, '0')}</span>
              </span>
              <div>
                <p className="kicker">WAYPOINT {String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-1.5 text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 max-w-2xl leading-relaxed text-muted">{p.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
