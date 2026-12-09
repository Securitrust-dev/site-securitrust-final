// Page pilier Part-IS (sur le modèle de /dora) — requêtes visées : « part-is », « conformité part-is »,
// « part-is aviation », « accompagnement part-is ».
// Faits datés au 08/12/2026 : règlement délégué (UE) 2022/1645 (Part-IS.D.OR, applicable depuis le
// 16/10/2025) et règlement d'exécution (UE) 2023/203 (Part-IS.I.OR et IS.AR, applicable depuis le
// 22/02/2026) ; notification externe sous 72 h (IS.I.OR.230) ; dérogation IS.I.OR.200(e) ;
// autorité compétente en France : DSAC (EASA pour les organismes qu'elle agrée directement).

export default {
  slug: 'part-is',
  file: 'part-is.html',
  path: '/part-is',
  name: 'Part-IS',
  service: 'Part-IS',
  updated: '2026-12-08',
  guideTitle: 'Conformité Part-IS : le guide complet de la sécurité de l’information dans l’aviation',
  intro:
    'Depuis le 16 octobre 2025 pour les uns et le 22 février 2026 pour les autres, les organismes de l’aviation civile européenne doivent gérer les risques liés à la sécurité de l’information qui peuvent avoir un impact sur la sécurité aérienne. Ce guide détaille ce que les règlements Part-IS exigent concrètement : système de management de la sécurité de l’information, analyse des risques et des interfaces, notification des incidents sous 72 heures, manuel MGSI. Il propose aussi une démarche de mise en conformité proportionnée.',
  sections: [
    {
      id: 'part-is-definition',
      title: 'Qu’est-ce que Part-IS ?',
      html: `<p><strong>Part-IS</strong> (pour <em>Information Security</em>) désigne les exigences européennes de sécurité de l’information de l’aviation civile. Elles sont fixées par deux textes de la Commission, préparés par l’Agence de l’Union européenne pour la sécurité aérienne (EASA) :</p>
<ul>
<li>le <strong>règlement délégué (UE) 2022/1645</strong>, dont l’annexe <strong>Part-IS.D.OR</strong> vise les organismes de conception et de production et les exploitants d’aérodrome ;</li>
<li>le <strong>règlement d’exécution (UE) 2023/203</strong>, dont l’annexe <strong>Part-IS.I.OR</strong> vise la plupart des autres organismes (exploitants aériens, maintenance, formation, navigation aérienne…) et l’annexe <strong>Part-IS.AR</strong> les autorités compétentes elles-mêmes.</li>
</ul>
<p>Les exigences applicables aux organismes sont presque identiques dans les deux textes. Leur objectif n’est pas la cybersécurité en général, mais la <strong>sécurité aérienne</strong> : identifier les risques liés à la sécurité de l’information qui peuvent l’affecter, les traiter, détecter les incidents, y répondre et les signaler.</p>
<p>Part-IS s’applique en complément des autres réglementations Part sectorielles existantes, qui régissent déjà la qualité de service et la gestion de la sécurité des différents acteurs de l’aviation civile. Comme pour ces autres réglementations, son respect est contrôlé annuellement par un organisme agréé par l’autorité compétente (en France, la DSAC). Le système de management de la sécurité de l’information (SGSI, ou ISMS en anglais) peut s’intégrer aux systèmes de management existants, comme le système de gestion de la sécurité (SGS), et peut s’inspirer de la norme <a href="/iso27001">ISO/IEC 27001</a>.</p>`,
    },
    {
      id: 'part-is-concerne',
      title: 'Qui est concerné, et depuis quand ?',
      html: `<table>
<thead><tr><th>Texte</th><th>Organismes concernés</th><th>Applicable depuis</th></tr></thead>
<tbody>
<tr><td>Règlement délégué (UE) 2022/1645 (Part-IS.D.OR)</td><td>Organismes de conception et de production (Part 21, sous-parties J et G), exploitants d’aérodrome et prestataires de services de gestion d’aire de trafic</td><td>16 octobre 2025</td></tr>
<tr><td>Règlement d’exécution (UE) 2023/203 (Part-IS.I.OR)</td><td>Exploitants aériens, organismes de maintenance Part-145, organismes de gestion du maintien de la navigabilité (CAMO), organismes de formation (ATO), centres aéromédicaux, exploitants de simulateurs (FSTD), prestataires de services de navigation aérienne et de services U-space, entre autres</td><td>22 février 2026</td></tr>
<tr><td>Règlement d’exécution (UE) 2023/203 (Part-IS.AR)</td><td>Autorités compétentes, y compris l’EASA</td><td>22 février 2026</td></tr>
</tbody>
</table>
<p>Certains organismes sont exclus, par exemple ceux qui conçoivent ou produisent uniquement des aéronefs de la catégorie ELA2. Le périmètre exact dépend de vos agréments : il se vérifie agrément par agrément.</p>
<p>En France, l’<strong>autorité compétente</strong> est la Direction de la sécurité de l’aviation civile (<strong>DSAC</strong>), sauf pour les organismes agréés directement par l’EASA. C’est elle qui approuve le manuel MGSI (Manuel de Gestion de la Sécurité de l’Information) et contrôle la mise en œuvre lors de la surveillance habituelle.</p>
<h3>La dérogation pour les organismes sans risque</h3>
<p>Un organisme peut demander à son autorité une <strong>dérogation</strong> (point IS.I.OR.200(e)) s’il démontre, par une analyse de risques documentée, que ses activités et services ne présentent aucun risque lié à la sécurité de l’information ayant un impact potentiel sur la sécurité aérienne. Cette dérogation est réexaminée lors de la surveillance et à chaque changement de périmètre. Même dérogé, l’organisme reste tenu de protéger les informations reçues d’autres organismes et de respecter les obligations de compte rendu d’événements.</p>`,
    },
    {
      id: 'part-is-exigences',
      title: 'Les exigences de Part-IS, point par point',
      html: `<p>Les exigences applicables aux organismes sont numérotées de IS.I.OR.200 à IS.I.OR.260 (IS.D.OR pour le règlement délégué) :</p>
<table>
<thead><tr><th>Point</th><th>Exigence</th><th>Ce que cela demande</th></tr></thead>
<tbody>
<tr><td>200</td><td>Système de management (SGSI)</td><td>Un SGSI proportionné à la nature et à la complexité des activités, avec une politique de sécurité de l’information</td></tr>
<tr><td>205</td><td>Analyse des risques</td><td>Identifier les éléments exposés (activités, installations, systèmes, données) et les interfaces avec d’autres organismes</td></tr>
<tr><td>210</td><td>Traitement des risques</td><td>Définir et mettre en œuvre les mesures de traitement</td></tr>
<tr><td>215</td><td>Signalement interne</td><td>Un circuit pour remonter les événements de sécurité de l’information</td></tr>
<tr><td>220</td><td>Détection, réponse et rétablissement</td><td>Détecter les incidents, y répondre et rétablir les activités</td></tr>
<tr><td>225</td><td>Réponse aux constats de l’autorité</td><td>Traiter les vulnérabilités et constats notifiés par l’autorité compétente</td></tr>
<tr><td>230</td><td>Signalement externe</td><td>Notifier à l’autorité les incidents et vulnérabilités significatifs, dans les 72 heures</td></tr>
<tr><td>235</td><td>Sous-traitance</td><td>Encadrer les activités de management de la sécurité de l’information confiées à des tiers</td></tr>
<tr><td>240</td><td>Personnel</td><td>Un dirigeant responsable, des responsables désignés, un personnel compétent et formé</td></tr>
<tr><td>245</td><td>Conservation des enregistrements</td><td>Conserver les enregistrements du SGSI, en règle générale au moins 5 ans</td></tr>
<tr><td>250</td><td>Manuel MGSI</td><td>Le manuel du SGSI, approuvé par l’autorité, avec l’engagement signé du dirigeant responsable</td></tr>
<tr><td>255</td><td>Changements</td><td>Gérer les modifications du SGSI selon une procédure approuvée</td></tr>
<tr><td>260</td><td>Amélioration continue</td><td>Évaluer l’efficacité du SGSI et l’améliorer</td></tr>
</tbody>
</table>
<p>Ces points sont complétés par des moyens acceptables de conformité et des éléments d’orientation (AMC et GM) publiés par l’EASA, qui servent de référence lors des contrôles.</p>`,
    },
    {
      id: 'part-is-incidents',
      title: 'Notification des incidents : la règle des 72 heures',
      html: `<p>Part-IS distingue deux circuits :</p>
<ul>
<li>le <strong>signalement interne</strong> (IS.I.OR.215), qui permet à chacun dans l’organisme de remonter un événement de sécurité de l’information ;</li>
<li>le <strong>signalement externe</strong> (IS.I.OR.230) : les incidents et vulnérabilités qui peuvent représenter un risque significatif pour la sécurité aérienne sont notifiés à l’autorité compétente <strong>dès que possible, et au plus tard 72 heures</strong> après que l’organisme en a eu connaissance, sauf circonstances exceptionnelles.</li>
</ul>
<p>Dans cette limite de 72 heures, l’urgence de la notification dépend de la gravité de l’impact sur la sécurité. Ce circuit s’articule avec le compte rendu d’événements de sécurité prévu par le règlement (UE) n° 376/2014, auquel la plupart des organismes sont déjà soumis.</p>
<p>Le délai ne se tient qu’avec des critères de qualification clairs, un circuit de décision connu et des modèles de notification prêts, testés lors d’un exercice.</p>`,
    },
    {
      id: 'part-is-iso27001-nis2',
      title: 'Part-IS, ISO 27001 et NIS2',
      html: `<p><strong>ISO 27001</strong> est un bon point de départ : la structure d’un SGSI certifié (politique, analyse de risques, mesures, audit interne, revue de direction) se retrouve dans Part-IS. L’avantage de l’ISO 27001 est que son annexe A intègre des mesures de sécurité à mettre en œuvre pour traiter les risques, dont Part-IS peut s’inspirer. Mais un SGSI ISO 27001 existant ne suffit pas tel quel :</p>
<ul>
<li>le <strong>critère de risque</strong> de Part-IS est l’impact sur la sécurité aérienne, pas seulement la confidentialité, l’intégrité et la disponibilité de l’information ;</li>
<li>le <strong>périmètre</strong> doit couvrir les activités agréées et les interfaces avec les autres organismes de l’aviation ;</li>
<li>Part-IS ajoute des exigences propres : manuel MGSI approuvé par l’autorité, notification sous 72 heures, rôles réglementaires (dirigeant responsable, responsables désignés).</li>
</ul>
<p>Certains organismes de l’aviation peuvent aussi relever de la directive <a href="/nis2">NIS2</a>. Le règlement prévoit que le respect d’exigences équivalentes issues de la législation européenne sur la sécurité des réseaux et des systèmes d’information puisse valoir conformité à certaines exigences de Part-IS, dans les conditions qu’il fixe. L’articulation entre les deux régimes est à valider avec votre autorité compétente.</p>`,
    },
    {
      id: 'part-is-pieges',
      title: 'Les pièges à éviter',
      html: `<ul>
<li><strong>Un périmètre limité à l’informatique de gestion</strong>, sans lien avec les activités agréées ni avec la sécurité des vols.</li>
<li><strong>Des interfaces oubliées</strong> : prestataires, sous-traitants et autres organismes de l’aviation avec lesquels l’organisme échange des données ou des systèmes.</li>
<li><strong>Un manuel MGSI générique</strong>, recopié d’un SGSI ISO 27001, qui ne décrit ni les rôles réglementaires ni les procédures réellement appliquées.</li>
<li><strong>Un dirigeant responsable peu impliqué</strong>, alors que Part-IS lui attribue la responsabilité du SGSI et l’engagement du manuel.</li>
<li><strong>Une notification sous 72 heures jamais exercée</strong> : critères flous, circuit de décision inconnu, contact de l’autorité non identifié.</li>
<li><strong>Des sous-traitants non encadrés</strong> : exigences de sécurité absentes des contrats, aucune remontée d’incident prévue.</li>
</ul>`,
    },
    {
      id: 'part-is-demarche',
      title: 'Une démarche de mise en conformité en 6 étapes',
      html: `<ol>
<li><strong>Cadrer</strong> : agréments concernés, texte applicable, autorité compétente, éventuelle demande de dérogation.</li>
<li><strong>Analyser les risques</strong> qui peuvent affecter la sécurité aérienne, en recensant les éléments exposés et les interfaces avec les autres organismes. Une méthode comme <a href="/ebios-rm">EBIOS Risk Manager</a> s’y prête bien.</li>
<li><strong>Mesurer les écarts</strong> avec chacun des points IS.I.OR.200 à 260 (ou IS.D.OR).</li>
<li><strong>Construire le SGSI et le manuel MGSI</strong> : politique, rôles, procédures, intégration au système de gestion de la sécurité existant, puis soumission du manuel à l’autorité.</li>
<li><strong>Outiller la gestion des incidents</strong> : signalement interne, critères de notification, modèles, exercice du circuit des 72 heures.</li>
<li><strong>Contrôler et améliorer</strong> : comités sécurité, audit interne, <a href="/pentest">tests d’intrusion</a> sur les systèmes qui soutiennent les activités agréées, revue de direction, amélioration continue.</li>
</ol>
<p>Selon les orientations publiées par l’EASA, les autorités évaluent la maturité du SGSI de façon progressive : un système d’abord présent et adapté, puis opérationnel et efficace. Mieux vaut donc démontrer rapidement un socle documenté et appliqué, puis le faire mûrir.</p>`,
    },
  ],
  faq: [
    {
      question: 'Qu’est-ce que Part-IS ?',
      answer:
        'Part-IS désigne les exigences européennes de sécurité de l’information de l’aviation civile, fixées par le règlement délégué (UE) 2022/1645 et le règlement d’exécution (UE) 2023/203. Elles imposent aux organismes de gérer les risques liés à la sécurité de l’information qui peuvent avoir un impact sur la sécurité aérienne.',
    },
    {
      question: 'Depuis quand Part-IS s’applique-t-il ?',
      answer:
        'Depuis le 16 octobre 2025 pour les organismes de conception et de production et les exploitants d’aérodrome (règlement 2022/1645), et depuis le 22 février 2026 pour les exploitants aériens, la maintenance, la formation, la navigation aérienne et les autorités (règlement 2023/203).',
    },
    {
      question: 'Qui contrôle Part-IS en France ?',
      answer:
        'Comme pour les autres réglementations Part, le respect de Part-IS est contrôlé annuellement par un organisme agréé par l’autorité compétente : en France, la Direction de la sécurité de l’aviation civile (DSAC), ou l’EASA pour les organismes qu’elle agrée directement. L’autorité approuve le manuel MGSI.',
    },
    {
      question: 'Faut-il être certifié ISO 27001 pour être conforme à Part-IS ?',
      answer:
        'Non. Part-IS n’exige pas de certification. Un système de management ISO 27001 est un bon point de départ, mais il doit être adapté : critère d’impact sur la sécurité aérienne, interfaces avec les autres organismes, manuel MGSI, rôles réglementaires et notification des incidents sous 72 heures.',
    },
    {
      question: 'Quel est le délai de notification d’un incident Part-IS ?',
      answer:
        'Les incidents et vulnérabilités qui peuvent représenter un risque significatif pour la sécurité aérienne doivent être notifiés à l’autorité compétente dès que possible, et au plus tard 72 heures après que l’organisme en a eu connaissance, sauf circonstances exceptionnelles.',
    },
    {
      question: 'Peut-on être exempté de Part-IS ?',
      answer:
        'Un organisme peut demander une dérogation à son autorité s’il démontre, par une analyse de risques documentée, que ses activités ne présentent aucun risque lié à la sécurité de l’information ayant un impact potentiel sur la sécurité aérienne. La dérogation est réexaminée lors de la surveillance et à chaque changement de périmètre.',
    },
    {
      question: 'Qu’est-ce que le manuel MGSI ?',
      answer:
        'Le MGSI (Manuel de Gestion de la Sécurité de l’Information, appelé ISMM dans la version anglaise du règlement) est le manuel qui décrit le système de management de la sécurité de l’information de l’organisme : engagement signé du dirigeant responsable, politique, rôles, procédures. Il est approuvé par l’autorité compétente et peut être combiné avec d’autres manuels de l’organisme.',
    },
  ],
  related: [
    { label: 'Gouvernance & conformité', href: '/gouvernance-conformite', description: 'Nos accompagnements réglementaires, de l’audit d’écart au pilotage.' },
    { label: 'ISO 27001', href: '/iso27001', description: 'Le système de management de la sécurité de l’information qui sert de socle à Part-IS.' },
    { label: 'Analyse de risques EBIOS RM', href: '/ebios-rm', description: 'La méthode de l’ANSSI pour analyser les risques et les interfaces.' },
    { label: 'Pentest', href: '/pentest', description: 'Des tests d’intrusion par un prestataire qualifié PASSI sur vos systèmes critiques.' },
    { label: 'RSSI externalisé', href: '/rssi-externalise', description: 'Un responsable expérimenté pour piloter votre SGSI dans la durée.' },
    { label: 'Directive NIS2', href: '/nis2', description: 'Le cadre transversal de cybersécurité, qui peut aussi concerner l’aviation.' },
  ],
  articles: [],
};
