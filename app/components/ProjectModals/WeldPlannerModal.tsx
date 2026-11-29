import { Project } from '../../types/project';
import { ScrollReveal } from '../ScrollReveal';

// the four moves the simulated torch makes on every seam (from the planner's README)
const MOVES = [
  ['Approach', 'moves straight in from a point in the air'],
  ['Arc on', 'starts the weld at the seam start'],
  ['Weld', 'travels along the seam; the bead glows and cools behind it'],
  ['Retract', 'backs straight out, then travels to the next seam'],
];

const NEXT = [
  'Accounts and saved projects, so a plan can be shared with the cell operator',
  'Job history, so every robot run traces back to the plan it used',
  'Arm-aware reach and collision checks for the whole move, not just the seam',
  'Sending jobs straight to the robot (e.g. over ROS 2) instead of a file download',
];

export const WeldPlannerModal = ({ selectedProject }: { selectedProject: Project }) => {
  const accent = selectedProject.colors[0];
  const live = selectedProject.links?.find((l) => l.kind === 'live')?.href;
  return (
    <div className="flex flex-col gap-16 md:gap-28 pb-20 md:pb-32">
      {/* Overview */}
      <ScrollReveal>
        <div className="flex flex-col gap-10 border-t border-white/10 pt-10">
          <div className="flex flex-col md:flex-row gap-12 items-start">
            <div className="flex-1 flex flex-col gap-6">
              <h3 className="text-4xl md:text-6xl tracking-tight font-sans font-bold uppercase" style={{ color: accent }}>
                Overview
              </h3>
              <p className="text-sm md:text-base leading-relaxed text-zinc-300 font-sans">
                Before a robot can weld a part, someone has to find the seams, aim the torch, pick the settings, order the welds so the part does not warp, and hand
                the controller a precise job file. This planner does all five steps in the browser, with nothing to install.
              </p>
              <p className="text-sm md:text-base leading-relaxed text-zinc-300 font-sans">
                I built it as my take-home assignment for <strong>Armatrix</strong>, who build snake-like robot arms that weld inside tanks and ship hulls, and
                kept it tightly to the brief.
              </p>
              {live && (
                <a
                  href={live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-8 py-4 text-black font-bold text-xs tracking-widest w-max hover:opacity-85 transition-opacity"
                  style={{ backgroundColor: accent }}
                >
                  OPEN THE PLANNER
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              )}
            </div>
            <div className="w-full md:w-80 flex flex-col gap-3 bg-black/70 p-8 border border-white/5 rounded-2xl">
              <h4 className="text-xl tracking-tight font-sans font-bold uppercase" style={{ color: accent }}>
                Built with
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.tech.map((t) => (
                  <span key={t} className="text-[10px] px-3 py-1.5 bg-white/5 border border-white/10 text-zinc-300 font-mono font-bold uppercase rounded-full">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* How a seam is welded */}
      <ScrollReveal>
        <div className="flex flex-col gap-8">
          <h3 className="text-3xl md:text-4xl tracking-tight font-sans font-bold uppercase" style={{ color: accent }}>
            Every seam, four moves
          </h3>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {MOVES.map(([name, what], i) => (
              <li key={name} className="flex flex-col gap-2 p-6 bg-black/70 border border-white/5 rounded-2xl">
                <span className="font-mono text-xs" style={{ color: accent }}>
                  0{i + 1}
                </span>
                <strong className="text-white text-lg font-sans">{name}</strong>
                <span className="text-sm text-zinc-400 font-sans">{what}</span>
              </li>
            ))}
          </ol>
          <p className="text-sm md:text-base leading-relaxed text-zinc-400 font-sans max-w-3xl">
            Approach and retract follow the torch&apos;s own direction, so it moves straight in and out instead of sliding across the part. Between seams it
            makes a fast travel move, and the planner adds up arc time, travel and cooling into a cycle time.
          </p>
        </div>
      </ScrollReveal>

      {/* Features + what's next */}
      <ScrollReveal>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="flex flex-col gap-6">
            <h3 className="text-3xl md:text-4xl tracking-tight font-sans font-bold uppercase" style={{ color: accent }}>
              What it does
            </h3>
            <ul className="flex flex-col gap-5 text-sm md:text-base font-sans text-zinc-400">
              <li>
                <strong className="text-white">Loads any STL</strong>, checks whether it is watertight, and comes with built-in benchmark parts to try
                without a file.
              </li>
              <li>
                <strong className="text-white">Finds the seams</strong> automatically, or lets you click two points on the part to add one by hand.
              </li>
              <li>
                <strong className="text-white">Weld settings per seam</strong>: MIG, TIG or laser, joint type, speed, current, voltage, wire feed, gas and torch
                angles, plus an optimised weld order.
              </li>
              <li>
                <strong className="text-white">Exports a weld job file</strong> for the robot controller, with a reach check against the arm&apos;s 3.5 m envelope.
              </li>
            </ul>
          </div>
          <div className="flex flex-col gap-6 p-8 bg-black/70 border border-white/5 rounded-2xl">
            <h4 className="text-2xl tracking-tight font-sans font-bold uppercase" style={{ color: accent }}>
              Next steps
            </h4>
            <p className="text-sm text-zinc-400 font-sans">
              I kept the submission to what the brief asked for, so saving and persistence were left out on purpose. These are the natural next steps:
            </p>
            <ul className="flex flex-col gap-3 text-sm font-sans text-zinc-300">
              {NEXT.map((n) => (
                <li key={n} className="flex gap-3">
                  <span className="font-mono" style={{ color: accent }}>
                    &gt;
                  </span>
                  {n}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
};
