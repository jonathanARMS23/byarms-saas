# Refonte commerciale, audit SEO et marketing — 29 novembre 2026

## A. Périmètre et décisions

Base : `208dd95`. Next.js 16.3.5 App Router, React 19, TypeScript, CSS marketing existant, contenu français dans le dépôt, Prisma/PostgreSQL pour les demandes et les dossiers privés. Aucun système de traduction, analytics ou script publicitaire détecté dans le code actif. Polices système ; assets locaux, photo du fondateur d’environ 100 Ko, logo d’environ 12 Ko. Aucun service, domaine, dépendance ou schéma de base ajouté.

L’accueil, la navigation, le footer, les offres, le comparatif, le contact, les guides, les cas d’usage, ADA, les réalisations et la page d’engagement sont harmonisés. Le catalogue public est centralisé dans `lib/content/offers.ts` ; prix, cartes et Schema.org partagent cette source. Les FAQ visibles et structurées proviennent des mêmes données.

| Catégorie | Prestation | Tarif hors taxes |
|---|---|---|
| Build | Build Complete | 10 000 à 35 000 €, indicatif, projets complexes sur mesure |
| Build | Build Subscription | 1 900 €/mois |
| AI | AI Automation | 1 000 à 7 900 €, indicatif |
| AI | AI Integration | 2 000 à 14 900 €, indicatif |
| Care | Care Audit | À partir de 2 000 € |
| Care | Care Remediation | À partir de 4 900 € |

### Continuité SEO

- `/product-launch` est conservée pour Build, `/ai-operations` pour AI. Pas de nouvelles URL concurrentes `/build` et `/ai`.
- `/care` et `/offres` sont ajoutées et liées depuis la navigation, le footer et les contenus appropriés.
- `/infinite` redirige définitivement (308) vers `/product-launch#subscription`. Les paramètres de campagne sont conservés ; les liens internes vont directement à la destination.
- Guides et cas d’usage conservent leurs URL ; leurs tarifs et liens sont actualisés.
- Sans Search Console, aucun positionnement existant ni absence de risque de fluctuation SEO ne peut être affirmé. La conservation des URL vise à limiter les perturbations.

### Conditions préservées

La refonte est commerciale, sans modification des contrats signés ni des dossiers d’onboarding. Les identifiants et écrans privés `product` / `ai` restent compatibles avec les références historiques.

Les garanties historiques sont explicitement conservées selon les contrats applicables : réception sur critères convenus et validation écrite des jalons ; démonstration hebdomadaire des projets au forfait ; 60 jours de garantie corrective produit ou de stabilisation IA ; 10 % du prix non dus pour retard exclusivement imputable à ByARMS selon critères et exclusions. L’échéancier demandé est explicité lorsqu’il s’applique : 40 % signature, 30 % prototype fonctionnel, 20 % bêta, 10 % réception finale satisfaisante.

Infinite devient Build Subscription en gardant le diagnostic initial et sa synthèse inclus, aucun frais d’installation standard, une demande active, backlog illimité, paiement en début de période, absence d’engagement de durée minimale et sortie/suspension à la prochaine échéance selon contrat. La capacité inutilisée n’est pas reportée automatiquement. Aucun SLA, volume de livraison garanti ou développeur dédié ajouté. Les règles de correction, de blocage, de restitution et de cession restent contractuelles. Une prise en main initiale n’est pas présentée comme l’audit approfondi Care.

Les anciennes suites Product Evolution Partner / AI Continuous Improvement ne sont plus commercialisées comme des offres courantes. Les contrats historiques, dont les modalités tarifaires et engagements existants, ne sont pas réécrits. Les outils et composants préexistants, ADA et les licences tierces ne sont pas cédés automatiquement.

## B. Audit SEO réel

### État initial

Le crawl public de 17 URL du sitemap (`before.json`) ne révèle pas d’erreur sur les critères HTML contrôlés : pages accessibles, un H1, title/description/canonical présents et uniques, français, balises Open Graph et Twitter Card, JSON-LD parseable, images avec attribut alt, maillage entre pages. Cette conclusion limitée ne vaut pas audit complet d’accessibilité ou de performance.

