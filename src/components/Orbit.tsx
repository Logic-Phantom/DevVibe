'use client';

import { useEffect, useRef, useState } from 'react';
import { AppIcon, Line } from './Icons';

export interface OrbitBody {
  id: string;
  name: string;
  kind: string;
  summary: string;
  note: string;
  ring: number;
  icon: boolean;
  brand?: string;
  href?: string;
}

export interface OrbitRing {
  label: string;
  color: string;
}

// 궤도 하나 = 묶음 하나. 반지름과 한 바퀴 시간(초)
const RADIUS = [1.0, 1.48, 1.96, 2.46];
const PERIOD = [110, 160, 220, 300];
const INCLINE = [1.5, -2, 2.5, -1.5];
const SUN_R = 0.17;
const DEPTH = 11; // 원근감. 클수록 평평합니다.

type Proj = { x: number; y: number; z: number; p: number };

function seeded(id: string) {
  let s = [...id].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 2147483647, 7) || 1;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

function hexToHsl(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l * 100];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  const h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, s * 100, l * 100];
}

// 행성 표면. 안쪽 두 궤도는 암석형, 바깥 두 궤도는 줄무늬 가스형.
function makeTexture(id: string, color: string, banded: boolean) {
  const size = 128;
  const c = document.createElement('canvas');
  c.width = size * 2;
  c.height = size;
  const g = c.getContext('2d')!;
  const rand = seeded(id);
  const [h, s, l] = hexToHsl(color);
  const hue = h + (rand() - 0.5) * 36;
  const tone = (dl: number, ds = 0) => `hsl(${hue} ${Math.max(8, s * 0.7 + ds)}% ${Math.min(80, Math.max(12, l + dl))}%)`;
  g.fillStyle = tone(0);
  g.fillRect(0, 0, size * 2, size);
  if (banded) {
    let y = 0;
    while (y < size) {
      const bh = 3 + rand() * 12;
      g.globalAlpha = 0.25 + rand() * 0.45;
      g.fillStyle = tone(rand() > 0.5 ? 12 : -14);
      g.fillRect(0, y, size * 2, bh);
      y += bh;
    }
  } else {
    for (let i = 0; i < 40; i++) {
      g.globalAlpha = 0.2 + rand() * 0.3;
      g.fillStyle = tone(rand() > 0.5 ? 10 : -16);
      g.beginPath();
      g.arc(rand() * size * 2, rand() * size, 4 + rand() * 18, 0, Math.PI * 2);
      g.fill();
    }
  }
  g.globalAlpha = 1;
  return c;
}

