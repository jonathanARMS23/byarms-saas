# Audit et remédiation SEO et recherche IA — ByARMS

Date : 29 novembre 2026. Périmètre : site public, contenu, découverte et cohérence de marque. Ce rapport ne mesure ni positionnement Google, ni citations effectives dans ChatGPT, Claude ou Gemini. Search Console et Bing Webmaster Tools ne sont pas encore confirmés/configurés par le propriétaire. La consultation anonyme de PageSpeed a retourné HTTP 429 : aucune nouvelle mesure Lighthouse ou terrain n'est annoncée. Les rapports d'octobre sont historiques.

## Constats et corrections

- Les 18 pages du sitemap initial passaient les contrôles HTML. Cela ne prouve pas leur indexation (`before.json`).
- Le fichier `llms.txt` annonçait encore les anciennes offres, tarifs et durées. Il est maintenant généré depuis le catalogue des six offres, avec leurs contraintes et liens canoniques. Ce fichier est un complément documentaire, pas un prérequis ni une garantie de classement IA.
- HTTP servait une page complète sans redirection HTTPS. Le certificat de www était invalide. Ajout des alias www dans la configuration Coolify et des redirections permanentes vers https://byarms.com, avec conservation du chemin et des paramètres. Vérification du certificat requise après déploiement ; aucune désactivation TLS.
- Nouvelle page `/a-propos` : identité, distinction marque/société, fondateur et politique éditoriale. Aucun prix, témoignage ou certification inventé.
- Trois guides pratiques sourcés : audit d'applications IA/Lovable/Bolt, automatisation de processus, forfait ou abonnement. Les exemples sont explicitement illustratifs. Les cinq guides ont une attribution ByARMS, une date de révision visible et des données Article cohérentes. Les deux anciens guides ont été actualisés, notamment leurs comparaisons avec les assistants modernes.
- Sitemap de 22 pages, liens depuis les offres et le pied de page, données Organization/AboutPage et références LinkedIn vérifiées. Les pages privées conservent leurs exclusions et noindex.
- Les groupes de robots répètent les exclusions privées. La politique existante d'accès pour l'entraînement reste inchangée. Recherche, requêtes utilisateur et entraînement sont des fonctions distinctes ; Google-Extended couvre aussi certains usages Gemini hors Search.
- Les titres principaux ne dépendent plus d'une animation d'apparition. Aucun gain chiffré de performance n'est revendiqué.
- IndexNow : fichier de propriété public et script restreint aux URL publiques canoniques du sitemap. Soumission seulement après validation de production. Une réponse 200/202 signifie réception, pas indexation ni citation.

## Validation

`npm run lint`, `npm test` (13 tests), `npm run build` ; audit local de 22 pages, cinq articles, six agents simulés et catalogue sans erreurs (`local.json`). Smoke tests des offres, prix, FAQ, redirection Infinite, 404, noindex et parcours de contact. Les simulations de User-Agent ne prouvent pas le passage des robots réels. L'audit de production et le reçu IndexNow sont fournis séparément après publication.

## Configuration propriétaire à terminer

1. Créer/ouvrir Google Search Console avec le compte propriétaire et ajouter une propriété Domaine `byarms.com`. Copier la valeur TXT officielle de validation dans le DNS, puis valider. Ne pas inventer de valeur DNS. Envoyer `https://byarms.com/sitemap.xml`.
2. Créer/ouvrir Bing Webmaster Tools ; importer la propriété Google validée ou suivre sa méthode officielle de validation. Envoyer le même sitemap.
3. Inspecter l'accueil, les trois offres, À propos et les trois nouveaux guides. Demander l'indexation si les consoles le permettent ; consulter les motifs d'exclusion et les canoniques retenues.
4. Harmoniser le profil LinkedIn de l'entreprise : il affiche encore des messages MVP en quatre semaines et d'anciens tarifs. Brouillon dans `linkedin-draft.md`. Aucun message ni modification de profil n'a été publié.

## Mesure et autorité sur 90 jours

- J0–J7 : vérifier propriétés, sitemap, HTTPS/www et couverture. Aucun objectif de position arbitraire.
- J14 : examiner exploration, exclusions et premières impressions ; corriger les problèmes observés.
- J28 : établir une première fenêtre de 28 jours : impressions/clics, requêtes de marque et hors marque, pages d'entrée et demandes commerciales qualifiées. Consigner les limites d'attribution.
- J30–J90 : publier des retours de missions avec accord client et preuves vérifiables (contexte, méthode, résultat mesuré, limites). Développer des références éditoriales pertinentes et indépendantes, sans achat de liens ni mentions artificielles. Produire du contenu original répondant aux questions réellement observées.
- Répéter mensuellement le panel `search-panel.json` à contexte comparable dans les moteurs et les trois assistants, en notant date, modèle, langue, recherche web activée, réponse et URL citées. État initial : non mesuré, jamais assimilé à zéro. Les réponses personnalisées et variables ne constituent pas un classement stable.

## Exploitation et retour arrière

Publication par GitHub/main puis Coolify, application `i74nm0udwg9ifa4n4m3bas5f`. Configuration de domaines auparavant `http://byarms.com,https://byarms.com`, désormais complétée par les deux alias www ; DNS préexistant inchangé. Retour arrière : revert du commit applicatif puis redéploiement ; retirer les alias uniquement si nécessaire, ce qui rétablirait le défaut www. Aucun secret de compte ajouté. Le jeton IndexNow est une preuve publique prévue par son protocole.

## Références officielles

- Google, [optimisation pour les recherches IA](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) : les fondations SEO et l'utilité du contenu restent centrales ; pas de fichier spécial nécessaire pour apparaître dans ses fonctionnalités IA.
- [Robots OpenAI](https://developers.openai.com/api/docs/bots) : OAI-SearchBot, GPTBot et ChatGPT-User ont des fonctions distinctes.
- [Robots Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler).
- [Google-Extended](https://developers.google.com/crawling/docs/google-extended).
- [IndexNow](https://www.indexnow.org/documentation) ; [Bing AI Performance](https://www.bing.com/webmasters/help/ai-performance-9f8e7d6c).
- [OWASP ASVS](https://asvs.owasp.org/), [WSTG](https://owasp.org/projects/web-security-testing-guide), [NIST AI RMF](https://www.nist.gov/itl/ai-risk-management-framework), [instructions GitHub Copilot](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/add-custom-instructions/add-repository-instructions).
