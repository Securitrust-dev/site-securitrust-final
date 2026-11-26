import type { Metadata } from 'next';
import { SecuriTrustHomeEn } from '@/components/accueil-v2/securitrust-home-en';
import { EN_INDEXABLE, languageAlternates } from '@/site-chrome/i18n.mjs';
import '../accueil.css';

// Accueil en anglais (/en), traduction de l'accueil français (src/app/page.tsx).
// Non indexé tant que la relecture n'est pas validée : passer EN_INDEXABLE à true
// dans src/site-chrome/i18n.mjs active l'indexation et les hreflang des deux côtés.
export const metadata: Metadata = {
  title: { absolute: 'SecuriTrust — Cybersecurity consultancy in Paris' },
  description:
    'Cybersecurity consultancy in Paris: ISO 27001, NIS2 and DORA compliance, PASSI-qualified penetration testing and outsourced CISO. Talk to a SecuriTrust expert.',
  alternates: { canonical: '/en', languages: languageAlternates('/') },
  openGraph: {
    title: 'SecuriTrust — Cybersecurity consultancy in Paris',
    description: 'Start from your challenge: certification, compliance, penetration testing or steering your security.',
    type: 'website',
    url: '/en',
    locale: 'en_GB',
  },
  twitter: { card: 'summary_large_image' },
  robots: EN_INDEXABLE ? undefined : { index: false, follow: true },
};

export default function Page() {
  return (
    <div lang="en">
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Sora:wght@500;600;700&display=swap"
        precedence="default"
      />
      <SecuriTrustHomeEn />
    </div>
  );
}