Les problèmes se situent principalement dans la cohérence sémantique : Infinite absent du positionnement global et de l’image de partage, anciens prix répétés dans les guides et cas d’usage, Care absent, pas de page centrale des offres, qualification orientée budgets de 25 000 € et plus. Le sitemap utilisait la date de chaque génération comme date de modification pour toutes les pages.

### Corrections

- Métadonnées Build/AI/Care spécifiques, description globale et image Open Graph mises à jour ; image Twitter par défaut explicite.
- Canonical conservées sur les anciennes URL ; redirection permanente d’Infinite testée avec paramètres.
- Sitemap à 18 URL : ajout des deux nouvelles pages et retrait de la source redirigée. Suppression des dates de modification artificielles plutôt qu’invention d’une date par page.
- Graphe Service / Offer / PriceSpecification et FAQPage cohérent avec le contenu. Les fourchettes sont indiquées comme indicatives ; la mensualité n’est pas présentée comme un prix de projet.
- H1 unique, hiérarchie de sections, liens vers les prestations et leurs ancres, absence de page orpheline dans le crawl.
- Robots.txt existant conservé ; `X-Robots-Tag: noindex, nofollow` ajouté aux réponses admin, onboarding et API, en complément des métadonnées privées.
- Anciennes pages éditoriales actualisées, sans création de pages locales ni répétition artificielle des mots-clés.
- Corps de texte commercial porté à 16 px, labels lisibles, focus visible existant conservé, CTA d’au moins 48 px, retour à une colonne sur petits écrans, animations toujours désactivables.
- Aucun téléchargement de police, image lourde ou nouvelle dépendance ajouté. Aucune promesse chiffrée de performance.

### Stratégie sémantique

| URL | Intention | Mot-clé principal envisagé | Termes secondaires |
|---|---|---|---|
| `/` | Découvrir le partenaire et orienter le besoin | production numérique augmentée par IA | ingénierie logicielle, responsabilité technique |
| `/offres` | Comparer les prestations et prix ByARMS | offres ByARMS | tarifs, forfait, abonnement, Build AI Care |
| `/product-launch` | Confier la création ou l’évolution d’un produit | développement SaaS sur mesure | création application SaaS, application web et mobile, MVP startup, développement par abonnement |
| `/ai-operations` | Améliorer un processus ou logiciel existant | automatisation processus métier IA | intégration IA entreprise, workflow entreprise, IA dans logiciel existant |
| `/care` | Faire vérifier puis corriger une application IA | audit application IA | audit code généré par IA, sécurité vibe coding, application Lovable, Bolt, fiabilisation SaaS |
| `/diagnostic` | Prendre contact | contact ByARMS | parler de mon projet, audit, intégration IA |
| `/guides/combien-coute-un-mvp-saas` | S’informer sur un budget | coût MVP SaaS | critères devis, prix développement SaaS |
| `/cas-usage` et fiches | Comprendre les applications métier | cas d’usage automatisation IA | factures, emails clients, reporting |

