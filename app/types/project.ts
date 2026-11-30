export interface ProjectLink {
  kind: 'live' | 'code' | 'download' | 'api';
  label: string;
  href: string;
}

/** A real screenshot of the live project, shown at the top of its showcase. */
export interface ProjectScreen {
  src: string;
  alt: string;
  device: 'desktop' | 'phone';
  caption?: string;
}

export interface Project {
  id: number;
  title: string;
  subtitle: string;
  desc: string;
  longDesc: string;
  colors: string[];
  colorLabels: string[];
  tech: string[];
  features: string[];
  featuredHighlight?: string;
  /** One plain line on what was built, shown under the CD case so the rack reads without clicking. */
  pitch?: string;
  specialBadge?: string;
  imageFallback: string;
  logo?: string;
  /** Backing colour for logo tiles (e.g. white-on-transparent logos). Defaults to white. */
  logoBg?: string;
  /** Live site / repo / download links shown in the liner notes. */
  links?: ProjectLink[];
  /** What I did on it, in a few words (shown in the showcase's at-a-glance card). */
  role?: string;
  /** The outcome a recruiter should know: users, awards, status. */
  result?: string;
  /** Screenshots of the live project (desktop and phone). */
  screens?: ProjectScreen[];
}
