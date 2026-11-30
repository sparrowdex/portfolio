import React, { useId } from 'react';

/**
 * Engraved line art behind a project's deep dive: each project gets its
 * own motifs, drawn like an old engraving (cross-hatched fills and double contour lines), scattered
 * small and tiled faintly behind the whole deep dive in its own colour.
 */


// little drawings on a 100×100 grid, one set per project id
const ART: Record<number, string[]> = {
  // Photobooth: a camera and a strip of film
  1: [
    'M10 32 h22 l6 -10 h24 l6 10 h22 v52 h-80 z M50 40 a20 20 0 1 0 0.1 0 z M50 50 a10 10 0 1 0 0.1 0 z M76 38 h8 v6 h-8 z',
    'M30 4 h40 v92 h-40 z M34 10 h6 v6 h-6 z M34 30 h6 v6 h-6 z M34 50 h6 v6 h-6 z M34 70 h6 v6 h-6 z M60 10 h6 v6 h-6 z M60 30 h6 v6 h-6 z M60 50 h6 v6 h-6 z M60 70 h6 v6 h-6 z M44 12 h12 v16 h-12 z M44 40 h12 v16 h-12 z M44 68 h12 v16 h-12 z',
  ],
  // Inner Voice: a speech bubble and sound waves
  2: [
    'M12 20 h76 a8 8 0 0 1 8 8 v36 a8 8 0 0 1 -8 8 h-40 l-18 16 v-16 h-18 a8 8 0 0 1 -8 -8 v-36 a8 8 0 0 1 8 -8 z',
    'M6 50 q11 -30 22 0 t22 0 t22 0 t22 0 M6 50 q11 -18 22 0 t22 0 t22 0 t22 0 M6 50 q11 -8 22 0 t22 0 t22 0 t22 0',
  ],
  // The Diecast Store: a little car and a chequered flag
  3: [
    'M6 64 l8 -18 l20 -8 h26 l18 14 l16 4 v12 h-12 a9 9 0 0 0 -18 0 h-34 a9 9 0 0 0 -18 0 z M24 64 a6 6 0 1 0 0.1 0 z M72 64 a6 6 0 1 0 0.1 0 z M36 40 l-8 12 h22 v-12 z M54 40 v12 h18 l-12 -12 z',
    'M20 6 v90 M20 8 h60 v40 h-60 z M20 8 h15 v10 h-15 z M50 8 h15 v10 h-15 z M35 18 h15 v10 h-15 z M65 18 h15 v10 h-15 z M20 28 h15 v10 h-15 z M50 28 h15 v10 h-15 z M35 38 h15 v10 h-15 z M65 38 h15 v10 h-15 z',
  ],
  // Weld Seam Planner: an L-bracket with a gusset, and sparks off the arc
  4: [
    'M10 70 l40 20 l40 -20 l-40 -20 z M50 50 v-44 l40 -20 v44 M50 6 l-6 -3 M50 50 l40 -20 M30 60 l20 -40 v30',
    'M50 50 l-30 -30 M50 50 l-36 -6 M50 50 l-6 -36 M50 50 l26 -24 M50 50 l34 2 M50 50 l4 -38 M44 56 a8 8 0 1 0 12 0',
  ],
  // Flowers for Beloved: a lotus on a lily pad
  5: [
    'M50 78 c-14 -10 -16 -34 0 -54 c16 20 14 44 0 54 z M50 78 c-22 -2 -36 -20 -38 -40 c18 4 32 20 38 40 z M50 78 c22 -2 36 -20 38 -40 c-18 4 -32 20 -38 40 z M50 78 c-24 4 -40 -4 -46 -18 c16 -2 34 6 46 18 z M50 78 c24 4 40 -4 46 -18 c-16 -2 -34 6 -46 18 z',
    'M4 70 a46 18 0 1 0 92 0 a46 18 0 1 0 -92 0 z M50 70 l40 -6',
  ],
  // SpiceVault: a chilli and a sprig of leaves
  6: [
    'M30 20 c6 -10 14 -10 18 -4 c30 6 44 40 30 70 c-10 -24 -26 -40 -46 -50 c-6 -4 -6 -10 -2 -16 z M42 14 c-2 -8 4 -12 10 -10',
    'M50 96 v-80 M50 76 c-18 -2 -26 -14 -26 -26 c14 2 24 12 26 26 z M50 56 c18 -2 26 -14 26 -26 c-14 2 -24 12 -26 26 z M50 36 c-14 -2 -20 -12 -20 -22 c12 2 18 10 20 22 z',
  ],
  // Timeless: a snow globe and a snowflake
  7: [
    'M50 8 a34 34 0 1 0 0.1 0 z M24 72 h52 l6 16 h-64 z M50 30 l-12 24 h24 z M50 22 l-8 14 h16 z M58 62 h8 v-8 l-4 -4 l-4 4 z',
    'M50 6 v88 M12 28 l76 44 M12 72 l76 -44 M50 18 l-8 -8 M50 18 l8 -8 M50 82 l-8 8 M50 82 l8 8 M22 34 l-12 0 M78 66 l12 0 M22 66 l-10 6 M78 34 l10 -6',
  ],
  // The Diecast Store CRM: a sales funnel and deal cards
  8: [
    'M6 10 h88 l-30 36 v34 l-28 14 v-48 z M14 20 h72 M24 32 h52',
    'M8 14 h24 v20 h-24 z M38 14 h24 v20 h-24 z M68 14 h24 v20 h-24 z M8 40 h24 v20 h-24 z M68 40 h24 v20 h-24 z M68 66 h24 v20 h-24 z M14 22 h12 M44 22 h12 M74 22 h12 M74 74 h12',
  ],
};

