'use client';

import { useEffect, useRef, useState } from 'react';
import { nameOf, schedule, stats } from '@/data/automations';
import { AppIcon, Brand } from './Icons';

const day0 = Date.parse(`${stats.from}T00:00:00Z`);
const days = stats.posts[0].counts.length;
const dayAt = (i: number) => {
  const d = new Date(day0 + i * 86400e3);
  return `${d.getUTCMonth() + 1}월 ${d.getUTCDate()}일`;
};
const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);
const period = `${dayAt(0)} – ${dayAt(days - 1)}`;
const num = (n: number) => n.toLocaleString('ko-KR');

const CHANNEL: Record<string, string> = {
  strangerecords: 'youtube',
  factbok: 'instagram',
  techlog: 'gatsby',
  issueflow: 'threads',
  'haru-discovery': 'facebook',
  imjr: 'tiktok',
};
// 채널 색은 순서가 아니라 채널에 붙습니다(globals.css의 --c1~--c6).
const SERIES_COLOR: Record<string, string> = {
  strangerecords: 'var(--c1)',
  factbok: 'var(--c2)',
  techlog: 'var(--c3)',
  issueflow: 'var(--c4)',
  'haru-discovery': 'var(--c5)',
  imjr: 'var(--c6)',
};

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// 화면에 처음 들어오면 true가 됩니다.
function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced()) return setSeen(true);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen] as const;
}

// 0 → 1로 부드럽게 올라가는 값
function useProgress(start: boolean, ms = 1200) {
  const [p, setP] = useState(0);
  useEffect(() => {
    if (!start) return;
    if (reduced()) return setP(1);
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const x = Math.min(1, (now - t0) / ms);
      setP(1 - Math.pow(1 - x, 3));
      if (x < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, ms]);
  return p;
}

// 숫자가 0부터 세어 올라갑니다.
export function CountUp({ value, decimals = 0 }: { value: number; decimals?: number }) {
  const [ref, seen] = useInView<HTMLSpanElement>();
  const p = useProgress(seen, 1100);
  const [armed, setArmed] = useState(false);
  useEffect(() => setArmed(!reduced()), []);
  const shown = armed ? value * p : value; // 서버 렌더와 스크립트 없는 환경에서는 최종값
  return (
    <span ref={ref} className="tabular-nums">
      {decimals ? shown.toFixed(decimals) : num(Math.round(shown))}
    </span>
  );
}

function Head({ title, note }: { title: string; note: string }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
      <h3 className="text-base font-semibold">{title}</h3>
      <p className="text-sm text-muted">{note}</p>
    </div>
  );
}

function Key({ tone, label, color }: { tone?: string; label: string; color?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={`h-3 w-3 rounded-[3px] ${tone ?? ''}`} style={color ? { background: color } : undefined} aria-hidden />
      {label}
    </span>
  );
}

