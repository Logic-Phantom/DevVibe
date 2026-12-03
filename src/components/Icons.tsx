/* eslint-disable @next/next/no-img-element */
import { brandPaths, linePaths } from './icon-paths';

// 브랜드 로고(Simple Icons). 없는 이름이면 그리지 않습니다.
export function Brand({ name, className = 'h-4 w-4' }: { name: string; className?: string }) {
  const d = brandPaths[name as keyof typeof brandPaths];
  if (!d) return null;
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={`shrink-0 ${className}`}>
      <path d={d} />
    </svg>
  );
}

// 선 아이콘(Lucide)
export function Line({ name, className = 'h-4 w-4' }: { name: string; className?: string }) {
  const html = linePaths[name as keyof typeof linePaths];
  if (!html) return null;
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={`shrink-0 ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

// 앱 아이콘: 실제 아이콘 → 플랫폼 로고 → 이름 첫 글자 순서로 씁니다.
export function AppIcon({
  id,
  name,
  icon,
  brand,
  size = 'h-11 w-11',
}: {
  id: string;
  name: string;
  icon?: boolean;
  brand?: string;
  size?: string;
}) {
  if (icon) {
    return <img src={`/apps/${id}.webp`} alt="" width={56} height={56} className={`app-icon object-cover ${size}`} />;
  }
  return (
    <span className={`app-icon ${size} flex items-center justify-center bg-sunk text-ink`}>
      {brand && brand in brandPaths ? <Brand name={brand} className="h-[45%] w-[45%]" /> : name.slice(0, 1)}
    </span>
  );
}
