'use client';

import { useState } from 'react';
import { Brand } from './Icons';
import SectionHead from './SectionHead';

// 숙련도 퍼센트 대신, 실제 저장소에서 쓰고 있는 곳을 적습니다.
const groups = [
  {
    area: 'AI · 자동화',
    items: [
      { icon: 'claude', name: 'Claude', where: '개발, 예약 작업, 포트폴리오 갱신' },
      { icon: 'googlegemini', name: 'Gemini', where: '기묘한 기록, IssueFlow, 조랭이, TechLog' },
      { icon: 'githubactions', name: 'GitHub Actions', where: '예약 제작·게시, 백업, 테스트' },
      { icon: 'python', name: 'Python', where: '콘텐츠 제작, 브리핑, 데이터 수집' },
      { icon: 'ffmpeg', name: 'FFmpeg', where: '쇼츠·릴스 영상 제작' },
      { icon: 'cloudflare', name: 'Cloudflare', where: '랭, AI Automation HQ, CHIPLY, 아침 브리핑' },
    ],
  },
  {
    area: '앱 · 웹',
    items: [
      { icon: 'typescript', name: 'TypeScript', where: '토스 미니앱, 모바일 앱, 웹' },
      { icon: 'expo', name: 'React Native · Expo', where: '킵온, 컷픽, 웨어로그, 우리몫' },
      { icon: 'vite', name: '앱인토스 SDK · Vite', where: '내 차 어딨지?, 사이즈 어때?, AI직업팔자' },
      { icon: 'nextdotjs', name: 'Next.js · React', where: '이 사이트, 모바일 청첩장' },
      { icon: 'tauri', name: 'Tauri · Rust', where: 'AutoDesk' },
    ],
  },
  {
    area: '연결한 플랫폼',
    items: [
      { icon: 'youtube', name: 'YouTube', where: '기묘한 기록' },
      { icon: 'instagram', name: 'Instagram', where: '팩폭선배' },
      { icon: 'threads', name: 'Threads', where: 'IssueFlow' },
      { icon: 'facebook', name: 'Facebook', where: '하루발견' },
      { icon: 'tiktok', name: 'TikTok', where: '조랭이' },
      { icon: 'kakaotalk', name: '카카오톡', where: '아침 브리핑, 운영 보고서' },
    ],
  },
  {
    area: '데이터 · 서버',
    items: [
      { icon: 'supabase', name: 'Supabase', where: '점심합의, 컷픽, 웨어로그, 우리몫' },
      { icon: 'sqlite', name: 'SQLite', where: '킵온, 우리몫, 기묘한 기록' },
      { icon: 'springboot', name: 'Java · Spring Boot', where: '실무' },
    ],
  },
];

// 묶음 하나 = 별자리 하나. 별의 자리는 이름으로 정해져 늘 같습니다.
function stars(names: string[]) {
  return names.map((n, i) => {
    const h = [...n].reduce((a, c) => (a * 33 + c.charCodeAt(0)) % 9973, 17);
    const x = 18 + (i * 264) / Math.max(1, names.length - 1);
    const y = 18 + ((h % 61) / 60) * 54;
    return { x, y, big: h % 3 === 0 };
  });
}

function Constellation({ group, gi }: { group: (typeof groups)[number]; gi: number }) {
  const [on, setOn] = useState<number | null>(null);
  const pts = stars(group.items.map((it) => it.name));
  return (
    <div className="hud p-6" data-reveal style={{ '--i': gi % 2 } as React.CSSProperties}>
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="font-semibold">{group.area}</h3>
        <p className="kicker">{group.items.length} STARS</p>
      </div>
      <svg viewBox="0 0 300 90" className="mt-4 h-auto w-full" aria-hidden>
        <polyline
          points={pts.map((p) => `${p.x},${p.y}`).join(' ')}
          fill="none"
          stroke="var(--hud-dim)"
          strokeWidth="0.8"
          strokeDasharray="2 3"
        />
        {pts.map((p, i) => (
          <g key={i} className="transition-opacity" opacity={on === null || on === i ? 1 : 0.45}>
            {on === i && <circle cx={p.x} cy={p.y} r="9" fill="none" stroke="var(--hud)" strokeWidth="0.8" />}
            <circle cx={p.x} cy={p.y} r={on === i ? 3.6 : p.big ? 2.6 : 1.9} fill="var(--ink)" />
          </g>
        ))}
      </svg>
      <dl className="mt-3 border-t border-line">
        {group.items.map((it, i) => (
          <div
            key={it.name}
            onPointerEnter={() => setOn(i)}
            onPointerLeave={() => setOn(null)}
            className="flex flex-col gap-1 border-b border-line py-3.5 last:border-b-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
          >
            <dt className={`flex items-center gap-2.5 font-medium transition-colors ${on === i ? 'text-hud' : ''}`}>
              <Brand name={it.icon} /> {it.name}
            </dt>
            <dd className="text-sm text-muted sm:text-right">{it.where}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="stack" className="section">
      <div className="wrap">
        <SectionHead
          id="stack"
          title="스택"
          planets={['#b8bcc2']}
          meta={`${groups.reduce((n, g) => n + g.items.length, 0)} STARS`}
        >
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
            얼마나 잘하는지 대신, 실제로 어디에 쓰고 있는지 적었습니다. 이름에 손을 올리면 별자리에서 위치를 보여 줍니다.
          </p>
        </SectionHead>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {groups.map((g, i) => (
            <Constellation key={g.area} group={g} gi={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
