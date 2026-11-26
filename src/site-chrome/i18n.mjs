// Version anglaise du site : correspondances FR ↔ EN.
// Source unique pour le sélecteur de langue (route /lang/[to]) et les hreflang.
// Ajouter une ligne ici quand une page anglaise est publiée.
export const LANG_PAIRS = [
  ['/', '/en'],
  ['/rssi-externalise', '/en/outsourced-ciso'],
];

// Tant que la relecture anglaise n'est pas validée, les pages /en restent en noindex
// et les hreflang ne sont pas déclarés (Google les ignore s'ils pointent vers du noindex).
export const EN_INDEXABLE = false;

const norm = (p) => (p || '/').split(/[?#]/)[0].replace(/\/+$/, '') || '/';

/** Page équivalente dans l'autre langue ; à défaut, l'accueil de cette langue. */
export function counterpart(path, to) {
  const p = norm(path);
  const pair = LANG_PAIRS.find(([fr, en]) => (to === 'en' ? fr === p : en === p));
  if (pair) return to === 'en' ? pair[1] : pair[0];
  return to === 'en' ? '/en' : '/';
}

/** Alternates Next.js (hreflang) d'une paire, ou undefined tant que l'anglais n'est pas indexable. */
export function languageAlternates(frPath) {
  if (!EN_INDEXABLE) return undefined;
  const pair = LANG_PAIRS.find(([fr]) => fr === frPath);
  if (!pair) return undefined;
  const B = 'https://www.securitrust.fr';
  return { fr: B + pair[0], en: B + pair[1], 'x-default': B + pair[0] };
}
