const principles = [
  {
    title: 'AI는 만들고, 검사는 코드가 한다',
    body: 'CHIPLY의 숫자는 모두 Python이 계산하고 AI는 설명만 씁니다. 근거에 없는 숫자나 주소가 나오면 코드가 지웁니다. 팩폭선배는 사람이 승인한 문장만 게시합니다.',
  },
  {
    title: '멈춰도 다시 이어지게 만든다',
    body: '예약 실행은 늦거나 빠질 수 있습니다. 그래서 재시도 시간을 따로 두고, 이미 올린 글은 다시 올리지 않게 막습니다. 아침 브리핑은 07:15까지 기다렸다 보내고, 늦게 온 결과는 카톡을 다시 보내지 않고 대시보드만 고칩니다. AI Automation HQ가 여러 저장소를 지켜보고 이상을 찾습니다.',
  },
  {
    title: '하나가 막혀도 그날 게시는 이어지게 한다',
    body: 'AI 응답이 막히면 미리 준비한 문장이나 다른 제작 방식으로 바꿉니다. 팩폭선배는 릴스 업로드가 실패하면 카드뉴스로 대신 올립니다.',
  },
  {
    title: '확인한 것과 아닌 것을 나눠 적는다',
    body: '테스트, 실기기, 스토어 단계를 따로 기록합니다. 확인하지 못한 일은 끝났다고 쓰지 않습니다.',
  },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div>
          <h2 className="h2">일하는 방식</h2>
          <p className="mt-4 max-w-sm leading-relaxed text-muted">
            Java·Spring과 웹 개발로 실무를 시작했습니다. 지금은 AI와 함께 만들고, 결과를 검사하고 운영하는 과정까지 자동화합니다.
          </p>
        </div>
        <ul className="border-t border-line">
          {principles.map((p) => (
            <li key={p.title} className="border-b border-line py-7">
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 max-w-2xl leading-relaxed text-muted">{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
