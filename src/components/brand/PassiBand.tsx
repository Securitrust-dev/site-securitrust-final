import Image from 'next/image';

/**
 * Qualification PASSI (ANSSI) de SecuriTrust, avec le logo du Visa de sécurité.
 * Portées qualifiées : tests d'intrusion et audit de configuration (validé par la direction
 * le 24/11/2026). À n'afficher QUE sur les pages de ces prestations (pas sur l'audit de code,
 * d'architecture, organisationnel ou physique, ni sur la conformité ou le RSSI).
 * Le logo est affiché tel que fourni par l'ANSSI, sur fond blanc, sans déformation.
 */
export const PASSI_SCOPES = 'tests d’intrusion et audit de configuration';

export function VisaLogo({ height = 56 }: { height?: number }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        background: '#fff',
        borderRadius: 10,
        padding: '6px 10px',
        lineHeight: 0,
        flexShrink: 0,
      }}
    >
      <Image
        src="/visa-securite-anssi.png"
        alt="Visa de sécurité ANSSI"
        width={720}
        height={352}
        style={{ height, width: 'auto' }}
      />
    </span>
  );
}

export function PassiBand() {
  return (
    <section aria-label="Qualification PASSI" style={{ padding: '28px 24px' }}>
      <div
        style={{
          maxWidth: 1100,
          margin: '0 auto',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '16px 24px',
          border: '1px solid rgba(255,255,255,0.12)',
          borderRadius: 16,
          padding: '18px 22px',
          background: 'rgba(255,255,255,0.03)',
        }}
      >
        <VisaLogo height={64} />
        <div style={{ flex: '1 1 260px', minWidth: 0 }}>
          <p style={{ margin: 0, fontWeight: 700, fontSize: 18, color: '#fff' }}>
            SecuriTrust est qualifié PASSI par l’ANSSI
          </p>
          <p style={{ margin: '6px 0 0', fontSize: 15, lineHeight: 1.5, color: 'rgba(226,232,240,0.85)' }}>
            Prestataire d’audit de la sécurité des systèmes d’information qualifié pour les {PASSI_SCOPES}.
          </p>
        </div>
      </div>
    </section>
  );
}
