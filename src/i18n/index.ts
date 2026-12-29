import type { Lang } from './types';
import { de } from './de';
import { en } from './en';

export const copy = { en, de };

/** One static page per language: English at the root, German under /de/. */
export const langPaths = () => [
  { params: { lang: undefined }, props: { lang: 'en' as Lang } },
  { params: { lang: 'de' }, props: { lang: 'de' as Lang } },
];
