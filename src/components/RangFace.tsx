'use client';
/* eslint-disable @next/next/no-img-element */

import { useState } from 'react';
import { faces } from '@/data/rang';

// 두상의 여섯 상태. 이름을 누르면 그 상태의 얼굴과 뜻을 보여 줍니다.
export default function RangFace() {
  const [on, setOn] = useState(0);
  return (
    <figure>
      <div className="rang-face relative mx-auto aspect-square w-full max-w-[34rem]">
        {faces.map((f, i) => (
          <img
            key={f.id}
            src={`/rang/face-${f.id}.webp`}
            alt={i === on ? `${f.label} 상태의 랭: 흑백 크롬 두상` : ''}
            aria-hidden={i !== on}
            width={630}
            height={630}
            loading="lazy"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${i === on ? 'opacity-100' : 'opacity-0'}`}
          />
        ))}
      </div>
      <figcaption>
        <div className="grid grid-cols-3 border-l border-t border-line sm:grid-cols-6" role="group" aria-label="랭의 상태">
          {faces.map((f, i) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={i === on}
              onClick={() => setOn(i)}
              className={`min-h-[44px] whitespace-nowrap border-b border-r border-line px-1 text-sm transition-colors ${
                i === on ? 'bg-ink font-semibold text-bg' : 'text-muted hover:text-ink'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <p className="mt-4 min-h-[4.5rem] text-sm leading-relaxed text-muted" aria-live="polite">
          <span className="mono mr-2 text-[11px] text-ink">{faces[on].code}</span>
          {faces[on].body}
        </p>
      </figcaption>
    </figure>
  );
}
