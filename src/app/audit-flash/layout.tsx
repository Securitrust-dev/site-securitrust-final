import { Metadata } from 'next';
import { FAQSchema, ServiceSchema } from '@/components/StructuredData';
import { AUDIT_FLASH_FAQ } from './faq';
import { metaDescription } from '@/site-chrome/meta-descriptions.mjs';

export const metadata: Metadata = {
  title: 'Diagnostic flash cybersécurité en 3 à 5 jours',
  description: metaDescription('/audit-flash'),
  alternates: {
    canonical: 'https://www.securitrust.fr/audit-flash',
  },
};

export default function AuditFlashLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ServiceSchema
        name="Diagnostic flash cybersécurité (audit flash)"
        description="Diagnostic flash cybersécurité en 3 à 5 jours selon le périmètre : scan de vulnérabilités, revue des configurations critiques, tests ciblés, rapport synthétique et plan d’action prioritaire."
        url="https://www.securitrust.fr/audit-flash"
      />
      <FAQSchema faqs={AUDIT_FLASH_FAQ} />
      {children}
    </>
  );
}