export default function Orbit({ bodies, rings }: { bodies: OrbitBody[]; rings: OrbitRing[] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);
  const selectedRef = useRef<string | null>(null);
  const pausedRef = useRef(false);
  selectedRef.current = selected;
  pausedRef.current = paused;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    const perRing = rings.map((_, r) => bodies.filter((b) => b.ring === r));
    const planets = bodies.map((b) => {
      const list = perRing[b.ring];
      const i = list.indexOf(b);
      const rand = seeded(b.id + 'size');
      return {
        b,
        phase: (i / list.length) * Math.PI * 2 + b.ring * 0.9,
        size: (b.ring === 2 ? 0.058 : 0.046) + rand() * 0.016,
        tex: makeTexture(b.id, rings[b.ring].color, b.ring >= 2),
        ringed: b.ring >= 2 && i === 1,
      };
    });
    const r = seeded('stars');
    const stars = Array.from({ length: 170 }, () => {
      return { x: r(), y: r(), r: r() > 0.88 ? 1.1 : 0.6, a: 0.12 + r() * 0.35 };
    });

    let W = 0, H = 0;
    let az = -12;
    let el = 16;
    let targetAz = az, targetEl = el;
    let t = 0;
    let last = performance.now();
    let hovered: string | null = null;
    let visible = true;
    let raf = 0;
    let shown: { id: string; x: number; y: number; r: number; z: number }[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      W = rect.width;
      H = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const narrow = W < 640;
      targetEl = el = narrow ? 24 : 16;
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    const world = (ring: number, a: number) => {
      const R = RADIUS[ring];
      const inc = (INCLINE[ring] * Math.PI) / 180;
      return { x: Math.cos(a) * R, y: Math.sin(a) * R * Math.sin(inc), z: Math.sin(a) * R * Math.cos(inc) };
    };
    const project = (w: { x: number; y: number; z: number }): Proj => {
      const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180;
      const x1 = w.x * Math.cos(a) - w.z * Math.sin(a);
      const z1 = w.x * Math.sin(a) + w.z * Math.cos(a);
      const y = w.y * Math.cos(e) - z1 * Math.sin(e);
      const z = w.y * Math.sin(e) + z1 * Math.cos(e);
      const p = DEPTH / (DEPTH - z);
      return { x: x1 * p, y: -y * p, z, p };
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!pausedRef.current) t += dt;
      az += (targetAz - az) * 0.1;
      el += (targetEl - el) * 0.1;

      // 모든 궤도가 화면 안에 들어오도록 축척을 정합니다(잘림 방지).
      const steps = 96;
      const orbitPts = RADIUS.map((_, r) =>
        Array.from({ length: steps + 1 }, (_, i) => project(world(r, (i / steps) * Math.PI * 2))),
      );
      let minX = Infinity, maxX = -Infinity, minY = -SUN_R * 1.2, maxY = SUN_R * 1.2;
      for (const pts of orbitPts)
        for (const q of pts) {
          minX = Math.min(minX, q.x - 0.08);
          maxX = Math.max(maxX, q.x + 0.08);
          minY = Math.min(minY, q.y - 0.08);
          maxY = Math.max(maxY, q.y + 0.08);
        }
      const padX = W < 640 ? 14 : 48;
      const padY = 28;
      const s = Math.min((W - padX * 2) / (maxX - minX), (H - padY * 2) / (maxY - minY));
      const ox = W / 2 - ((minX + maxX) / 2) * s;
      const oy = H / 2 - ((minY + maxY) / 2) * s;
      const sx = (q: Proj) => ox + q.x * s;
      const sy = (q: Proj) => oy + q.y * s;

      ctx.clearRect(0, 0, W, H);
      for (const st of stars) {
        ctx.fillStyle = `rgba(238,238,236,${st.a})`;
        ctx.fillRect(st.x * W, st.y * H, st.r, st.r);
      }

      const sel = selectedRef.current;
      const selRing = sel ? bodies.find((b) => b.id === sel)?.ring : undefined;
      const drawOrbits = (front: boolean) => {
        orbitPts.forEach((pts, r) => {
          ctx.beginPath();
          let pen = false;
          for (const q of pts) {
            if (q.z >= 0 === front) {
              if (pen) ctx.lineTo(sx(q), sy(q));
              else ctx.moveTo(sx(q), sy(q));
              pen = true;
            } else pen = false;
          }
          const on = selRing === r;
          ctx.strokeStyle = on ? 'rgba(238,238,236,0.5)' : `rgba(238,238,236,${front ? 0.17 : 0.08})`;
          ctx.lineWidth = on ? 1.2 : 1;
          ctx.setLineDash(r === 3 && !on ? [3, 4] : []);
          ctx.stroke();
        });
        ctx.setLineDash([]);
      };

      const items = planets.map((pl) => {
        const a = pl.phase + (t * Math.PI * 2) / PERIOD[pl.b.ring];
        const q = project(world(pl.b.ring, a));
        return { pl, q, x: sx(q), y: sy(q), r: Math.max(3, pl.size * s * q.p) };
      });
      const sun = project({ x: 0, y: 0, z: 0 });
      const sunX = sx(sun), sunY = sy(sun), sunR = SUN_R * s;

      drawOrbits(false);
      const order = [...items, null].sort((a, b) => (a ? a.q.z : 0) - (b ? b.q.z : 0));
      for (const it of order) {
        if (!it) {
          const corona = ctx.createRadialGradient(sunX, sunY, sunR * 0.7, sunX, sunY, sunR * 2.6);
          corona.addColorStop(0, 'rgba(252,211,120,0.22)');
          corona.addColorStop(1, 'rgba(252,211,120,0)');
          ctx.fillStyle = corona;
          ctx.beginPath();
          ctx.arc(sunX, sunY, sunR * 2.6, 0, Math.PI * 2);
          ctx.fill();
          const photo = ctx.createRadialGradient(sunX - sunR * 0.25, sunY - sunR * 0.25, sunR * 0.1, sunX, sunY, sunR);
          photo.addColorStop(0, '#fff7e2');
          photo.addColorStop(0.5, '#f8cc6a');
          photo.addColorStop(1, '#c9741c');
          ctx.fillStyle = photo;
          ctx.beginPath();
          ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
          ctx.fill();
          drawOrbits(true);
          continue;
        }
        const { pl, x, y, r } = it;
        if (pl.ringed) ring(x, y, r, true);
        ctx.save();
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.clip();
        const spin = ((t * 4 + pl.phase * 20) % 128 + 128) % 128;
        ctx.drawImage(pl.tex, spin, 0, 128, 128, x - r, y - r, r * 2, r * 2);
        const dx = sunX - x, dy = sunY - y;
        const d = Math.hypot(dx, dy) || 1;
        const shade = ctx.createRadialGradient(x + (dx / d) * r * 0.5, y + (dy / d) * r * 0.5, r * 0.1, x, y, r * 1.15);
        shade.addColorStop(0, 'rgba(255,250,235,0.14)');
        shade.addColorStop(0.55, 'rgba(8,9,12,0.1)');
        shade.addColorStop(1, 'rgba(8,9,12,0.88)');
        ctx.fillStyle = shade;
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
        ctx.restore();
        if (pl.ringed) ring(x, y, r, false);
        if (pl.b.id === sel || pl.b.id === hovered) {
          ctx.strokeStyle = pl.b.id === sel ? 'rgba(248,204,106,0.95)' : 'rgba(238,238,236,0.6)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(x, y, r + 5, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // 이름표: 고른 것 → 가리킨 것 → 앞쪽 순서로, 겹치면 생략합니다.
      ctx.font = `500 ${W < 640 ? 11 : 12}px "Pretendard Variable", Pretendard, sans-serif`;
      ctx.textBaseline = 'middle';
      const placed: [number, number, number, number][] = [];
      const rank = (it: (typeof items)[number]) =>
        it.pl.b.id === sel ? 1e3 : it.pl.b.id === hovered ? 1e2 : it.q.z;
      for (const it of [...items].sort((a, b) => rank(b) - rank(a))) {
        const name = it.pl.b.name;
        const w = ctx.measureText(name).width;
        let lx = it.x + it.r + 6;
        if (lx + w > W - 8) lx = it.x - it.r - 6 - w;
        lx = Math.max(8, Math.min(W - 8 - w, lx));
        const box: [number, number, number, number] = [lx - 2, it.y - 8, lx + w + 2, it.y + 8];
        const overlaps = (p: [number, number, number, number]) =>
          box[0] < p[2] && box[2] > p[0] && box[1] < p[3] && box[3] > p[1];
        const hit =
          placed.some(overlaps) ||
          items.some((o) => o !== it && overlaps([o.x - o.r, o.y - o.r, o.x + o.r, o.y + o.r])) ||
          overlaps([sunX - sunR, sunY - sunR, sunX + sunR, sunY + sunR]);
        const special = it.pl.b.id === sel || it.pl.b.id === hovered;
        if (hit && !special) continue;
        placed.push(box);
        ctx.fillStyle = special ? '#f4f4f2' : `rgba(238,238,236,${it.q.z >= 0 ? 0.78 : 0.45})`;
        ctx.fillText(name, lx, it.y);
      }

      shown = items.map((it) => ({ id: it.pl.b.id, x: it.x, y: it.y, r: it.r, z: it.q.z }));
      if (visible) raf = requestAnimationFrame(frame);
    };

    function ring(x: number, y: number, r: number, back: boolean) {
      const f = Math.max(0.18, Math.sin((el * Math.PI) / 180));
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(-0.25);
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 1.9, r * 1.9 * f, 0, back ? Math.PI : 0, back ? Math.PI * 2 : Math.PI);
      ctx.strokeStyle = 'rgba(226,210,170,0.45)';
      ctx.lineWidth = Math.max(1.2, r * 0.3);
      ctx.stroke();
      ctx.restore();
    }

    const hitTest = (cx: number, cy: number) => {
      const rect = canvas.getBoundingClientRect();
      const x = cx - rect.left, y = cy - rect.top;
      const hits = shown.filter((p) => Math.hypot(p.x - x, p.y - y) <= Math.max(p.r + 6, 13));
      return hits.sort((a, b) => b.z - a.z)[0]?.id ?? null;
    };

    let drag: { x: number; y: number; az: number; el: number; moved: boolean } | null = null;
    const down = (e: PointerEvent) => {
      drag = { x: e.clientX, y: e.clientY, az: targetAz, el: targetEl, moved: false };
    };
    const move = (e: PointerEvent) => {
      if (drag && e.buttons) {
        const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
        if (Math.hypot(dx, dy) > 4) {
          drag.moved = true;
          canvas.setPointerCapture(e.pointerId);
        }
        targetAz = drag.az + dx * 0.25;
        if (e.pointerType === 'mouse') targetEl = Math.max(6, Math.min(40, drag.el + dy * 0.15));
        return;
      }
      hovered = hitTest(e.clientX, e.clientY);
      canvas.style.cursor = hovered ? 'pointer' : 'grab';
    };
    const up = (e: PointerEvent) => {
      if (drag && !drag.moved) {
        const id = hitTest(e.clientX, e.clientY);
        if (id) setSelected(id);
      }
      drag = null;
    };
    const leave = () => (hovered = null);
    canvas.addEventListener('pointerdown', down);
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', () => (drag = null));
    canvas.addEventListener('pointerleave', leave);

    // 화면 밖에 있으면 그리지 않습니다.
    const io = new IntersectionObserver(([entry]) => {
      const was = visible;
      visible = entry.isIntersecting;
      if (visible && !was) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(canvas);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      visible = false;
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener('pointerdown', down);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerup', up);
      canvas.removeEventListener('pointerleave', leave);
    };
  }, [bodies, rings]);

  const current = bodies.find((b) => b.id === selected);

  return (
    <div>
      <div className="relative">
        <canvas
          ref={canvasRef}
          className="block h-[300px] w-full touch-pan-y sm:h-[clamp(360px,calc(100svh-460px),600px)]"
          role="img"
          aria-label={`자동화와 앱 ${bodies.length}개를 궤도로 나타낸 그림. 아래 목록에서 하나씩 고를 수 있습니다.`}
        />
        <div className="wrap pointer-events-none absolute inset-x-0 bottom-3 flex items-center justify-between text-xs text-faint">
          <span className="hidden sm:inline">끌어서 돌려 볼 수 있습니다</span>
          <button
            type="button"
            onClick={() => setPaused((v) => !v)}
            className="pointer-events-auto ml-auto inline-flex min-h-[32px] items-center gap-1.5 rounded-md border border-line px-2.5 text-muted transition-colors hover:border-line-strong hover:text-ink"
          >
            {paused ? '돌리기' : '멈추기'}
          </button>
        </div>
      </div>

      <div className="wrap grid gap-10 pt-8 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {rings.map((ring, r) => {
            const list = bodies.filter((b) => b.ring === r);
            return (
              <div key={ring.label}>
                <p className="flex items-center gap-2 text-sm font-semibold">
                  <span className="h-2 w-2 rounded-full" style={{ background: ring.color }} aria-hidden />
                  {ring.label}
                  <span className="font-normal text-faint">{list.length}</span>
                </p>
                <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm">
                  {list.map((b) => (
                    <li key={b.id}>
                      <button
                        type="button"
                        onClick={() => setSelected(b.id)}
                        aria-pressed={selected === b.id}
                        className={`py-0.5 transition-colors ${
                          selected === b.id ? 'text-ink underline underline-offset-4' : 'text-muted hover:text-ink'
                        }`}
                      >
                        {b.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="min-h-[11rem] border-t border-line-strong pt-5" aria-live="polite">
          {current ? (
            <>
              <div className="flex items-center gap-3">
                <AppIcon id={current.id} name={current.name} icon={current.icon} brand={current.brand} />
                <div className="min-w-0">
                  <p className="font-semibold">{current.name}</p>
                  <p className="text-sm text-muted">{current.kind}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted">{current.summary}</p>
              <p className="mt-2 text-sm text-faint">{current.note}</p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                <a href={`#app-${current.id}`} className="link">
                  목록에서 보기
                </a>
                {current.href && (
                  <a href={current.href} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1">
                    바로가기 <Line name="arrow-up-right" className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </>
          ) : (
            <p className="text-sm leading-relaxed text-muted">
              가운데에서 가까운 궤도일수록 매일 돌아가는 자동화이고, 바깥으로 갈수록 아직 만들고 있는 앱입니다. 행성이나 이름을 누르면 무엇인지 보여 드립니다.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
