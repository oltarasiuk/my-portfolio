import type { ImageKey } from '@/lib/images';

export type Lang = 'en' | 'de';
export type Pair = [string, string];
export type WorkProduct = 'bubbles' | 'autoplovykla' | 'taskey';
export type CardKey = 'cashback' | WorkProduct | 'tagall' | 'mytime';

/** One titled section of a project page. Strings in `p` may contain <b>. */
export interface Block {
  h: string;
  p?: string[];
  nums?: Pair[];
  topics?: Pair[];
  pairs?: Pair[];
  tags?: string[];
  note?: string;
  fig?: { img: ImageKey; alt: string; cap: string };
}

interface Picture {
  img: ImageKey;
  h: string;
  alt: string;
}

interface ProjectPage {
  title: string;
  description: string;
  h1: string;
  say: string;
  meta: string;
  blocks: Block[];
}

/** Every language file has this shape, so a missing translation fails the type check. */
export interface Copy {
  lang: Lang;
  ui: Record<'skip' | 'mainNav' | 'projects' | 'cv' | 'otherLang' | 'allProjects' | 'next', string>;
  footer: { write: string; cv: string; hobbies: string; translation?: string };
  home: {
    title: string;
    description: string;
    h1: string;
    h1Accent: string;
    say: string;
    email: string;
    downloadCv: string;
    facts: Pair[];
    workTitle: string;
    ownTitle: string;
    cards: Record<CardKey, { h: string; p: string; alt: string; note?: string }>;
    experienceTitle: string;
    jobs: { h: string; long: string; when: string; p: string[] }[];
    skillsTitle: string;
    educationTitle: string;
    education: { h: string; p: string; when: string }[];
  };
  cashback: ProjectPage & { button: string; alt: string; steps: Pair[] };
  cgs: ProjectPage & { jumpLabel: string; products: Record<WorkProduct, { h: string; p: string[] }> };
  tagall: ProjectPage & { demo: string; code: string; alt: string; caption: string };
  mytime: ProjectPage & {
    alt: string;
    caption: string;
    features: (Picture & { p: string[] })[];
    restTitle: string;
    tiles: (Picture & { p: string })[];
  };
}
