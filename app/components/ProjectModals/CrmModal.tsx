import { Project } from '../../types/project';
import { ScrollReveal } from '../ScrollReveal';

// Kept to what the tool does: it's a live internal system, so no screens, numbers or client details.
const PARTS = [
  ['Deal pipeline', 'Every bulk or corporate gifting lead moves through a few clear stages, on a board or as a list, and leads can be reassigned between reps in a tap.'],
  ['Professional or Simple wording', 'The whole app can switch between standard sales terms and everyday language, so less technical teammates can start simple and learn the professional version over time. A plain-language "How do I…" guide helps too.'],
  ['Import from Excel', 'Leads can be uploaded straight from Excel or CSV sheets, and everyone works in their own time zone.'],
  ['Follow-ups that schedule themselves', 'Each lead gets a short follow-up cadence. The next date is worked out from what happened last, and overdue ones stand out.'],
  ['AI call notes', 'A rep records a call in the browser and Gemini writes the summary, picks out what matters, and drafts the follow-up email, even when the call mixes Hindi and English.'],
  ['Installable, with reminders', 'It installs like an app on phones and laptops and sends push reminders to every device a rep uses.'],
  ['The right access for each role', 'Admins, managers and reps each see and do only what they need.'],
];

export const CrmModal = ({ selectedProject }: { selectedProject: Project }) => {
  return (
    <div className="flex flex-col gap-16 md:gap-28 pb-20 md:pb-32">
      <ScrollReveal>
        <div className="flex flex-col md:flex-row gap-12 items-start border-t border-white/10 pt-10">
          <div className="flex-1 flex flex-col gap-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/crm/logo-white.webp" alt="The Diecast Store CRM logo" className="w-28 h-28 object-contain" />
            <h3 className="text-4xl md:text-6xl tracking-tight text-white font-sans font-black uppercase">Overview</h3>
            <p className="text-sm md:text-base leading-relaxed text-zinc-300 font-sans">
              The store is the side customers see. This is the side our team uses: a CRM I built for The Diecast Store&apos;s sales work, mostly corporate gifting
              and bulk orders.
            </p>
            <p className="text-sm md:text-base leading-relaxed text-zinc-300 font-sans">
              It is built for everyone on the team, not just the technical people: quick to update on a phone between meetings, with a Simple wording
              setting alongside the Professional one, and AI that writes the call notes for you.
            </p>
            <p className="text-xs font-mono text-zinc-500">It&apos;s a live internal tool, so there&apos;s no public link and its screens stay private.</p>
          </div>
          <div className="w-full md:w-80 flex flex-col gap-3 bg-black/70 p-8 border border-white/10 rounded-2xl">
            <h4 className="text-xl tracking-tight text-white font-sans font-black uppercase">Built with</h4>
            <div className="flex flex-wrap gap-2">
              {selectedProject.tech.map((t) => (
                <span key={t} className="text-[10px] px-3 py-1.5 bg-white/5 border border-white/10 text-zinc-300 font-mono font-bold uppercase rounded-full">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div className="flex flex-col gap-8">
          <h3 className="text-3xl md:text-4xl tracking-tight text-white font-sans font-black uppercase">What it does</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PARTS.map(([name, what]) => (
              <div key={name} className="flex flex-col gap-2 p-6 bg-black/70 border border-white/10 rounded-2xl">
                <strong className="text-white text-lg font-sans">{name}</strong>
                <span className="text-sm text-zinc-400 font-sans leading-relaxed">{what}</span>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
};
