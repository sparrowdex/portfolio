import React from 'react';
import type { ProjectScreen } from '../../types/project';

/**
 * Real screenshots of a project, shown plainly at the top of its showcase: desktop shots in a
 * little browser frame, phone shots in a phone frame. On phones the row scrolls sideways.
 */
export function ProjectScreens({ screens, accent }: { screens: ProjectScreen[]; accent: string }) {
  if (!screens.length) return null;
  return (
    <section aria-label="Screenshots" className="pt-2 pb-10">
      <p className="font-pixel text-lg tracking-widest mb-3" style={{ color: accent }}>
        GALLERY ✦
      </p>
      <div className="flex items-center gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory pb-3 -mx-5 px-5 sm:mx-0 sm:px-0 [scrollbar-width:thin]">
        {screens.map((s) =>
          s.device === 'phone' ? (
            <figure key={s.src} className="snap-center shrink-0 w-[150px] sm:w-[190px] m-0">
              <div className="rounded-[26px] p-[7px] bg-[#1c1c1f] border border-white/15 shadow-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.src} alt={s.alt} loading="lazy" className="block w-full aspect-[390/844] object-cover object-top rounded-[20px]" />
              </div>
              {s.caption && <figcaption className="mt-2 text-xs font-mono text-zinc-400 text-center">{s.caption}</figcaption>}
            </figure>
          ) : (
            <figure key={s.src} className="snap-center shrink-0 w-[85%] sm:w-[560px] lg:w-[640px] m-0">
              <div className="rounded-xl overflow-hidden border border-white/15 bg-[#1c1c1f] shadow-2xl">
                <div className="flex items-center gap-1.5 px-3 h-6 bg-[#2a2a2e]" aria-hidden>
                  <span className="w-2 h-2 rounded-full bg-[#ff5f57]" />
                  <span className="w-2 h-2 rounded-full bg-[#febc2e]" />
                  <span className="w-2 h-2 rounded-full bg-[#28c840]" />
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.src} alt={s.alt} loading="lazy" className="block w-full h-auto" />
              </div>
              {s.caption && <figcaption className="mt-2 text-xs font-mono text-zinc-400">{s.caption}</figcaption>}
            </figure>
          ),
        )}
      </div>
    </section>
  );
}
