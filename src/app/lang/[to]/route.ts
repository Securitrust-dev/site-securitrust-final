import { NextRequest, NextResponse } from 'next/server';
import { counterpart } from '@/site-chrome/i18n.mjs';

// Sélecteur de langue : /lang/en ou /lang/fr renvoie vers la page équivalente de
// la page d'origine (lue dans le Referer, même origine uniquement), sinon vers
// l'accueil de la langue demandée. Aucun JavaScript côté client.
export function GET(req: NextRequest, { params }: { params: Promise<{ to: string }> }) {
  return params.then(({ to }) => {
    const lang = to === 'en' ? 'en' : 'fr';
    let from = '/';
    const ref = req.headers.get('referer');
    if (ref) {
      try {
        const u = new URL(ref);
        if (u.host === req.nextUrl.host) from = u.pathname;
      } catch {
        /* Referer invalide : accueil */
      }
    }
    const res = NextResponse.redirect(new URL(counterpart(from, lang), req.nextUrl.origin), 302);
    res.headers.set('Cache-Control', 'no-store');
    return res;
  });
}
