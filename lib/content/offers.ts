/** Public commercial catalogue. Historical signed contracts and onboarding stay unchanged. */
export type CategoryId = 'build' | 'ai' | 'care'
export interface Plan {
  id: string
  name: string
  price: string
  min: number
  max?: number
  monthly?: boolean
  description: string
  included: string[]
  note: string
  cta: string
  contact: string
}
export interface Category {
  id: CategoryId
  name: string
  path: string
  title: string
  seoTitle: string
  description: string
  audience: string
  result: string
  problems: string[]
  plans: Plan[]
  steps: [string, string][]
  commitments: string
  faq: { q: string; a: string }[]
}

export const CATEGORIES: Category[] = [
  {
    id: 'build', name: 'Build', path: '/product-launch',
    title: 'De votre idée à votre produit numérique.',
    seoTitle: 'Développement SaaS, web et mobile sur mesure — Build | ByARMS',
    description: 'Créez votre SaaS, MVP ou application web et mobile avec ByARMS. Build Complete : 10 000 à 35 000 € HT. Build Subscription : 1 900 € HT/mois.',
    audience: 'Fondateurs, CEO et entreprises qui souhaitent lancer une application SaaS, web ou mobile, ou faire évoluer un produit dans la durée.',
    result: 'Vous avez la vision. Nous prenons en charge sa réalisation technique : du conseil produit à la livraison, avec un périmètre et des responsabilités clairement définis.',
    problems: ['Transformer une idée en MVP priorisé et utilisable', 'Concevoir une application web ou mobile adaptée aux utilisateurs', 'Relier votre produit aux services dont il dépend', 'Faire évoluer un produit existant sans recruter une équipe interne'],
    plans: [
      { id: 'complete', name: 'Build Complete', price: '10 000 à 35 000 € HT', min: 10000, max: 35000,
        description: 'Un projet au forfait pour créer et lancer votre produit, avec un périmètre, des livrables, des jalons et des critères de validation contractuels.',
        included: ['Diagnostic initial, conseil et challenge de la vision produit', 'Cadrage fonctionnel et technique, priorisation du MVP', 'Conception et prototype fonctionnel', 'Développement frontend et backend, intégrations convenues', 'Tests, contrôle qualité, déploiement et livraison', 'Code, documentation et transfert selon le contrat'],
        note: 'Fourchette indicative, sans plafond absolu : les projets complexes sont chiffrés sur mesure. Le délai est défini après cadrage. Hébergement, licences et services tiers exclus du forfait.', cta: 'Parler de mon projet', contact: 'build' },
      { id: 'subscription', name: 'Build Subscription', price: '1 900 € HT/mois', min: 1900, monthly: true,
        description: 'Un service de développement continu pour un produit existant : vous priorisez le backlog, nous réalisons progressivement les demandes acceptées.',
        included: ['Diagnostic technique initial ADA et synthèse inclus', 'Aucun frais d’installation standard', 'Demandes ajoutées sans limite au backlog', 'Une seule demande active à la fois, qualifiée et estimée', 'Développement, tests adaptés, contrôle qualité et livraison', 'Suivi transparent, échanges et bilan mensuel'],
        note: 'La quantité de travail et le nombre de livraisons mensuelles ne sont pas illimités ni garantis. Aucun développeur dédié à temps plein. Une création complète, une refonte majeure ou une migration complexe relève d’un cadrage distinct.', cta: 'Parler de mon produit', contact: 'subscription' },
    ],
    steps: [
      ['Clarifier la vision', 'Nous examinons vos utilisateurs, le besoin métier et les contraintes. Le diagnostic initial aide à choisir le bon périmètre et la bonne modalité.'],
      ['Cadrer et concevoir', 'Nous priorisons le MVP ou la prochaine demande, concevons les parcours et fixons les critères d’acceptation avec vous.'],
      ['Construire et valider', 'Développement et contrôles qualité avec ADA, sous supervision humaine. Au forfait, chaque jalon est validé ; en abonnement, les demandes se succèdent.'],
      ['Livrer et transmettre', 'Vous recevez les livrables prévus, leur documentation et les accès convenus. Le contrat précise la réception, les garanties et la continuité.'],
    ],
    commitments: 'Build Complete conserve les responsabilités de réalisation, la réception sur critères convenus, la garantie corrective de 60 jours et la disposition de 10 % du prix non dus en cas de retard exclusivement imputable à ByARMS, selon les critères et exclusions du contrat. L’échéancier historique, lorsqu’il s’applique : 40 % à la signature, 30 % au prototype fonctionnel, 20 % à la bêta, 10 % à la réception finale satisfaisante. Ces modalités de projet au forfait ne sont pas étendues automatiquement à l’abonnement.',
    faq: [
      { q: 'Comment choisir entre Build Complete et Build Subscription ?', a: 'Build Complete convient à un produit à créer avec un périmètre de livraison défini. Build Subscription accompagne principalement un produit ou système existant, par demandes successives. Il ne garantit pas la livraison d’un produit complet dans un délai déterminé.' },
      { q: 'Les 35 000 € sont-ils un plafond ?', a: 'Non. La fourchette de 10 000 à 35 000 € HT est indicative. Une application plus complexe, plusieurs plateformes ou des intégrations étendues peuvent nécessiter un devis sur mesure. Le périmètre, le prix et le calendrier sont confirmés avant engagement.' },
      { q: 'Comment fonctionne le diagnostic technique inclus ?', a: 'Pour Build Subscription, nous analysons le produit accessible avec ADA et vous remettons une synthèse de l’architecture, des risques visibles, des prérequis et des priorités. C’est une prise en main initiale, pas un audit exhaustif de sécurité, conformité, performance ou qualité du code.' },
      { q: 'Que signifie « demandes illimitées » ?', a: 'Vous pouvez ajouter autant de demandes que souhaité au backlog et modifier les priorités des demandes non commencées. Une seule demande est active à la fois. Elle est qualifiée, estimée, réalisée puis soumise à validation. Les demandes volumineuses sont découpées avec vous ou font l’objet d’une proposition distincte.' },
      { q: 'Quelles sont les conditions de Build Subscription ?', a: 'Les conditions existantes d’Infinite sont conservées : 1 900 € HT par mois, paiement en début de période et aucun engagement de durée minimale. Résiliation ou suspension à la prochaine échéance selon les modalités contractuelles précisées avant souscription. La capacité non utilisée n’est pas automatiquement reportée. Les règles de validation, correction et restitution des travaux sont définies au contrat.' },
      { q: 'Que ne comprend pas l’abonnement ?', a: 'Les services tiers, l’hébergement, les licences et consommations d’API sont exclus. L’offre ne comprend ni astreinte d’urgence, ni surveillance 24 h/24, ni développeur dédié, ni volume garanti de fonctionnalités. L’admissibilité dépend de l’état du code, des accès et de la faisabilité. En cas de blocage, nous précisons les éléments nécessaires et pouvons activer une autre demande selon une procédure transparente.' },
      { q: 'À qui appartiennent le code et les livrables ?', a: 'Vous conservez votre produit et votre code existant. Les livrables spécifiques vous appartiennent selon les modalités contractuelles de cession. ADA, nos méthodes et composants préexistants restent la propriété de ByARMS ; les composants tiers conservent leurs licences. Vous pouvez poursuivre avec une autre équipe.' },
    ],
  },
  {
    id: 'ai', name: 'AI', path: '/ai-operations',
    title: 'L’intelligence artificielle au service de votre entreprise.',
    seoTitle: 'Automatisation IA et intégration en entreprise — AI | ByARMS',
    description: 'Automatisez vos processus métier ou intégrez l’IA à vos logiciels. AI Automation : 1 000 à 7 900 € HT. AI Integration : 2 000 à 14 900 € HT.',
    audience: 'Dirigeants de PME, responsables des opérations et CTO disposant déjà de logiciels, de données ou de processus métier à améliorer.',
    result: 'Automatisez vos opérations. Augmentez les capacités de vos systèmes. Concentrez vos équipes sur ce qui crée de la valeur.',
    problems: ['Réduire les ressaisies et les tâches administratives répétitives', 'Connecter les applications et synchroniser les données', 'Ajouter un assistant métier ou une recherche intelligente', 'Mesurer le temps de traitement, les erreurs et les exceptions'],
    plans: [
      { id: 'automation', name: 'AI Automation', price: '1 000 à 7 900 € HT', min: 1000, max: 7900,
        description: 'Automatiser un processus métier et relier vos outils pour diminuer les manipulations répétitives.',
        included: ['Compréhension du processus et des règles métier', 'Étude de faisabilité et cadrage des connexions', 'Réalisation des workflows et intégrations convenus', 'Tests, validation et déploiement selon le périmètre'],
        note: 'Exemples possibles : classification de documents, synchronisation CRM ou ERP, routage des demandes, notifications et traitements déclenchés par événements. Ces exemples ne sont pas tous inclus dans chaque projet.', cta: 'Étudier mon opportunité IA', contact: 'ai' },
      { id: 'integration', name: 'AI Integration', price: '2 000 à 14 900 € HT', min: 2000, max: 14900,
        description: 'Intégrer des fonctionnalités d’intelligence artificielle dans vos applications et systèmes existants.',
        included: ['Analyse du logiciel, des données et des accès', 'Cadrage du cas d’usage et des critères d’évaluation', 'Développement des fonctionnalités IA convenues', 'Intégration, tests et déploiement selon le périmètre'],
        note: 'Exemples possibles : assistant IA métier, recherche dans vos données, extraction documentaire, enrichissement ou fonctionnalités IA dans un SaaS. La profondeur de l’intégration est définie au contrat.', cta: 'Étudier mon intégration IA', contact: 'ai' },
    ],
    steps: [
      ['Comprendre le travail réel', 'Nous examinons le processus, les logiciels et la situation de départ avec les personnes qui les utilisent.'],
      ['Vérifier la faisabilité', 'Nous identifions les données accessibles, les connexions, les risques et les validations humaines nécessaires avant de chiffrer le périmètre.'],
      ['Réaliser et intégrer', 'Nous construisons l’automatisation ou la fonctionnalité IA et la connectons aux systèmes autorisés.'],
      ['Tester et mesurer', 'Vous validez sur des cas représentatifs. Le déploiement et la mesure des gains suivent le périmètre convenu ; aucun ROI n’est garanti.'],
    ],
    commitments: 'Les deux fourchettes sont indicatives ; les projets complexes peuvent les dépasser. Le contrat définit les livrables, les tests, les responsabilités, les garanties et les conditions de réception. Les engagements des contrats AI Operations déjà conclus, dont les 60 jours de stabilisation et la disposition de retard lorsqu’elles s’appliquent, restent inchangés. Ils ne sont pas transférés automatiquement à une nouvelle prestation de périmètre différent.',
    faq: [
      { q: 'Quelle différence entre AI Automation et AI Integration ?', a: 'AI Automation organise un processus et les échanges entre outils. AI Integration ajoute une capacité IA à un logiciel existant : assistant, recherche, analyse ou extraction. Un besoin peut combiner les deux ; le cadrage évite de facturer des périmètres qui se recouvrent.' },
      { q: 'Quels gains peut-on attendre ?', a: 'Nous cherchons des gains opérationnels mesurables : temps de traitement, taux d’erreurs, délai de réponse ou volume traité. La situation de départ et les critères de validation sont convenus avec vous. Le temps libéré n’est pas automatiquement une économie de trésorerie ; aucun retour sur investissement n’est garanti.' },
      { q: 'Faut-il utiliser l’IA pour chaque automatisation ?', a: 'Non. Des règles déterministes ou une connexion classique peuvent suffire. Nous choisissons la solution adaptée au problème métier et réservons l’IA aux tâches où elle apporte une valeur utile et évaluable.' },
      { q: 'Que couvrent les tarifs ?', a: 'AI Automation se situe à titre indicatif entre 1 000 et 7 900 € HT, AI Integration entre 2 000 et 14 900 € HT. Seuls les travaux convenus sont inclus. Les projets complexes sont chiffrés sur mesure. Les coûts des modèles, de l’hébergement, des licences et des services tiers sont distincts.' },
      { q: 'Comment garder la maîtrise des données et des décisions ?', a: 'Nous convenons des accès, fournisseurs et données autorisés. Les exceptions et décisions sensibles restent soumises aux validations humaines prévues. Les données sensibles ne sont pas transmises par défaut à un modèle externe. Les contrôles, plafonds de coûts et modalités d’exploitation sont précisés au contrat.' },
    ],
  },
  {
    id: 'care', name: 'Care', path: '/care',
    title: 'Votre application créée avec l’IA mérite des fondations fiables.',
    seoTitle: 'Audit et fiabilisation d’applications IA — Care | ByARMS',
    description: 'Audit de code généré par IA, Lovable ou Bolt, et fiabilisation de votre SaaS. Care Audit dès 2 000 € HT ; Care Remediation dès 4 900 € HT.',
    audience: 'Fondateurs et entreprises qui ont créé une application avec des outils d’IA ou de vibe coding et souhaitent préparer son exploitation professionnelle.',
    result: 'Vous avez construit votre application avec l’IA. Nous vous aidons à la fiabiliser : identifier les risques, prioriser les anomalies et corriger les problèmes retenus dans le périmètre de mission.',
    problems: ['Comprendre les risques avant de commercialiser votre SaaS', 'Faire vérifier les accès, les données et la configuration', 'Améliorer la maintenabilité d’un code généré par IA', 'Passer d’une application qui fonctionne à un socle mieux maîtrisé'],
    plans: [
      { id: 'audit', name: 'Care Audit', price: 'À partir de 2 000 € HT', min: 2000,
        description: 'Un audit technique et sécurité dont la profondeur est définie avec vous avant l’intervention.',
        included: ['Périmètre et accès autorisés définis au démarrage', 'Examen des axes techniques et de sécurité convenus', 'Constats documentés et niveaux de criticité', 'Recommandations de remédiation priorisées'],
        note: 'Axes possibles : architecture, qualité du code, authentification et autorisations, secrets, dépendances, données, risques de sécurité, tests, déploiement et configuration. Un audit ne certifie pas l’absence de vulnérabilités.', cta: 'Faire auditer mon application', contact: 'care' },
      { id: 'remediation', name: 'Care Remediation', price: 'À partir de 4 900 € HT', min: 4900,
        description: 'Corriger et fiabiliser les points retenus dans un périmètre de réalisation explicite.',
        included: ['Priorisation des corrections et critères d’acceptation', 'Correction des vulnérabilités et anomalies retenues', 'Refactoring ou renforcement des accès selon la mission', 'Tests des changements et préparation technique à la production'],
        note: 'Les travaux peuvent porter sur l’architecture, la maintenabilité ou les tests. Les corrections sont limitées au périmètre convenu : ni correction illimitée, ni garantie d’absence totale d’anomalies.', cta: 'Parler de la fiabilisation', contact: 'care' },
    ],
    steps: [
      ['Définir le périmètre', 'Vous présentez l’application, les accès disponibles et les enjeux d’exploitation. Nous convenons de la profondeur de revue et des limites autorisées.'],
      ['Examiner et documenter', 'Nous analysons les axes convenus et consignons les constats, leurs preuves et leur criticité.'],
      ['Décider des corrections', 'Vous recevez les recommandations et choisissez les problèmes à traiter. L’audit et la remédiation sont deux prestations distinctes.'],
      ['Corriger et vérifier', 'Si vous retenez la remédiation, nous réalisons les corrections acceptées, testons les changements et remettons les livrables prévus.'],
    ],
    commitments: 'Care porte uniquement sur les axes et corrections convenus. L’audit produit des constats et recommandations ; la remédiation produit des changements vérifiables. La profondeur de revue, les conditions de réception et les garanties applicables sont définies au contrat. Aucune certification de sécurité, absence totale de vulnérabilités ou correction illimitée n’est promise.',
    faq: [
      { q: 'Auditez-vous une application créée avec Lovable, Bolt ou d’autres outils IA ?', a: 'Oui, sous réserve de pouvoir accéder au code, aux environnements et aux configurations nécessaires, et de disposer de votre autorisation. L’outil utilisé ne détermine pas seul la qualité : nous examinons l’application et ses risques réels.' },
      { q: 'Quelle différence entre audit et remédiation ?', a: 'Care Audit identifie, documente et priorise les constats sur le périmètre convenu, à partir de 2 000 € HT. Care Remediation réalise les corrections sélectionnées, à partir de 4 900 € HT. Commander l’audit n’impose pas de nous confier les corrections.' },
      { q: 'Mon application sera-t-elle certifiée sécurisée ?', a: 'Non. Un audit dépend de sa profondeur, des accès et du contexte observé. Il ne constitue ni une certification ni une preuve d’absence totale de vulnérabilités. Les limites et risques résiduels sont documentés.' },
      { q: 'Les corrections sont-elles toutes incluses ?', a: 'Non. La remédiation porte sur les anomalies et améliorations acceptées dans le périmètre de mission. Une découverte supplémentaire fait l’objet d’un arbitrage et, si nécessaire, d’un chiffrage avant intervention.' },
      { q: 'Faut-il reconstruire toute mon application ?', a: 'Pas nécessairement. Le diagnostic permet de distinguer les corrections ciblées d’un chantier plus important. Nous expliquons les options avant engagement. Une refonte complète peut relever de Build ; des évolutions régulières peuvent relever de Build Subscription.' },
    ],
  },
]

export function category(id: CategoryId): Category {
  return CATEGORIES.find(c => c.id === id)!
}
