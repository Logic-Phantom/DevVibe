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

const CHANNEL: Record<string, string> = {
  strangerecords: 'youtube',
  factbok: 'instagram',
  techlog: 'gatsby',
  issueflow: 'threads',
};

function Head({ title, note }: { title: string; note: string }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
      <h3 className="text-base font-semibold">{title}</h3>
      <p className="text-sm text-muted">{note}</p>
    </div>
  );
}

function Key({ tone, label }: { tone: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={`h-3 w-3 rounded-[3px] ${tone}`} aria-hidden /> {label}
    </span>
  );
}

// 채널 × 날짜. 칠한 칸이 글·영상이 올라간 날입니다.
export function PostGrid() {
  return (
    <figure>
      <Head title="날짜별 자동 게시" note={period} />
      <div className="mt-6 space-y-4">
        {stats.posts.map((p) => {
          const total = sum(p.counts);
          const name = nameOf(p.id);
          return (
            <div key={p.id} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 sm:grid-cols-[8rem_1fr_3rem]">
              <p className="flex items-center gap-2 text-sm">
                <Brand name={CHANNEL[p.id] ?? ''} className="h-4 w-4 text-muted" />
                {name}
              </p>
              <div
                role="img"
                aria-label={`${name}: ${total}건 게시`}
                className="order-last col-span-2 flex gap-[2px] sm:order-none sm:col-span-1"
              >
                {p.counts.map((c, i) => (
                  <span key={i} className="tip-host relative h-6 flex-1">
                    <span className={`block h-full rounded-[3px] ${c ? 'bg-data' : 'bg-sunk'}`} />
                    <span className={`tip ${i < 5 ? 'tip-start' : i > days - 6 ? 'tip-end' : ''}`}>
                      <b>{c}건</b> {dayAt(i)}
                    </span>
                  </span>
                ))}
              </div>
              <p className="text-right text-sm font-semibold tabular-nums">{total}건</p>
            </div>
          );
        })}
      </div>
      <figcaption className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted">
        <Key tone="bg-data" label="게시한 날" />
        <Key tone="bg-sunk" label="게시하지 않은 날" />
        <span>IssueFlow는 12월 1일에 시작했고, 하루 1건으로 셉니다.</span>
      </figcaption>
    </figure>
  );
}

// 예약 실행 결과. 막대 길이는 실행 횟수입니다.
export function RunBars() {
  const rows = [...stats.runs].sort((a, b) => b.total - a.total);
  const max = rows[0].total;
  const total = sum(rows.map((r) => r.total));
  const success = sum(rows.map((r) => r.success));
  return (
    <figure>
      <Head title="GitHub Actions 실행" note={`${total.toLocaleString('ko-KR')}번 중 ${success.toLocaleString('ko-KR')}번 성공`} />
      <ul className="mt-6 space-y-3">
        {rows.map((r) => (
          <li key={r.id} className="tip-host relative grid grid-cols-[7.5rem_1fr_4rem] items-center gap-3 text-sm">
            <span className="truncate text-muted">{nameOf(r.id)}</span>
            <span className="flex h-3 gap-[2px]">
              <span className="rounded-r-[4px] bg-data" style={{ width: `${(r.success / max) * 100}%` }} />
              {r.total > r.success && (
                <span
                  className="min-w-[3px] rounded-r-[4px] bg-fail"
                  style={{ width: `${((r.total - r.success) / max) * 100}%` }}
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
        <span>{period}. 직접 돌린 실행과, 이미 끝나서 건너뛴 실행도 포함합니다.</span>
      </figcaption>
    </figure>
  );
}

// 하루 일정표
export function DaySchedule() {
  const times = [...new Set(schedule.map((s) => s.time))];
  return (
    <div>
      <div className="flex items-baseline justify-between border-b border-ink pb-3">
        <h2 className="text-sm font-semibold">하루 일정</h2>
        <p className="text-xs text-muted">예약 시각 · 한국시간</p>
      </div>
      <ol>
        {times.map((time) => (
          <li key={time} className="grid grid-cols-[4rem_1fr] border-b border-line py-2.5">
            <time className="pt-1 text-sm tabular-nums text-muted">{time}</time>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {schedule
                .filter((s) => s.time === time)
                .map((s) => (
                  <li key={s.id} className="flex items-center gap-2 text-sm">
                    <AppIcon id={s.id} name={s.name} icon={s.icon} brand={s.brand} size="h-7 w-7" />
                    {s.name}
                  </li>
                ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}

// 전체를 나눈 막대. 앱이 지금 어느 단계인지 보여 줍니다.
export function StageBar({ parts }: { parts: { label: string; value: number; tone: string; text: string }[] }) {
  const shown = parts.filter((p) => p.value > 0);
  return (
    <figure>
      <div role="img" aria-label={shown.map((p) => `${p.label} ${p.value}개`).join(', ')} className="flex h-7 gap-[2px]">
        {shown.map((p) => (
          <span
            key={p.label}
            className={`flex min-w-0 items-center rounded-[4px] px-2 text-xs font-semibold ${p.tone} ${p.text}`}
            style={{ flex: `${p.value} 1 0` }}
            title={`${p.label} ${p.value}개`}
          >
            {p.value}
          </span>
        ))}
      </div>
      <figcaption className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
        {shown.map((p) => (
          <Key key={p.label} tone={p.tone} label={p.label} />
        ))}
      </figcaption>
    </figure>
  );
}
