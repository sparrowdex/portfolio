'use client';

import React, { useState } from 'react';
import type { ProjectScreen } from '../../types/project';

/**
 * Real screenshots of a project, shown plainly at the top of its showcase: desktop shots in a
 * little browser frame, phone shots in a phone frame. Phones swipe through one row; laptops get a carousel with arrows.
 */
function Phone({ s, className = '' }: { s: ProjectScreen; className?: string }) {
  return (
    <figure className={`m-0 ${className}`}>
      <div className="rounded-[26px] p-[7px] bg-[#1c1c1f] border border-white/15 shadow-2xl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={s.src} alt={s.alt} loading="lazy" className="block w-full aspect-[390/844] object-cover object-top rounded-[20px]" />
      </div>
      {s.caption && <figcaption className="mt-2 text-xs font-mono text-zinc-400 text-center">{s.caption}</figcaption>}
    </figure>
  );
}

function Browser({ s, className = '', imgClassName = 'block w-full h-auto' }: { s: ProjectScreen; className?: string; imgClassName?: string }) {
  return (
    <figure className={`m-0 ${className}`}>
      <div className="rounded-xl overflow-hidden border border-white/15 bg-[#0b0b0d] shadow-2xl">
        <div className="flex items-center gap-1.5 px-3 h-6 bg-[#2a2a2e]" aria-hidden>
          <span className="w-2 h-2 rounded-full bg-[#ff5f57]" />
          <span className="w-2 h-2 rounded-full bg-[#febc2e]" />
          <span className="w-2 h-2 rounded-full bg-[#28c840]" />
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={s.src}
          alt={s.alt}
          loading="lazy"
          className={imgClassName}
        />
      </div>
      {s.caption && <figcaption className="mt-2 text-xs font-mono text-zinc-400">{s.caption}</figcaption>}
    </figure>
  );
}

export function ProjectScreens({ screens, accent }: { screens: ProjectScreen[]; accent: string }) {
  const [at, setAt] = useState(0);
  if (!screens.length) return null;
  const n = screens.length;
  const go = (d: number) => setAt((i) => (i + d + n) % n);
  const cur = screens[at];
  const arrow =
    'grid place-items-center w-11 h-11 rounded-full border border-white/20 bg-white/5 text-white text-lg hover:bg-white/15 transition-colors shrink-0';
  return (
    <section aria-label="Screenshots" className="pt-2 pb-10">
      <p className="font-pixel text-lg tracking-widest mb-3" style={{ color: accent }}>
        GALLERY ✦
      </p>

      {/* phones and small tablets: one row you swipe through */}
      <div className="md:hidden flex items-center gap-4 overflow-x-auto snap-x snap-mandatory pb-2 -mx-5 px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {screens.map((s) =>
          s.device === 'phone' ? (
            <Phone key={s.src} s={s} className="snap-center shrink-0 w-[150px]" />
          ) : (
            <Browser key={s.src} s={s} className="snap-center shrink-0 w-[85%]" />
          ),
        )}
      </div>

      {/* laptops: a carousel, one screen at a time, with arrows */}
      <div
        className="hidden md:block"
        role="region"
        aria-roledescription="carousel"
        aria-label="Project screenshots"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') go(1);
          if (e.key === 'ArrowLeft') go(-1);
        }}
      >
        <div className="flex items-center gap-5">
          {n > 1 && (
            <button type="button" className={arrow} onClick={() => go(-1)} aria-label="Previous screenshot">
              ‹
            </button>
          )}
          <div className="flex-1 min-w-0 flex justify-center items-center h-[clamp(320px,56vh,560px)]">
            {cur.device === 'phone' ? (
              <Phone key={cur.src} s={{ ...cur, caption: undefined }} className="h-full aspect-[390/844] [&_img]:h-full animate-pop-in" />
            ) : (
              <Browser
                key={cur.src}
                s={{ ...cur, caption: undefined }}
                className="max-w-full animate-pop-in"
                imgClassName="block w-auto max-w-[880px] max-h-[calc(clamp(320px,56vh,560px)-24px)] h-auto"
              />
            )}
          </div>
          {n > 1 && (
            <button type="button" className={arrow} onClick={() => go(1)} aria-label="Next screenshot">
              ›
            </button>
          )}
        </div>
        <div className="mt-4 flex items-center justify-between gap-4 px-16">
          <p className="text-sm font-mono text-zinc-300 min-h-[1.25rem]" aria-live="polite">
            {cur.caption ?? cur.alt}
          </p>
          <div className="flex items-center gap-2 shrink-0">
            {screens.map((s, i) => (
              <button
                key={s.src}
                type="button"
                onClick={() => setAt(i)}
                aria-label={`Show screenshot ${i + 1} of ${n}`}
                aria-current={i === at}
                className="w-2.5 h-2.5 rounded-full transition-colors"
                style={{ background: i === at ? accent : 'rgba(255,255,255,0.25)' }}
              />
            ))}
            <span className="ml-2 text-xs font-mono text-zinc-500">
              {at + 1} / {n}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
