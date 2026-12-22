'use client';

import { useEffect, useRef, useState } from 'react';
import { SECTORS } from '@/data/space';

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function seeded(n: number) {
  let s = n;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

// 페이지 전체 뒤에 깔리는 별과 떠다니는 파편. 멀리 있는 별일수록 스크롤에 덜 움직입니다.
export function SpaceBackdrop() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d')!;
    const r = seeded(4242);
    const layers = [
      { depth: 0.05, count: 140, size: 0.7, alpha: 0.35 },
      { depth: 0.12, count: 70, size: 1.1, alpha: 0.5 },
      { depth: 0.24, count: 24, size: 1.6, alpha: 0.7 },
    ].map((l) => ({ ...l, stars: Array.from({ length: l.count }, () => ({ x: r(), y: r(), tw: r() * 6.28 })) }));
    // 파편: 레퍼런스처럼 작은 도형이 천천히 돌며 떠다닙니다.
    const shapes = ['tri', 'plus', 'diamond', 'dash', 'ring'] as const;
    const debris = Array.from({ length: 16 }, (_, i) => ({
      x: r(),
      y: r(),
      kind: shapes[i % shapes.length],
      size: 4 + r() * 6,
      rot: r() * 6.28,
      spin: (r() - 0.5) * 0.6,
      drift: (r() - 0.5) * 6,
      depth: 0.3 + r() * 0.5,
      blue: r() > 0.45,
    }));

    let W = 0, H = 0, raf = 0, t = 0, last = performance.now();
    const still = reduced();
    const resize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const wrap = (v: number, m: number) => ((v % m) + m) % m;

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!still) t += dt;
      const sy = window.scrollY;
      ctx.clearRect(0, 0, W, H);

      for (const l of layers) {
        for (const s of l.stars) {
          const y = wrap(s.y * H * 1.5 - sy * l.depth, H * 1.5) - H * 0.25;
          if (y < -2 || y > H + 2) continue;
          const a = l.alpha * (0.75 + 0.25 * Math.sin(t * 1.3 + s.tw));
          ctx.fillStyle = `rgba(22,22,22,${a * 0.45})`;
          ctx.fillRect(s.x * W, y, l.size, l.size);
        }
      }

      ctx.lineWidth = 1;
      for (const d of debris) {
        const x = wrap(d.x * W + t * d.drift, W);
        const y = wrap(d.y * H * 2 - sy * d.depth - t * 3, H * 2) - H * 0.5;
        if (y < -20 || y > H + 20) continue;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(d.rot + t * d.spin);
        ctx.strokeStyle = d.blue ? 'rgba(47,98,204,0.45)' : 'rgba(22,22,22,0.22)';
        ctx.fillStyle = ctx.strokeStyle;
        const z = d.size;
        ctx.beginPath();
        if (d.kind === 'tri') {
          ctx.moveTo(0, -z);
          ctx.lineTo(z * 0.87, z * 0.5);
          ctx.lineTo(-z * 0.87, z * 0.5);
          ctx.closePath();
          ctx.fill();
        } else if (d.kind === 'plus') {
          ctx.moveTo(-z, 0);
          ctx.lineTo(z, 0);
          ctx.moveTo(0, -z);
          ctx.lineTo(0, z);
          ctx.stroke();
        } else if (d.kind === 'diamond') {
          ctx.moveTo(0, -z);
          ctx.lineTo(z * 0.6, 0);
          ctx.lineTo(0, z);
          ctx.lineTo(-z * 0.6, 0);
          ctx.closePath();
          ctx.stroke();
        } else if (d.kind === 'dash') {
          ctx.moveTo(-z, 0);
          ctx.lineTo(z, 0);
          ctx.stroke();
        } else {
          ctx.arc(0, 0, z * 0.6, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }
      if (!still) raf = requestAnimationFrame(draw);
    };

    const redraw = () => still && draw(performance.now());
    window.addEventListener('scroll', redraw, { passive: true });
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) {
        last = performance.now();
        raf = requestAnimationFrame(draw);
      }
    };
    document.addEventListener('visibilitychange', onVis);
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', redraw);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10 h-screen w-screen" />;
}