// 날짜별 게시. 칸 하나가 글·영상 하나이고, 그날 올라간 만큼 쌓입니다.
export function PostChart() {
  const [ref, seen] = useInView<HTMLElement>();
  const [hover, setHover] = useState<number | null>(null);
  const [table, setTable] = useState(false);

  // 기간 안에 게시가 없는 채널(막 시작한 자동화)은 뺍니다. 첫 게시가 집계되면 저절로 나옵니다.
  const series = stats.posts
    .filter((s) => sum(s.counts) > 0)
    .map((s) => {
      let streak = 0;
      for (let i = days - 1; i >= 0 && s.counts[i] > 0; i--) streak++;
      return { id: s.id, name: nameOf(s.id), daily: s.counts, total: sum(s.counts), streak };
    });
  const grand = sum(series.map((s) => s.total));
  const perDay = Array.from({ length: days }, (_, i) => series.filter((s) => s.daily[i] > 0).flatMap((s) => Array(s.daily[i]).fill(s)));
  const peak = Math.max(...perDay.map((d) => d.length));
  const first = perDay.findIndex((d) => d.length === peak);
  const BLOCK = 18;
  const GAP = 3;
  const height = peak * BLOCK + (peak - 1) * GAP;

  return (
    <figure ref={ref}>
      <Head title="날짜별 자동 게시" note={period} />
      <div className="mt-4 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <p className="text-4xl font-semibold tracking-[-0.03em]">
          <CountUp value={grand} />
          <span className="ml-1 text-lg font-medium">건</span>
        </p>
        <p className="text-sm text-muted">
          채널 {series.length}개 · 하루 최대 <b className="font-semibold text-ink">{peak}건</b> ({dayAt(first)}부터)
        </p>
      </div>

      <div className="relative mt-6" onPointerLeave={() => setHover(null)}>
        <div
          role="img"
          aria-label={`30일 동안 ${grand}건 게시. ${series.map((s) => `${s.name} ${s.total}건`).join(', ')}`}
          className="flex items-end gap-[3px]"
          style={{ height }}
        >
          {perDay.map((list, i) => (
            <div
              key={i}
              onPointerEnter={() => setHover(i)}
              className="flex h-full flex-1 flex-col-reverse gap-[3px] transition-opacity duration-150"
              style={{ opacity: hover === null || hover === i ? 1 : 0.35 }}
            >
              {list.map((s, j) => (
                <span
                  key={`${s.id}-${j}`}
                  className="block w-full rounded-[3px]"
                  style={{
                    height: BLOCK,
                    background: SERIES_COLOR[s.id],
                    opacity: seen ? 1 : 0,
                    transform: seen ? 'none' : 'translateY(-24px)',
                    transition: 'opacity 0.35s ease-out, transform 0.45s cubic-bezier(0.3, 1.4, 0.5, 1)',
                    transitionDelay: `${i * 28 + j * 70}ms`,
                  }}
                />
              ))}
              {list.length === 0 && <span className="block h-[3px] w-full rounded-full bg-line" />}
            </div>
          ))}
        </div>
        <div className="mt-2 flex justify-between text-[11px] text-faint">
          <span>{dayAt(0)}</span>
          <span>{dayAt(Math.floor((days - 1) / 2))}</span>
          <span>{dayAt(days - 1)}</span>
        </div>
        {hover !== null && (
          <div
            className="pointer-events-none absolute bottom-full z-10 mb-2 min-w-[10rem] rounded-lg border border-line bg-bg px-3 py-2.5 text-xs shadow-sm"
            style={hover > days / 2 ? { right: `${((days - 1 - hover) / days) * 100}%` } : { left: `${(hover / days) * 100}%` }}
          >
            <p className="font-semibold">
              {dayAt(hover)} · {perDay[hover].length}건
            </p>
            <ul className="mt-1.5 space-y-1">
              {series.map((s) => (
                <li key={s.id} className={`flex items-center gap-1.5 ${s.daily[hover] ? '' : 'text-faint line-through'}`}>
                  <span className="h-2 w-2 rounded-[2px]" style={{ background: SERIES_COLOR[s.id] }} />
                  {s.name}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <ul className="mt-6 grid gap-x-6 gap-y-2.5 text-sm sm:grid-cols-2">
        {series.map((s) => (
          <li key={s.id} className="flex items-center gap-2">
            <span className="h-3 w-3 shrink-0 rounded-[3px]" style={{ background: SERIES_COLOR[s.id] }} aria-hidden />
            <Brand name={CHANNEL[s.id] ?? ''} className="h-3.5 w-3.5 text-muted" />
            <span className="min-w-0 flex-1 truncate">{s.name}</span>
            <span className="tabular-nums text-muted">
              {s.streak >= 3 && <span className="mr-2 text-xs text-faint">{s.streak}일 연속</span>}
              <b className="font-semibold text-ink">{s.total}</b>건
            </span>
          </li>
        ))}
      </ul>

      <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-x-5 gap-y-1 text-xs text-muted">
        <span>칸 하나가 게시물 하나입니다. 하루발견과 조랭이는 예약한 날짜로 셉니다.</span>
        <button type="button" onClick={() => setTable((v) => !v)} className="link" aria-expanded={table}>
          {table ? '표 닫기' : '표로 보기'}
        </button>
      </figcaption>
      {table && (
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-xs tabular-nums">
            <thead className="text-muted">
              <tr>
                <th className="py-1.5 pr-3 font-medium">날짜</th>
                {series.map((s) => (
                  <th key={s.id} className="py-1.5 pr-3 font-medium">
                    {s.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: days }, (_, i) => (
                <tr key={i} className="border-t border-line">
                  <td className="py-1 pr-3 text-muted">{dayAt(i)}</td>
                  {series.map((s) => (
                    <td key={s.id} className="py-1 pr-3">
                      {s.daily[i]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </figure>
  );
}

// 예약 실행 결과. 막대 길이는 실행 횟수입니다.
export function RunBars() {
  const [ref, seen] = useInView<HTMLElement>();
  // 기간 안에 실행이 없는 것(막 시작한 자동화)은 빈 막대가 되므로 뺍니다.
  const rows = stats.runs.filter((r) => r.total > 0).sort((a, b) => b.total - a.total);
  const max = rows[0].total;
  const total = sum(rows.map((r) => r.total));
  const success = sum(rows.map((r) => r.success));
  const rate = (success / total) * 100;
  return (
    <figure ref={ref}>
      <Head title="자동 실행 결과" note={period} />
      <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <p className="text-4xl font-semibold tracking-[-0.03em]">
          <CountUp value={rate} decimals={1} />
          <span className="ml-0.5 text-lg font-medium">%</span>
        </p>
        <p className="text-sm text-muted">
          {num(total)}번 중 {num(success)}번 성공
        </p>
      </div>
      <ul className="mt-6 space-y-3">
        {rows.map((r, i) => (
          <li key={r.id} className="tip-host relative grid grid-cols-[7.5rem_1fr_4rem] items-center gap-3 text-sm">
            <span className="truncate text-muted">{nameOf(r.id)}</span>
            <span className="flex h-3 gap-[2px]">
              <span
                className="rounded-r-[4px] bg-data transition-[width] duration-700 ease-out"
                style={{ width: seen ? `${(r.success / max) * 100}%` : '0%', transitionDelay: `${i * 60}ms` }}
              />
              {r.total > r.success && (
                <span
                  className="rounded-r-[4px] bg-fail transition-[width] duration-700 ease-out"
                  style={{
                    width: seen ? `max(3px, ${((r.total - r.success) / max) * 100}%)` : '0%',
                    transitionDelay: `${i * 60 + 300}ms`,
                  }}
                />
              )}
            </span>
            <span className="text-right tabular-nums">
              {r.success}/{r.total}
            </span>
            <span className="tip">
              <b>성공 {r.success}</b> 실패·취소 {r.total - r.success}
            </span>
          </li>
        ))}
      </ul>
      <figcaption className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted">
        <Key tone="bg-data" label="성공" />
        <Key tone="bg-fail" label="실패·취소" />
        <span>직접 실행한 것과, 이미 끝나서 건너뛴 것도 셉니다.</span>
      </figcaption>
    </figure>
  );
}

// 하루 일정표. 지금 시각(한국시간) 다음에 돌아갈 자동화를 표시합니다.
const times = [...new Set(schedule.map((s) => s.time))];

export function DaySchedule() {
  const [next, setNext] = useState<string | null>(null);
  useEffect(() => {
    const kst = new Date(Date.now() + 9 * 3600e3).toISOString().slice(11, 16);
    setNext(times.find((t) => t > kst) ?? times[0]);
  }, []);
  return (
    <div>
      <div className="flex items-baseline justify-between border-b border-ink pb-3">
        <h3 className="text-sm font-semibold">하루 일정</h3>
        <p className="text-xs text-muted">예약 시각 · 한국시간</p>
      </div>
      <ol>
        {times.map((time) => (
          <li
            key={time}
            className={`relative grid grid-cols-[4rem_1fr] border-b border-line py-2.5 transition-colors ${
              next === time ? 'bg-sunk' : ''
            }`}
          >
            <time className={`pl-2 pt-1 text-sm tabular-nums ${next === time ? 'font-semibold text-ink' : 'text-muted'}`}>
              {time}
            </time>
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {schedule
                .filter((s) => s.time === time)
                .map((s) => (
                  <li key={s.id} className="flex items-center gap-2 text-sm">
                    <AppIcon id={s.id} name={s.name} icon={s.icon} brand={s.brand} size="h-7 w-7" />
                    {s.name}
                  </li>
                ))}
              {next === time && (
                <li className="ml-auto mr-2 inline-flex items-center gap-1.5 text-xs text-muted">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ok opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-ok" />
                  </span>
                  다음 실행
                </li>
              )}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}

// 전체를 나눈 막대. 앱이 지금 어느 단계인지 보여 줍니다.
export function StageBar({ parts }: { parts: { label: string; value: number; tone: string; text: string }[] }) {
  const [ref, seen] = useInView<HTMLElement>();
  const shown = parts.filter((p) => p.value > 0);
  return (
    <figure ref={ref}>
      <div role="img" aria-label={shown.map((p) => `${p.label} ${p.value}개`).join(', ')} className="flex h-7 gap-[2px]">
        {shown.map((p, i) => (
          <span
            key={p.label}
            className={`flex min-w-0 items-center rounded-[4px] px-2 text-xs font-semibold transition-[flex-grow,opacity] duration-700 ease-out ${p.tone} ${p.text}`}
            style={{ flex: `${seen ? p.value : 0.001} 1 0`, opacity: seen ? 1 : 0, transitionDelay: `${i * 120}ms` }}
            title={`${p.label} ${p.value}개`}
          >
            {p.value}
          </span>
        ))}
      </div>
      <figcaption className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
        {shown.map((p) => (
          <Key key={p.label} tone={p.tone} label={`${p.label} ${p.value}`} />
        ))}
      </figcaption>
    </figure>
  );
}
