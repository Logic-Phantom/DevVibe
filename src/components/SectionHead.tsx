import { SECTORS } from '@/data/space';

// 섹션 머리말: 작은 행성 + 구역 번호 + 치수선. 레퍼런스의 청사진 표기를 따릅니다.
export default function SectionHead({
  id,
  planets,
  meta,
  title,
  children,
}: {
  id: (typeof SECTORS)[number]['id'];
  planets: string[];
  meta?: string;
  title: string;
  children?: React.ReactNode;
}) {
  const s = SECTORS.find((x) => x.id === id)!;
  return (
    <div data-reveal>
      <div className="flex items-center gap-4">
        <span className="flex items-center -space-x-1" aria-hidden>
          {planets.map((c, i) => (
            <span
              key={c}
              className="planet"
              style={{ ['--pc' as string]: c, width: 14 - i * 3, height: 14 - i * 3 }}
            />
          ))}
        </span>
        <p className="kicker shrink-0">
          <span className="text-hud">{s.no}</span> / {s.code}
        </p>
        <div className="measure min-w-8 flex-1" aria-hidden />
        {meta && <p className="kicker shrink-0">{meta}</p>}
      </div>
      <h2 className="h2 mt-8">{title}</h2>
      {children}
    </div>
  );
}
