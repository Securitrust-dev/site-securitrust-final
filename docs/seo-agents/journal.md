# Journal des agents SEO

Une entrée par action publiée ou proposée, la plus récente en haut :
`AAAA-MM-JJ · agent · action · pages · pourquoi · résultat attendu`.

## Contexte de départ (3 novembre 2026)

- Refonte SEO du 26 octobre au 3 novembre 2026 : fusion de ~20 pages faibles (301),
  pages refaites (accueil, RSSI externalisé, audit, DPO, pentest externe), 23 cas
  clients, avis Google, identité visuelle unifiée, chargement différé des scripts
  tiers (score mobile ~55 → ~90), conteneur GTM-NB64TX95, suivi `generate_lead`.
- Repères Search Console (28 jours au 2 novembre) : ~370 impressions/jour avant, ~590
  après ; « entreprise sécurité informatique paris » position ~4 ; « rssi externalisé »
  position ~35 ; nombreuses positions 1–4 sur l'ancienne adresse sans www sans clic
  (citations probables dans l'Aperçu IA de Google).
- Priorités suivantes : `/gouvernance-conformite/accompagnement` (153 impressions,
  position 36), `/pentest-mobile` (« audit application mobile », 112 impressions,
  position 44), pages pentest en positions 50–90, enrichissement des 7 articles de fond,
  liens externes (ExpertCyber, CLUSIF, AFNOR, Polyvia).
- En attente côté humain : clé Resend (envoi des e-mails de leads en échec), base Turso
  (sauvegarde des leads et /admin-stats en échec), rotation des secrets présents dans
  l'historique Git (le dépôt est public).

## 2026-11-04 — Lot SEO préparé avec Claude (validation humaine, à publier)
- Googlebot ajouté à `htmlLimitedBots` (next.config.js, validé par l'humain) : title,
  description et canonique dans le `<head>` du HTML initial (86 pages React concernées).
- Veille (39 actualités reprises) en noindex et hors du plan du site ; titres d'articles
  et de cas clients sous 65 caractères ; titres de 30 pages raccourcis.
- /pentest repositionnée sur « test d'intrusion » (title, H1, meta, guide pilier, FAQ sans
  montant) ; liens depuis les guides pentest web et AD. /pentest-externe (gelée) inchangée.
- /rssi-externalise : guide dé-sur-optimisé (« RSSI externalisé » 57 → 31 occurrences sur
  la page), seule correction autorisée pendant le gel ; plus rien jusqu'au 15 décembre.
- Attendu : clics sur les requêtes en positions 10–20, remontée de « test d'intrusion »
  (positions 55–75), stabilisation de RSSI externalisé. Contrôle mi-décembre.
- Corrections ajoutées avant publication (Claude, validées par l'humain le 4 novembre) :
  tableaux des guides piliers défilants sous 640 px (/dora débordait à 411 px) ; étiquettes
  « 01 // CERTIFICATION » et « 02 // LIVRABLES » masquées sur mobile et title raccourci
  (77 → 58 caractères) sur /gouvernance-conformite/accompagnement ; titres courts dédiés
  (`SEO_TITLES`, src/lib/blog-store.ts) pour les 6 articles d'expertise dont le title
  dépassait 65 caractères, H1 inchangés ; package-lock.json resynchronisé
  (@anthropic-ai/sdk manquant, aucune version existante modifiée).
- Le lot touche next.config.js et /rssi-externalise (gelée) : validation humaine explicite
  du 4 novembre.

## Entrées

- 2026-11-05 · Claude (demande explicite de l'utilisateur, pages gelées et zones
  interdites) · correctifs de conversion rapides · /, /iso27001, /rssi-externalise,
  en-tête commun · faciliter la demande de devis sur mobile · boutons « Échanger avec
  un expert », « Être rappelé », « Évaluer ma situation », « Demander un échange » et
  « Je veux un RDV » vers le formulaire (#contact) au lieu de Calendly, Calendly en lien
  secondaire ; bouton fixe « Être rappelé sous 2h » sur mobile (accueil, ISO 27001),
  décalé pour ne plus être masqué par le badge Axeptio (idem /rssi-externalise) ;
  téléphone cliquable dans l'en-tête sous 1 200 px ; case de consentement obligatoire
  retirée du formulaire RSSI (base légale : mesures précontractuelles, art. 6.1.b RGPD).
  À aligner : la politique de confidentialité cite encore le consentement pour les
  formulaires (page légale, validation humaine requise).

- 2026-11-05 · Claude (demande explicite de l'utilisateur, zones interdites) · filtre des
  adresses e-mail non professionnelles sur tous les formulaires de demande · /contact,
  pages d'offre (LeadForm), /rssi-externalise, /lp/rssi-externalise, /en/outsourced-ciso,
  formulaire hero, pages statiques, /api/contact, /api/lead · ne recevoir que des leads
  professionnels · messageries grand public, FAI, adresses jetables et domaines factices
  bloqués dans le navigateur (message au visiteur) et refusés par le serveur (422
  personal_email, rien n'est enregistré ni transmis). Source unique : src/lib/email-pro.ts.

- 2026-11-05 · Claude (validation humaine explicite, zones interdites) · captcha anti-spam
  Cloudflare Turnstile sur tous les formulaires de demande · /contact, pages d'offre
  (LeadForm), /rssi-externalise, /lp/rssi-externalise, /en/outsourced-ciso, formulaires
  des pages statiques (site-tracking.js), /api/contact, /api/lead, CSP · bloquer le spam
  des formulaires sans gêner les prospects (widget invisible sauf défi, chargé à la
  première interaction) · captcha inactif tant que NEXT_PUBLIC_TURNSTILE_SITE_KEY et
  TURNSTILE_SECRET_KEY ne sont pas définies dans Vercel, puis demandes sans jeton valide
  refusées (403 captcha_failed). Constat hors périmètre : /dora déborde déjà de 21 px à
  390 px (tableau), à corriger séparément.

- 2026-11-09 · Claude (demande explicite de l'utilisateur, suppression de page et
  next.config.js) · fusion de /cybersecurite-operationnelle dans /pentest et title de
  /services · /pentest, /services, /cybersecurite-operationnelle (301 → /pentest),
  /pentest-ad (lien retiré) · recommandations ChatSEO du 9 novembre : page faible (305
  mots) qui doublonnait /pentest, et /services en concurrence avec l'accueil sur
  « prestataire cybersécurité » · section « Quel test pour quel enjeu ? » sur /pentest
  (contenu repris de l'ancienne page, rien d'ajouté) ; anciennes sous-pages et
  /protection-ransomware redirigées directement vers /pentest ; title /services
  « Services cybersécurité : audit, pentest et RSSI ». Non fait : canonique de
  /dpo-externalise et /rssi-externalise, déjà présente dans le HTML serveur (faux positif
  ChatSEO). Le H1 de /services contient encore « prestataire en cybersécurité ».
  Attendu : /pentest consolide les signaux de l'ancienne URL ; l'accueil seul sur
  « prestataire cybersécurité ». Contrôle mi-décembre.

- 2026-11-09 · Claude (demande explicite de l'utilisateur) · pentest web, mobile et Active
  Directory présentés séparément · /pentest (grille des tests et section enjeux),
  /audit-code-source (maillage) · la carte « Pentest Web & Mobile » de /pentest renvoyait
  le web et le mobile vers /pentest-web, et /pentest-ad n'avait pas de carte : la page hub
  ne transmettait pas de lien distinct à /pentest-mobile et /pentest-ad · une carte par
  page (web, mobile, AD), descriptions reprises des meta descriptions de chaque page.
  Attendu : chaque page de pentest reçoit son propre lien depuis la page hub.

- 2026-11-09 · Claude (demande explicite de l'utilisateur, zones interdites : suivi et
  consentement, API, dépendances) · PostHog installé par le wizard (PR #3), corrigé avant
  publication · toutes les pages · analyse des parcours, heatmaps, enregistrement de
  sessions, erreurs JavaScript, logs serveur et suivi des appels Claude · corrections :
  dépendances manquantes ajoutées (posthog-node, @posthog/ai, OpenTelemetry) et
  package-lock.json régénéré (le build aurait échoué) ; mode sans cookie par défaut et
  opt-in via le service « posthog » d'Axeptio ; chargement différé ; pages statiques
  couvertes (public/site-tracking.js, clé lue via GET /api/contact) ; e-mail et nom des
  acheteurs de formations retirés, identification seulement après consentement ;
  contenu des prompts Claude jamais envoyé (privacyMode) ; instrumentation-client.ts
  déplacé dans src/ (ignoré à la racine), logs serveur déplacés dans src/lib/posthog-logs.ts.
  Logique de paiement Stripe inchangée (ajout de logs seulement). À faire côté humain :
  variables Vercel NEXT_PUBLIC_POSTHOG_KEY et NEXT_PUBLIC_POSTHOG_HOST, « Cookieless
  server hash mode » dans PostHog, service « posthog » dans Axeptio, mention dans la
  politique de cookies (page légale). Constat : le projet Axeptio publié ne contient aucun
  service ni étape Consent Mode ; le consentement GA4 n'est probablement jamais accordé.

- 2026-11-09 · Claude (demande explicite de l'utilisateur, validation de la direction pour
  les montants et pour la page gelée /pentest-externe) · tarifs indicatifs des tests
  d'intrusion · /pentest (section « Quel est le prix d'un test d'intrusion ? » + FAQ),
  /pentest-web (FAQ), /pentest-externe (FAQ, bandeau du haut, appel à l'action),
  /pentest-interne (bloc tarif + FAQ avec données structurées FAQPage), meta descriptions
  des 4 pages, exception ajoutée à la règle 2 de CLAUDE.md · fourchettes HT : web 3 500 à
  5 500 €, externe 2 000 à 3 500 €, interne 2 500 à 4 500 €, combiné web + infrastructure
  5 000 à 9 000 € · capter les requêtes « prix / tarif / combien coûte un pentest » et
  améliorer le CTR (montants visibles dans les extraits) tout en qualifiant les leads.
  /pentest-externe est gelée jusqu'au 15 décembre : modification validée par l'humain,
  contenu existant inchangé (ajouts seulement). Attendu : hausse du CTR des 4 pages et
  impressions sur les requêtes de prix. Contrôle mi-décembre.

- 2026-11-09 · Claude (demande explicite de l'utilisateur ; tarif validé par la direction,
  remplace l'arbitrage « pas de TJM affiché » ; modification de la page gelée
  /rssi-externalise validée par l'humain) · tarif journalier du RSSI externalisé ·
  /rssi-externalise (encadré « 850 € HT par jour » dans la section prix, texte du prix,
  ligne « Coût » du comparatif, phrase sur l'expérience dans « Expertise », FAQ « Combien
  coûte un RSSI externalisé ? »), meta description, CLAUDE.md · RSSI senior, plus de
  5 ans d'expérience, multi-certifié, 850 € HT par jour · répondre aux recherches de prix
  et qualifier les demandes. La LP Google Ads /lp/rssi-externalise (même composant) reste
  sans montant (variant "ads"). Attention : la page était en évaluation Google jusqu'au
  15 décembre, l'effet de la refonte du 2 novembre ne pourra plus être isolé. Contrôle
  mi-décembre.

- 2026-11-12 · Claude (demande explicite de l'utilisateur) · charte graphique alignée
  sur le logo, sur tout le site (pages gelées comprises, validé par l'utilisateur :
  seules les couleurs changent, aucun texte) : accents cyan → #80ace1, boutons orange →
  ardoise #496383 avec texte blanc, fond sombre conservé. Échelles Tailwind cyan/sky/
  blue/orange/amber/yellow recalées sur ces deux couleurs. Contrastes AA vérifiés.
- 2026-11-12 · Claude (demande explicite de l'utilisateur) · boutons d'action passés
  en bleu clair #80ace1 (dégradé #a6c5ea → #80ace1) avec texte foncé #0b1526, sur tout
  le site, au lieu de l'ardoise : meilleure visibilité sur le fond sombre (8,4:1),
  texte 7,7:1. Aucun texte modifié. Build OK, aucun défaut de contraste (axe).
- 2026-11-12 · Claude (demande explicite de l'utilisateur) · préproduction de l'accueil v2
  (export Lovable « 3D + formulaire à droite ») sur /accueil-v2, en noindex, nofollow,
  hors plan du site. L'accueil actuel n'est pas modifié. Sources de l'export reprises
  telles quelles dans src/{components,lib,assets}/accueil-v2 (imports, « use client »,
  images Next et zod/v3 adaptés). Le CSS de l'export est compilé à part et chargé
  seulement sur cette page : le CSS global des autres pages est identique octet pour octet.
  Ajout : sans WebGL, la 3D est retirée au lieu de vider la page. Le formulaire passe par
  l'API /api/contact existante (Turnstile et Notion inchangés), suivi via stTrack. Rendu
  comparé à l'export compilé (1215, 1280, 360 et 390 px) : hauteurs identiques, seuls
  quelques pixels de la 3D diffèrent.
- 2026-11-12 · Claude (demande explicite de l'utilisateur, qui lève pour cela le gel de
  l'accueil) · l'accueil v2 (export Lovable) devient la page d'accueil « / » : servie par
  src/app/page.tsx, title et description repris de l'export (src/routes/index.tsx),
  canonique « / », indexable. public/index.html reste dans le dépôt mais n'est plus servi :
  rewrite « / » retiré de next.config.js, « / » retiré de STATIC_PAGES (csp.mjs) pour
  appliquer la CSP à nonce des pages React, 308 de /index.html et /accueil-v2 vers « / ».
  Équipe affichée en prénom + initiale du nom (Jad J., Brice G., Camelia M.). À surveiller :
  positions et clics de « / » dans Search Console sur les 2 à 4 semaines suivantes.
- 2026-11-12 · Claude (demande explicite de l'utilisateur) · accueil : logo 3D retiré
  derrière le titre (scène Three.js supprimée, le reste de la page est inchangé).
- 2026-11-24 · Claude (demande explicite de l'utilisateur) · qualification PASSI de
  SecuriTrust par l'ANSSI : logo Visa de sécurité (fourni par l'ANSSI) et mention
  « qualifié PASSI pour les tests d'intrusion et l'audit de configuration » (portées
  confirmées par l'utilisateur). Encart après le hero sur /pentest, /pentest-externe,
  /pentest-interne, /pentest-paris, /audit-securite-technique, /pentest-web, /pentest-ad,
  /pentest-mobile et /audit-o365 ; section « Qualification ANSSI » sur /certifications ;
  mention dans le hero de l'accueil (gel levé par l'utilisateur pour cet ajout) ; FAQ PASSI
  du guide pentest web mise à jour. Pas d'affichage sur les autres prestations.
- 2026-11-26 · Claude (demande explicite de l'utilisateur) · site bilingue, première étape :
  bouton FR/EN dans tous les en-têtes (gabarit commun, pages statiques, accueil, LP RSSI
  anglaise). Le bouton pointe vers /lang/en ou /lang/fr, qui renvoie vers la page
  équivalente (table LANG_PAIRS de src/site-chrome/i18n.mjs) ou, à défaut, vers l'accueil
  de la langue. Accueil anglais créé sur /en (traduction de l'accueil, formulaire raccordé
  au même /api/contact). /en ne redirige plus vers /en/outsourced-ciso. Pages anglaises en
  noindex et hreflang désactivés tant que la relecture n'est pas validée (EN_INDEXABLE).
- 2026-12-07 · Claude (demande explicite de l'utilisateur, plan « 1re page ») · relevé Search
  Console 60 jours (7 oct.–5 déc.). /audit-flash recentrée sur « diagnostic flash
  cybersécurité » : title, H1, meta, définition, publics (PME, ETI, directions techniques et
  RSSI), déroulé en 6 étapes et FAQ (+ FAQPage), durée corrigée à 3 à 5 jours selon le
  périmètre (validée par l'utilisateur, aussi dans la FAQ de /audit). /pentest-web : title
  « site web et d'API » et encadré définition / méthode / outils en tête. /pentest-paris :
  title recentré sur « test d'intrusion à Paris », espace ajouté dans le H1. Doublons
  (arbitrage laissé à Claude) : /prise-de-rdv en noindex et retirée du plan du site,
  /rgpd ne cite plus « DPO externalisé » dans son title, H1 de /services « Nos services en
  cybersécurité » (au lieu de « Votre prestataire »), meta de /pentest sans « à Paris ».
  À faire après le 15/12 : retirer « à Paris » du title de /pentest-externe et passer sa FAQ
  audit flash de « 1 à 2 jours » à « 3 à 5 jours ».
- 2026-12-07 · Claude (accord de l'utilisateur) · redirections 301 des 404 encore connues de
  Google : deux anciens guides NIS2 2026 → /nis2, ancien article DORA → /dora,
  /politique-confidentialite → /politique-de-confidentialite, /cgu → /mentions-legales,
  /fr → /. Laissées en 404 : articles retirés volontairement et URL parasites ($, &).
- 2026-12-07 · Claude (brief « plan 1re page » de l'utilisateur, phase 1) · /pentest-paris :
  chiffres ANSSI non sourcés retirés (« +37 % en 2023 » dans l'intro, « 37 % des incidents
  majeurs en Île-de-France » et secteurs « les plus ciblés »), « cible numéro un » remplacé
  par « cible privilégiée ». Articles (copie src/content/blog-articles.json, à reporter dans
  la base via l'admin) : ancre « certification ISO 27001 » vers /iso27001 dans l'article DdA,
  ancre « accompagnement à la conformité NIS2 » vers /nis2 et lien vers l'espace NIS2 de
  l'ANSSI (messervices.cyber.gouv.fr/nis2) dans l'article entité essentielle ou importante.
- 2026-12-07 · Claude (demande explicite de l'utilisateur, gel levé pour ce point) · durées
  alignées sur les valeurs validées : diagnostic flash 3 à 5 jours, test d'intrusion externe
  3 à 7 jours. FAQ de /pentest-externe (flash « 1 à 2 jours » corrigé), FAQ de /audit
  (« 2 à 5 jours » remplacé), FAQ de /pentest-paris (externe ajouté ; pentest web aligné sur
  /pentest-web au lieu de « 5 à 10 jours »).
- 2026-12-07 · Claude (récapitulatif « plan 1re page » de l'utilisateur) · /nis2 : état de la
  transposition mis à jour d'après le dossier législatif de l'Assemblée nationale (Sénat
  12/03/2025, Assemblée 17/11/2026 avec modifications, CMP convoquée le 24/11/2026, pas
  d'adoption définitive ni de promulgation au 07/12/2026), dans le guide et la FAQ. Liens
  sortants ajoutés vers le dossier législatif et vers l'espace NIS2 de l'ANSSI. À revoir dès
  l'issue de la CMP.
- 2026-12-08 · Claude (demande explicite de l'utilisateur, suite de l'analyse SEO et de sa
  relecture indépendante) · PASSI : titres de /certifications, /pentest-interne, /pentest-ad,
  descriptions de /certifications et des pages pentest non gelées, qualification ajoutée au
  schéma Organization (hasCredential, reconnue par l'ANSSI). sameAs : fiche Google
  (cid 13655470689487197919). llms.txt : PASSI, tarifs indicatifs publiés (au lieu de « non
  publiés »), diagnostic flash ; CISSP/CISM/CISA laissés en attente de confirmation. Menu :
  pentest externe, pentest interne et diagnostic flash ajoutés sous Pentest ; pied de page :
  + pentest à Paris, externe, interne, diagnostic flash. Formations : titres accentués,
  « Formation » en tête de la balise title. Titres raccourcis : /secteurs/retail,
  /articles/veille. Catégories du blog en noindex et retirées du plan du site (quasi-doublons
  de /articles).
- 2026-12-08 · Claude (confirmation de l'utilisateur : CISSP, CISM et CISA détenues par des
  consultants) · ajoutées sur /certifications (texte, sans logo) et au schéma Organization ;
  llms.txt déjà cohérent. L'utilisateur confirme que SecuriTrust figure dans l'annuaire ANSSI
  des prestataires qualifiés PASSI avec un lien vers le site.
- 2026-12-08 · Claude (capture de la liste ANSSI des prestataires qualifiés fournie par
  l'utilisateur) · PASSI : niveau substantiel, tests d'intrusion et audit de configuration,
  du 27/10/2026 au 27/10/2029, décision n° 4223. llms.txt corrigé (« depuis novembre 2026 »
  était inexact), précision ajoutée sur /certifications et dans le schéma Organization.
  Lien vers la décision n° 4223 (messervices.cyber.gouv.fr/visas/2026_4223_np.pdf, vérifié) ajouté sur /certifications, dans le schéma et llms.txt.
- 2026-12-08 · Claude (demande explicite de l'utilisateur) · nouvelle page /part-is sur le
  modèle de /dora : landing statique public/part-is.html (hero, formulaire de rappel
  data-service « Part-IS », sections, CTA) + guide pilier src/site-chrome/pillars/part-is.mjs
  (7 sections, 7 questions FAQ, sans auteur nommé). Faits vérifiés le 08/12/2026 : règlements
  (UE) 2022/1645 (16/10/2025) et 2023/203 (22/02/2026), IS.I.OR.200 à 260, notification sous
  72 h, dérogation IS.I.OR.200(e), DSAC autorité compétente. Branchements (zones protégées,
  nécessaires à une page statique) : csp.mjs STATIC_PAGES et rewrite next.config.js ; plan du
  site, meta, menu Gouvernance, pied de page, llms.txt, knowsAbout du schéma Organization.
  Aucun client cité, aucun tarif. Requêtes visées : « part-is », « conformité part-is »,
  « part-is aviation », « accompagnement part-is ».
- 2026-12-09 · Claude (retours du consultant senior sur /part-is) · hero : contrôle annuel par un organisme agréé par l'autorité (DSAC), en complément des réglementations Part ; boutons du haut retirés ; bandeau ISO 27001 / PASSI / +100 clients déplacé dans une section « Pourquoi SecuriTrust » ; ISMM → MGSI (Manuel de Gestion de la Sécurité de l'Information) partout, ISMM cité une fois dans la FAQ ; annexe A d'ISO 27001 ; « Les pièges à éviter » ; comités sécurité dans la démarche.
- 2026-12-09 · Claude (demande de l'utilisateur) · Part-IS ajouté au menu « Se conformer » / « Comply » de l'en-tête de l'accueil (FR et EN).
- 2026-12-10 · Claude (retours de Brice Gilbert sur /part-is) · « Certifié ISO 27001 » → « Niveau ISO 27001 » (SGSI aligné sur l'ISO 27001) dans la section Pourquoi SecuriTrust ; « cabinet d'expertise cyber » ; illustration fournie (public/assets/part-is-illustration.webp) dans « Part-IS, en quelques mots » et image de partage og/part-is.jpg.
