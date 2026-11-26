import { renderHeader, renderFooter } from '@/site-chrome/chrome.mjs';

// Wrappers React du header/footer communs (voir src/site-chrome/chrome.mjs).
// `display: contents` : le wrapper ne crée pas de boîte, le header « sticky »
// colle donc bien en haut de la page et pas seulement de ce div.

export function SiteHeader({ position = 'fixed', lang = 'fr' }: { position?: 'fixed' | 'sticky'; lang?: 'fr' | 'en' }) {
  return <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: renderHeader({ position, lang }) }} />;
}

export function SiteFooter() {
  return <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: renderFooter() }} />;
}
