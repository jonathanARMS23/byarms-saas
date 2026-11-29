import { category, type CategoryId } from './offers'

export interface GuideSection {
  id: string
  title: string
  paragraphs?: string[]
  bullets?: string[]
  table?: { headers: string[]; rows: string[][] }
}
export interface Guide {
  slug: string
  title: string
  description: string
  summary: string
  category: CategoryId
  updated: string
  sections: GuideSection[]
  sources: { title: string; url: string; note: string }[]
}
const build = category('build')
const ai = category('ai')
const care = category('care')

export const NEW_GUIDES: Guide[] = [
  {
    slug: 'audit-application-ia-lovable-bolt',
    title: 'Auditer une application créée avec l’IA : que vérifier avant le lancement ?',
    description: 'Application Lovable, Bolt ou code assisté par IA : périmètre d’audit, contrôles d’accès, preuves attendues et priorisation des corrections avant lancement.',
    summary: 'Un audit d’application créée avec l’IA vérifie le code, la configuration et les parcours réellement accessibles, dans un périmètre autorisé. Il doit produire des constats reproductibles, leur criticité et des recommandations. Un écran fonctionnel ou un scan automatique ne démontre pas à lui seul que les données et les actions sont correctement protégées.',
    category: 'care', updated: '2026-11-29',
    sections: [
      { id: 'perimetre', title: 'Définir ce qui sera réellement audité', paragraphs: ['Commencez par l’inventaire : dépôt de code et branche, domaines, API, base de données, stockage de fichiers, authentification, paiements et services tiers. Précisez les environnements autorisés. La présence du code source ne suffit pas si les droits réels dans la base ou les réglages du déploiement restent invisibles.', 'Une application créée avec Lovable, Bolt, Cursor ou un autre outil s’examine à partir de ses composants et de ses usages. Le nom de l’outil ne permet pas de conclure qu’elle est sûre ou vulnérable.'], bullets: ['Identifier les rôles : visiteur, utilisateur connecté, administrateur et éventuels espaces clients distincts.', 'Lister les données sensibles et les actions irréversibles ou payantes.', 'Définir les comptes et données de test, les limites de charge et les opérations interdites.', 'Convenir de la profondeur de revue et des éléments qui resteront non vérifiés.'] },
      { id: 'controles', title: 'Six contrôles à demander avec une preuve vérifiable', table: { headers: ['Axe', 'Question concrète', 'Preuve attendue'], rows: [
        ['Autorisations', 'Un utilisateur peut-il accéder au dossier d’un autre en changeant son identifiant ?', 'Tests côté serveur entre deux comptes et, si applicable, deux espaces clients.'],
        ['Secrets', 'Une clé privilégiée apparaît-elle dans le navigateur ou l’historique du dépôt ?', 'Inventaire des secrets et vérification des fichiers servis, sans exposer les valeurs dans le rapport.'],
        ['Données', 'Les règles de lecture et d’écriture correspondent-elles aux rôles annoncés ?', 'Revue des politiques de base, des API et du stockage sur un jeu de données de test.'],
        ['Paiements et événements', 'Un événement peut-il être falsifié, rejoué ou traité deux fois ?', 'Tests de signature, de répétition et de traitement idempotent sur les flux retenus.'],
        ['Dépendances et configuration', 'Les composants et réglages exposent-ils un risque exploitable dans ce contexte ?', 'Versions inventoriées, analyse des alertes et justification de leur applicabilité.'],
        ['Déploiement et exploitation', 'Peut-on diagnostiquer une erreur et revenir à une version saine ?', 'Procédures vérifiées de déploiement, journalisation, sauvegarde et retour arrière selon le périmètre.'],
      ] } },
      { id: 'rapport', title: 'Ce qu’un rapport de constats doit permettre de décider', paragraphs: ['Une liste d’alertes sans contexte aide peu à arbitrer. Pour chaque constat, demandez le composant affecté, les conditions de reproduction, l’impact possible, la preuve, la recommandation et la limite du test. Une capture ou un extrait doit masquer les données et secrets inutiles.', 'La priorité dépend de l’exposition, des accès nécessaires et de l’impact métier. Une anomalie d’accès à des données d’un autre client ne se traite pas comme une amélioration de lisibilité du code. La criticité doit être motivée, pas déduite du seul nom d’un outil.'], bullets: ['Décision de lancement : points à corriger avant ouverture et risques résiduels à faire accepter explicitement.', 'Plan de remédiation : responsable, dépendances, critères de correction et test de non-régression.', 'Éléments non testés : accès manquants, systèmes tiers hors mission, scénarios non couverts.', 'Après correction : nouvelle vérification des constats retenus, sur la version réellement destinée à être livrée.'] },
      { id: 'exemple', title: 'Exemple de priorisation : un portail avec plusieurs clients', paragraphs: ['Exemple illustratif, sans référence à un projet client : un portail permet de télécharger une facture via son identifiant. Le test consiste à vérifier, avec des comptes autorisés et des données de test, que le serveur refuse l’accès à une facture appartenant à un autre espace. Masquer le bouton dans l’interface ne répond pas à cette question.', 'Si l’accès transversal est confirmé, les corrections peuvent concerner la requête serveur, les règles de base et les tests. Le critère de clôture est une vérification reproductible de l’isolation, et non la seule modification visuelle de la page.'] },
      { id: 'audit-remediation', title: 'Distinguer audit, correction et garantie', paragraphs: [`Chez ByARMS, Care Audit est proposé ${care.plans[0].price.toLowerCase()} et Care Remediation ${care.plans[1].price.toLowerCase()}. L’audit documente les constats ; la remédiation réalise les corrections sélectionnées. La profondeur, les livrables et les critères de réception sont définis avant engagement.`, 'L’OWASP ASVS propose un ensemble d’exigences de sécurité et le WSTG une démarche de tests. Les citer aide à définir une mission ; cela ne constitue ni une certification ByARMS ni une déclaration de couverture exhaustive. Un audit ne prouve jamais l’absence totale de vulnérabilités.'] },
    ],
    sources: [
      { title: 'OWASP Application Security Verification Standard', url: 'https://asvs.owasp.org/', note: 'Référentiel d’exigences pour préciser les contrôles techniques à examiner.' },
      { title: 'OWASP Web Security Testing Guide', url: 'https://owasp.org/projects/web-security-testing-guide', note: 'Guide de méthodes de test ; la couverture doit rester explicitement définie.' },
    ],
  },
  {
    slug: 'automatisation-ia-processus-metier',
    title: 'Automatisation IA : comment choisir un premier processus métier ?',
    description: 'Choisissez un premier projet d’automatisation IA : données, exceptions, mesure de départ, coûts et critères de validation. Grille de cadrage pour les PME.',
    summary: 'Un bon premier processus d’automatisation est fréquent, observable et limité, avec des données accessibles et des exceptions que l’on sait confier à une personne. Le choix doit partir du travail réel et d’une mesure de départ. L’IA n’est utile que si elle améliore une tâche que des règles ou une intégration classique ne traitent pas suffisamment bien.',
    category: 'ai', updated: '2026-11-29',
    sections: [
      { id: 'choisir', title: 'Partir d’un problème opérationnel, pas du modèle', paragraphs: ['Demandez aux opérateurs où ils ressaisissent, recherchent, classent et vérifient les mêmes informations. Décrivez une entrée, une sortie attendue et la personne responsable de la décision. « Mettre de l’IA dans le CRM » est trop large ; « préparer une fiche de demande à partir d’un email, puis la faire valider » peut être étudié.', 'Écartez du premier périmètre les processus dont personne ne sait expliquer les règles, ceux dont les données sont inaccessibles et ceux où une erreur ne peut pas être détectée ou reprise. Ce sont des points à clarifier avant réalisation, pas des raisons d’annoncer un gain théorique.'] },
      { id: 'grille', title: 'Une grille de sélection à remplir avec l’équipe', table: { headers: ['Critère', 'À renseigner', 'Signal de vigilance'], rows: [
        ['Fréquence', 'Nombre d’opérations et variations sur une période représentative.', 'Tâche rare ou volumes inconnus.'],
        ['Temps mobilisé', 'Temps de manipulation, d’attente et de correction séparés.', 'Estimation globale sans observation des opérateurs.'],
        ['Données et accès', 'Origines, formats, droits et API disponibles.', 'Données sensibles sans règles d’usage ou accès impossible.'],
        ['Exceptions', 'Cas qui doivent être refusés, vérifiés ou repris manuellement.', 'Personne responsable non identifiée.'],
        ['Qualité attendue', 'Résultat vérifiable et erreurs acceptables selon leur impact.', 'Un score moyen masque les cas les plus risqués.'],
        ['Exploitation', 'Suivi, coûts récurrents, arrêt et retour au mode manuel.', 'Aucun responsable après le déploiement.'],
      ] } },
      { id: 'regles-ou-ia', title: 'Choisir entre règles, automatisation et intégration IA', paragraphs: ['Une synchronisation entre deux API, un contrôle de champ ou une notification déclenchée par un statut peuvent relever d’une automatisation déterministe. Une extraction à partir de textes variés ou la préparation d’un résumé peut justifier l’étude d’un modèle IA. Dans les deux cas, les droits d’accès, erreurs et répétitions d’événements doivent être traités.', `AI Automation organise un processus et ses connexions : ${ai.plans[0].price}, à titre indicatif. AI Integration ajoute une capacité IA à une application existante : ${ai.plans[1].price}, à titre indicatif. Un besoin peut combiner les deux ; il faut alors éviter de chiffrer deux fois le même travail. Les projets complexes sont chiffrés sur mesure.`] },
      { id: 'mesurer', title: 'Mesurer un gain sans promettre un retour sur investissement', paragraphs: ['Mesurez la situation avant intervention sur des cas représentatifs, puis reprenez les mêmes indicateurs après. Le temps libéré ne se transforme pas automatiquement en économie de trésorerie : il peut surtout permettre de traiter davantage de dossiers ou d’améliorer les délais.', 'Exemple de calcul illustratif, pas résultat client : 200 opérations par mois, avec une hypothèse de 4 minutes de manipulation évitées par opération, représentent environ 13,3 heures de capacité par mois. Cette hypothèse doit être mesurée ; les reprises, la supervision et les coûts récurrents peuvent la réduire.'], bullets: ['Suivre la qualité sur les cas courants ET les exceptions, pas uniquement une moyenne.', 'Compter les corrections manuelles et les erreurs découvertes après traitement.', 'Intégrer coûts de modèle, licences, hébergement, intégration, formation et suivi.', 'Définir les cas où le système s’abstient et la procédure de retour au traitement manuel.'] },
      { id: 'cadrage', title: 'Le mini-cadrage à préparer avant une proposition', bullets: ['Un objectif : quel délai, quel volume ou quelle manipulation veut-on améliorer ?', 'Un échantillon autorisé : exemples courants, cas ambigus et cas à refuser.', 'Une cartographie courte : source, transformation, outil cible et validation humaine.', 'Des contraintes : données autorisées, fournisseurs, coûts, droits et exploitation.', 'Des critères d’acceptation : résultats attendus, erreurs à ne pas tolérer et méthode de comparaison.'], paragraphs: ['Le cadre NIST AI RMF fournit des repères pour organiser l’identification et la gestion des risques liés à l’IA. Il ne remplace pas le cadrage métier et ne certifie pas une solution. Chez ByARMS, les fournisseurs autorisés, les contrôles et la réception sont définis dans le périmètre de mission.'] },
    ],
    sources: [{ title: 'NIST AI Risk Management Framework', url: 'https://www.nist.gov/itl/ai-risk-management-framework', note: 'Cadre de gestion des risques IA, à adapter au contexte ; pas une preuve de ROI ni une certification de notre prestation.' }],
  },
  {
    slug: 'developpement-forfait-ou-abonnement',
    title: 'Développement au forfait ou par abonnement : comment choisir ?',
    description: 'Projet SaaS à créer ou produit à faire évoluer : comparez forfait et abonnement, périmètre, budget, livraison et propriété des livrables.',
    summary: 'Le forfait convient à un résultat de projet suffisamment défini pour convenir de livrables et d’une réception. L’abonnement organise des évolutions successives dont les priorités peuvent changer. Un backlog illimité ne représente pas une capacité infinie et ne garantit pas, à lui seul, la livraison complète d’un nouveau produit.',
    category: 'build', updated: '2026-11-29',
    sections: [
      { id: 'comparaison', title: 'Comparer les deux modalités sur les bons critères', table: { headers: ['Question', 'Projet au forfait', 'Développement par abonnement'], rows: [
        ['Qu’achète-t-on ?', 'Une réalisation définie par un périmètre et des critères de réception.', 'Un service de production continue, par demandes acceptées successivement.'],
        ['Comment prioriser ?', 'Priorités cadrées dans le projet ; changements soumis à arbitrage.', 'Priorités du backlog ajustées pour les demandes non commencées.'],
        ['Comment prévoir le délai ?', 'Jalons et calendrier contractuels adaptés au projet.', 'Estimation de chaque demande, sans nombre universel de livraisons mensuelles.'],
        ['Que signifie le budget ?', 'Prix convenu pour les livrables du périmètre retenu.', 'Coût par période ; coût total dépendant de la durée de collaboration.'],
        ['Que faut-il vérifier ?', 'Exclusions, validation, changements, garantie et transfert.', 'Séquentialité, admissibilité, blocages, validation, sortie et restitution.'],
      ] } },
      { id: 'produit-neuf', title: 'Vous devez créer un nouveau produit avec un objectif de lancement', paragraphs: ['Commencez par les utilisateurs et leur parcours essentiel, les dépendances, les contraintes d’exploitation et les critères qui permettront de recevoir le travail. Un projet au forfait est pertinent quand ce résultat peut être défini de façon suffisamment claire. La découverte d’une inconnue technique importante doit être traitée avant de figer un engagement irréaliste.', `Chez ByARMS, Build Complete couvre la création au forfait selon le périmètre convenu. La fourchette est de ${build.plans[0].price}, à titre indicatif ; elle n’est pas un plafond. Le calendrier dépend du projet. L’échéancier et les garanties applicables sont précisés au contrat.`, 'Un prototype aide à valider une intention, mais ne remplace pas les exigences de sécurité, de tests, de déploiement et d’exploitation d’un produit réellement utilisé. Comparez les devis sur ces livrables plutôt que sur le seul nombre d’écrans.'] },
      { id: 'produit-existant', title: 'Votre produit existe et les besoins arrivent progressivement', paragraphs: [`Build Subscription est proposé à ${build.plans[1].price}. Les demandes peuvent être ajoutées sans limite au backlog, mais une seule est active à la fois. Le diagnostic technique initial ADA est inclus ; il s’agit d’une prise en main, pas d’un audit exhaustif de sécurité.`, 'Exemple illustratif : améliorer un export, ajouter une intégration puis corriger un parcours. Ces demandes peuvent être qualifiées et traitées successivement. En revanche, « reconstruire tout le SaaS » n’est pas une petite demande parce qu’elle tient dans une seule phrase : un découpage ou un projet distinct peut être nécessaire.'] },
      { id: 'questions', title: 'Les questions à poser avant de choisir', bullets: ['Quel résultat sera considéré comme livré et qui le valide ?', 'Que se passe-t-il si le code existant ou les accès ne permettent pas d’intervenir ?', 'Comment une demande trop large est-elle découpée, estimée ou réorientée ?', 'Qui fournit les licences, l’hébergement et les consommations d’API ?', 'Comment sont traités les écarts au périmètre accepté et les découvertes supplémentaires ?', 'Que reçoit-on à la fin : code, documentation, accès, travaux en cours et droits d’utilisation ?'], paragraphs: ['Pour Build Subscription, les conditions existantes restent celles de l’offre : paiement en début de période, aucun engagement de durée minimale, résiliation ou suspension à la prochaine échéance selon les modalités contractuelles. La capacité non utilisée n’est pas automatiquement reportée. Le traitement des travaux en cours et la cession des droits sont précisés au contrat.'] },
      { id: 'autres-besoins', title: 'Quand choisir une autre mission plutôt qu’un abonnement ?', paragraphs: ['Si la question principale est la sécurité ou la fiabilité d’une application créée avec l’IA, un audit ciblé peut permettre de prioriser les risques avant des évolutions. Si le besoin est de transformer un processus métier ou d’ajouter une capacité IA, une mission AI peut définir un résultat plus adapté.', 'Le bon choix dépend du besoin et des inconnues, pas d’une préférence automatique pour le modèle récurrent. Les outils et méthodes propriétaires du prestataire ne sont pas nécessairement transférés : distinguez-les des livrables spécifiques et des composants tiers.'] },
    ],
    sources: [
      { title: 'Build : modalités et périmètres ByARMS', url: 'https://byarms.com/product-launch', note: 'Source des tarifs et modalités cités ; la proposition et le contrat déterminent les conditions applicables.' },
      { title: 'Engagements ByARMS', url: 'https://byarms.com/confiance', note: 'Code, données, validation, garanties historiques et limites.' },
    ],
  },
]

export const GUIDE_INDEX = [
  { slug: 'combien-coute-un-mvp-saas', title: 'Combien coûte un MVP SaaS ?', description: 'Budget, critères de devis et différence entre prototype et produit exploitable.', updated: '2026-11-29' },
  { slug: 'ai-engineering-os', title: 'Qu’est-ce qu’un AI Engineering OS ?', description: 'Le cadre de production ByARMS, ses composants et sa différence avec un assistant de code.', updated: '2026-11-29' },
  ...NEW_GUIDES,
]
