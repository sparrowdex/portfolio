import React from 'react';
import type { Project, ProjectLink } from '../../types/project';

const LINK_TEXT: Record<ProjectLink['kind'], string> = { live: 'Open live site', code: 'View code', download: 'Get the app', api: 'Backend API' };

/**
 * The same short summary at the top of every showcase, so each project reads the same way
 * for a recruiter before its own deep dive: what it is, my role, the result, what it does
 * and what it's built with.
 */
export function ProjectGlance({ project, accent }: { project: Project; accent: string }) {
  const links = project.links ?? [];
  return (
    <section aria-label="At a glance" className="pt-2 pb-8 border-b border-white/10 mb-8">
      <p className="font-pixel text-lg tracking-widest mb-3" style={{ color: accent }}>
        AT A GLANCE ✦
      </p>
      {project.pitch && <p className="text-xl sm:text-2xl font-sans font-semibold text-white leading-snug max-w-3xl">{project.pitch}</p>}
      <p className="mt-2 text-sm sm:text-base text-zinc-400 font-sans leading-relaxed max-w-3xl">{project.desc}</p>

      <dl className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        {project.role && (
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <dt className="text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-500">Role</dt>
            <dd className="mt-1 text-white font-sans">{project.role}</dd>
          </div>
        )}
        {project.result && (
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <dt className="text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-500">Result</dt>
            <dd className="mt-1 text-white font-sans">{project.result}</dd>
          </div>
        )}
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <dt className="text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-500">What it does</dt>
          <dd className="mt-2">
            <ul className="flex flex-col gap-1.5 text-sm text-zinc-200 font-sans">
              {project.features.map((f) => (
                <li key={f} className="flex gap-2">
                  <span style={{ color: accent }} aria-hidden>
                    ✦
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </dd>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <dt className="text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-500">Built with</dt>
          <dd className="mt-2 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span key={t} className="text-[11px] px-3 py-1 rounded-full border border-white/15 bg-white/5 text-zinc-200 font-mono">
                {t}
              </span>
            ))}
          </dd>
        </div>
      </dl>

      {links.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-3">
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold tracking-widest uppercase transition-opacity hover:opacity-85 ${
                i === 0 ? 'text-black' : 'text-white border border-white/25'
              }`}
              style={i === 0 ? { backgroundColor: accent } : undefined}
            >
              {LINK_TEXT[l.kind]} ↗
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