Ce sont des intentions éditoriales, sans volumes ni difficulté validés. Une recherche exploratoire des résultats francophones a permis d’observer les vocabulaires SaaS/MVP et audit d’applications Lovable/Bolt, notamment [RLN](https://rln-consulting.com/services/developpement-saas) et [UnlockLive](https://www.unlocklive.com/fr/services/ai-app-technical-audit). Ce ne sont ni des données de marché ni des preuves de classement. Aucun chiffre ni promesse de ces tiers n’est repris dans le site.

### Mesures et limites

Le crawl local de 18 URL (`local.json`) ne détecte pas d’erreur sur ses critères. `marketing-audit.py` ne remplace pas Google Rich Results Test, un audit WCAG complet ou une exploration Search Console. Aucun accès Search Console, données de trafic, conversions, positions, volumes de recherche, PageSpeed Insights ou mesures terrain Core Web Vitals n’a été utilisé. Lighthouse n’est pas installé/exécuté : aucun score n’est annoncé. Les résultats HTTP/HTML et responsive sont des observations de tests, pas des gains de conversion mesurés.

Le build signale la convention Next.js `middleware` dépréciée au profit de `proxy`. Cette migration de l’authentification privée reste hors de cette refonte : pas de changement inutile du contrôle d’accès. Les contrôles actuels restent opérationnels.

## C. Diagnostic marketing avant/après

Évaluation qualitative d’ingénierie et de contenu, sans note de conversion inventée.

| Persona | Avant | Après et objections traitées |
|---|---|---|
| CEO startup | Forfait Product Launch unique à 34 900 €, peu de distinction entre projet complet et suite mensuelle ; anciennes suites à plusieurs tarifs dans les contenus | Build Complete : fourchette, périmètre et réception ; Build Subscription : évolution séquentielle et limites. Budget, propriété du code, accompagnement et choix du modèle explicités. |
| CEO PME | AI Operations à 29 900 € ; formulaire pouvant écarter un petit budget vers un Blueprint | AI Automation et AI Integration distincts, tarifs adaptés, exemples non contractuels, faisabilité, mesure et contrôle humain. Pas de promesse de ROI ; contact sans seuil éliminatoire. |
| Fondateur avec application IA | Aucun parcours commercial dédié ni différenciation diagnostic/audit/corrections | Care : audit documenté, criticités et recommandations, puis remédiation au périmètre accepté. Aucune certification, correction illimitée ou reconstruction imposée. CTA préselectionnant Care. |

Le hero dit qui nous accompagnons et ce que nous réalisons. La navigation et le comparatif montrent les trois catégories. Un seul formulaire remplace trois étapes ; budget facultatif ; pas de question obligatoire sur la taille, le sponsor ou la préparation. Les champs historiques non demandés sont marqués `unspecified`, sans inventer de réponses client. L’équipe lit chaque demande. Une réservation est facultative après envoi ; aucune démonstration n’est exigée. Erreurs d’envoi et consentement restent explicites, avec alternative email.

L’objectif qualitatif est une expérience claire et crédible pour les trois personas, à tester ensuite avec des prospects. Le niveau « 9/10 » n’est pas revendiqué comme un résultat observé. La prochaine validation utile est une série d’entretiens de compréhension et, si souhaité, une mesure de conversions respectant la confidentialité. Aucun tracker ajouté sans besoin établi. Les démonstrations, références et présentations techniques sont disponibles sur demande ; aucune preuve commerciale inventée.

## D. Contrôle qualité

- `npm run lint` : réussi.
- `npm run build` : réussi, pages commerciales statiques ; compilation TypeScript comprise.
- `npx tsc --noEmit` : réussi.
- `node --test tests/qualification.test.cjs tests/onboarding.test.cjs` : 10 tests réussis. Exécution ajoutée à la CI via `npm test`.
- `node tests/diagnostic-integration.cjs` : réussi, base locale uniquement. Validation origine/consentement, données invalides, piège antispam, enregistrement des quatre nouveaux parcours et compatibilité `product`. Toutes les lignes créées par le test sont nettoyées.
- Navigateur local : parcours Care, offre présélectionnée, formulaire envoyé et confirmation visible ; ligne de test nettoyée. Capture `form-mobile.png`.
- `node tests/marketing-routes.cjs` : réussi ; tarifs, Service/FAQ visibles et structurés, redirection 308 avec paramètres, 404, non-indexation privée et URL de contact.
- `python3 tests/marketing-audit.py --base http://127.0.0.1:3102 --output docs/audits/2026-11-29/local.json --strict` : 18 pages, zéro erreur selon les critères contrôlés.
- Navigateur : accueil, offres, Build, AI, Care et contact à 390, 768 et 1440 px ; absence de débordement horizontal observée pour ces 18 combinaisons (`responsive.json`). Contrôle visuel desktop, tablette et mobile. Ce n’est pas un test sur appareils physiques.
- Pas de migration, modification du stockage, rotation d’identifiants ni soumission de faux prospects en production.

## E. Déploiement

Circuit existant conservé : push sur `main`, webhook Coolify, build Docker, démarrage et contrôle de santé. La CI GitHub exécute génération Prisma, lint, tests et build. Le déclenchement API Coolify est facultatif lorsque le webhook existant est utilisé. Aucune nouvelle infrastructure.

Le statut Coolify et le commit réellement déployé doivent être vérifiés avant d’annoncer une publication réussie. Le compte rendu final de livraison précise le commit, le statut et les contrôles HTTP publics réalisés après la fin du déploiement. Les tests d’écriture restent locaux ; les contrôles publics sont en lecture seule.