export function ShowcaseEngraving({ id, accent }: { id: number; accent: string }) {
  const uid = useId().replace(/:/g, '');
  const art = ART[id] ?? ART[1];
  // one 320×320 tile: the project's two drawings, small and scattered at different angles
  const placed = [
    { d: art[0], x: 30, y: 24, s: 0.5, r: -10, h: 1 },
    { d: art[1], x: 190, y: 60, s: 0.46, r: 8, h: 2 },
    { d: art[1], x: 46, y: 196, s: 0.44, r: -6, h: 2 },
    { d: art[0], x: 206, y: 224, s: 0.5, r: 12, h: 1 },
  ];
  return (
    <div className="pointer-events-none sticky top-0 h-0 z-0" aria-hidden>
      <svg className="absolute inset-x-0 top-0 w-full h-[calc(100dvh-6rem)] opacity-[0.24]">
        <defs>
          {/* engraving: two layers of fine diagonal hatching */}
          <pattern id={`h1${uid}`} width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="4" stroke={accent} strokeWidth="0.7" />
          </pattern>
          <pattern id={`h2${uid}`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
            <line x1="0" y1="0" x2="0" y2="6" stroke={accent} strokeWidth="0.5" />
          </pattern>
          <pattern id={`tile${uid}`} width="320" height="320" patternUnits="userSpaceOnUse">
            {/* the project's drawings */}
            {placed.map((m, i) => (
              <g key={i} transform={`translate(${m.x} ${m.y}) rotate(${m.r} 50 50) scale(${m.s})`}>
                <path d={m.d} fill={`url(#h${m.h}${uid})`} fillRule="evenodd" />
                <path d={m.d} fill="none" stroke={accent} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" />
                <path d={m.d} fill="none" stroke={accent} strokeWidth="1" transform="translate(50 50) scale(0.93) translate(-50 -50)" />
              </g>
            ))}
            {/* stipple dots */}
            {[
              [150, 40],
              [300, 60],
              [20, 300],
              [170, 290],
              [270, 120],
              [40, 30],
            ].map(([cx, cy]) => (
              <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.1" fill={accent} />
            ))}
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#tile${uid})`} />
      </svg>
    </div>
  );
}