// data-reveal이 붙은 요소를 화면에 들어올 때 떠오르게 합니다.
export function Reveal() {
  useEffect(() => {
    if (reduced()) return;
    const root = document.documentElement;
    const els = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];
    // 이미 화면에 보이는 것은 숨기지 않습니다.
    const vh = window.innerHeight;
    els.forEach((el) => el.getBoundingClientRect().top < vh * 0.9 && el.classList.add('is-in'));
    root.classList.add('reveal-on');
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        }),
      { rootMargin: '0px 0px -8% 0px' },
    );
    els.forEach((el) => !el.classList.contains('is-in') && io.observe(el));
    return () => {
      io.disconnect();
      root.classList.remove('reveal-on');
    };
  }, []);
  return null;
}

// 오른쪽 항로: 지금 어느 섹션을 지나고 있는지 작은 행성으로 보여 줍니다(넓은 화면만).
export function Trajectory() {
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(-1);
  const [shown, setShown] = useState(false);
  const [marks, setMarks] = useState<number[]>([]);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const update = () => {
      const first = document.getElementById(SECTORS[0].id);
      const end = document.documentElement.scrollHeight - window.innerHeight;
      if (!first || end <= 0) return;
      const start = first.offsetTop - window.innerHeight * 0.5;
      const span = end - start;
      const y = window.scrollY;
      setShown(y > start);
      setProgress(Math.max(0, Math.min(1, (y - start) / span)));
      const tops = SECTORS.map((s) => document.getElementById(s.id)?.offsetTop ?? 0);
      setMarks(tops.map((top) => Math.max(0, Math.min(1, (top - window.innerHeight * 0.4 - start) / span))));
      // 항로가 놓인 화면 가운데에 검은 섹션(랭)이 오면 밝은 색으로 바꿉니다.
      const box = document.getElementById('rang')?.getBoundingClientRect();
      const mid = window.innerHeight / 2;
      setDark(Boolean(box && box.top < mid && box.bottom > mid));
      let a = -1;
      tops.forEach((top, i) => y + window.innerHeight * 0.4 >= top && (a = i));
      // 맨 아래에 닿으면 마지막 섹션(연락)이 짧아도 도착한 것으로 칩니다.
      setActive(y >= end - 4 ? SECTORS.length - 1 : a);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <nav
      aria-label="섹션 항로"
      className={`${dark ? 'on-dark' : ''} fixed right-5 top-1/2 z-40 hidden h-[52vh] -translate-y-1/2 transition-opacity duration-500 min-[1360px]:block ${
        shown ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <div className="relative h-full w-px bg-line-strong">
        <div className="absolute left-0 top-0 w-px bg-hud" style={{ height: `${progress * 100}%` }} />
        {SECTORS.map((s, i) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="group absolute right-0 flex -translate-y-1/2 items-center gap-2"
            style={{ top: `${(marks[i] ?? i / (SECTORS.length - 1)) * 100}%` }}
          >
            <span
              className={`mono whitespace-nowrap text-[10px] transition-[opacity,color] ${
                active === i ? 'text-ink' : 'text-faint opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'
              }`}
            >
              {s.no} {s.label}
            </span>
            <span
              className={`-mr-[3px] h-[7px] w-[7px] border transition-colors ${
                active >= i ? 'border-hud bg-hud' : 'border-line-strong bg-bg'
              }`}
              style={{ transform: 'rotate(45deg)' }}
            />
          </a>
        ))}
        <span
          className="planet absolute -left-[6px] h-[13px] w-[13px] -translate-y-1/2"
          style={{ top: `${progress * 100}%`, ['--pc' as string]: 'var(--o-publish)' }}
          aria-hidden
        />
      </div>
    </nav>
  );
}
