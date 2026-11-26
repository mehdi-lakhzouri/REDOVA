# REDOVA — Sidebar du dashboard

Implémentation du 1er novembre 2026, limitée à la sidebar et à un shell minimal. La référence est `ChatGPT Image Nov 1, 2026, 09_30_27 PM.png` : fond charbon, logo officiel, navigation verticale, accent actif rouge, badge Findings et carte robot en bas. Le contenu central reste un placeholder neutre ; aucun KPI, tableau, graphique ou bandeau supérieur n’a été ajouté.

Captures de la version de production, avec session et appartenance simulées dans les tests : [dépliée](sidebar-expanded.png), [repliée](sidebar-collapsed.png), [tooltip](sidebar-tooltip.png), [mobile](sidebar-mobile.png).

## Accès et périmètre

`/dashboard` affiche le nouveau shell dans le parcours connecté existant. Le layout d’application conserve `SessionGuard` et la synchronisation d’avatar déjà présents. `WorkspaceHome` conserve ses lectures et sa sélection d’organisation ; un slot `children` lui permet de rendre le shell après ces contrôles. Les comptes sans organisation continuent l’onboarding existant.

Les destinations de navigation sont des placeholders :

| Libellé | Route | Icône Lucide |
| --- | --- | --- |
| Dashboard | `/dashboard` | `LayoutDashboard` |
| AI Agents | `/dashboard/agents` | `Bot` |
| Assessments | `/dashboard/assessments` | `ShieldCheck` |
| Findings | `/dashboard/findings` | `FileWarning` |
| Labs | `/dashboard/labs` | `FlaskConical` |
| Reports | `/dashboard/reports` | `ChartNoAxesColumn` |
| Settings | `/dashboard/settings` | `Settings` |

Le CTA « New Assessment » mène à `/dashboard/assessments/new`, également neutre. Un chemin inconnu n’implémente aucune fonctionnalité et retourne l’état introuvable. La création d’une autre organisation reste accessible à l’adresse existante `/onboarding?new=1` ; sa gestion dans Settings appartient à une prochaine étape.

Le badge **12** est la valeur de maquette injectée dans le layout, pour reproduire la référence. `DashboardShell` et `AppSidebar` acceptent `findingsCount` : le branchement à une donnée réelle est prévu sans appel API ajouté à cette livraison. Les valeurs absentes, nulles au sens fonctionnel (zéro) ou invalides n’affichent pas de badge ; les grandes valeurs s’affichent `99+` tout en conservant le nombre dans le nom accessible.

## Composition

| Composant | Responsabilité |
| --- | --- |
| `DashboardShell` | Provider Sidebar/Tooltip, largeurs, thème sombre local, lien d’évitement, contenu et déclencheur mobile |
| `AppSidebar` | Assemblage de l’en-tête, navigation, promotion et toggle |
| `SidebarBrand` existant | Logo complet ou emblème selon l’état ; apparence sombre explicite dans ce shell |
| `SidebarNavigation` | Détection du chemin avec `usePathname` et rendu de la configuration |
| `SidebarNavItem` | Lien, icône, état actif, nom accessible, badge et tooltip |
| `SidebarToggle` | Contrôle desktop ou mobile avec libellé et `aria-expanded` |
| `SidebarPromoCard` | Illustration, contenu et CTA ; version compacte lorsque repliée |
| `DashboardPlaceholder` | Surface centrale neutre des pages de démonstration |

La configuration typée est dans `apps/web/config/dashboard-navigation.ts`. Les liens et les titres des destinations neutres en sont dérivés. La détection active respecte les limites de segments : Assessments reste actif sur sa page `/new`, alors que Dashboard ne reste pas actif sur toutes les sous-pages.

Les primitives Rhea/Base UI existantes sont réutilisées : `SidebarProvider`, `Sidebar`, `SidebarMenuButton`, `SidebarInset`, `Sheet` et `Tooltip`. Aucune bibliothèque ni dépendance supplémentaire. Les ajustements du primitive Sidebar transmettent les classes/attributs au véritable panneau mobile et rendent la persistance facultative en cas de stockage bloqué. Le raccourci Ctrl/Cmd+B existant ignore maintenant les champs éditables.

## États, responsive et accessibilité

- Desktop déplié : **245 px** ; replié : **72 px**. Icônes Lucide de 22 px, trait 1,75, espacements réguliers et indicateur actif conservé.
- La préférence utilise le cookie local `sidebar_state` du primitive existant, valable sept jours, `SameSite=Lax` et `Secure` sous HTTPS. Le layout serveur le lit avec `cookies()` sous Suspense, puis fournit le même état initial au client. Cela évite de charger un état déplié avant de relire une préférence repliée dans un effet.
- Les états desktop et mobile sont indépendants. Sous 768 px, le drawer conserve les libellés complets, le focus modal, la fermeture par Échap, un bouton de fermeture explicite et la fermeture après navigation. Il restaure le focus au déclencheur.
- La navigation utilise des liens dans un élément `nav`, sans détourner le rôle ARIA de menu applicatif. Tab et Entrée suivent les conventions natives. L’élément actif expose `aria-current="page"` ; les toggles sont nommés et exposent leur état.
- Les tooltips sont disponibles au survol **et** au focus clavier en mode replié. Les liens gardent toujours leur nom accessible. Base UI 1.9 utilise des tooltips visuels sans rôle `tooltip` automatique et recommande de nommer explicitement le déclencheur : voir ses [usage guidelines](https://base-ui.com/react/components/tooltip#usage-guidelines).
- Le badge replié est placé au-dessus du coin droit, sans intersection avec l’icône. La carte promotionnelle devient un CTA compact avec son propre tooltip.
- Les transitions normales durent 200 ms ; la préférence `prefers-reduced-motion` supprime les transitions du panneau, des liens et des tooltips. Le backdrop du drawer respecte également cette préférence.
- Sur les écrans peu hauts, l’illustration se compacte et le corps de sidebar peut défiler ; les liens et le contrôle de fermeture restent accessibles. Les focus sont visibles et un lien d’évitement cible le contenu principal.

Le thème sombre est limité au shell et au panneau mobile, avec les tokens existants. Le thème global et les pages d’authentification n’ont pas été redessinés. Le CTA conserve le contraste de texte prévu par les tokens de marque du thème sombre.

## Assets

Le logo vient des fichiers officiels sous `apps/web/public/brand`, sans recréation ni nouvelle police. L’image de promotion est un dérivé de l’illustration existante `apps/web/public/images/auth/reset-security-background.webp` : zone source `left=0, top=620, width=430, height=320`, export WebP 480 × 358 dans `apps/web/public/images/dashboard/sidebar-promo-robot.webp`. Aucun élément du dashboard de la capture n’est utilisé comme fond et aucune nouvelle génération d’image n’était nécessaire.

Les détails propres à ce composant restent dans `components/layout/dashboard-sidebar.module.css`, avec les tokens REDOVA pour les couleurs. Geist reste la police du produit.

## Validation

Lint, TypeScript, build Next et les 60 tests unitaires frontend passent. Les 14 scénarios Playwright passent, dont cinq tests spécifiques à la sidebar :

1. Largeurs 245/72, contenu promotionnel, badge séparé et persistance après rechargement.
2. Tooltips souris/clavier, nom accessible et route enfant active.
3. Drawer mobile, Échap, focus restauré, fermeture après navigation et préférence desktop conservée.
4. Sept destinations neutres et absence de débordement horizontal à 320, 390, 768, 1280 et 1920 px, dont des hauteurs de 600 px.
5. Réduction des mouvements et focus clavier visible.

Les captures ont été comparées à la référence et affinées : alignement des libellés, teinte des éléments inactifs, placement de la carte et état replié. Les contrôles s’exécutent sur `next start`, avec API de session/organisation interceptées ; aucune nouvelle API, authentification ou fonctionnalité backend n’a été créée. Aucune erreur d’exécution ou d’hydratation observée sur le parcours contrôlé.

```sh
pnpm --filter @redova/web lint
pnpm --filter @redova/web typecheck
pnpm --filter @redova/web test
pnpm --filter @redova/web build
pnpm --filter @redova/web test:e2e
```

Les tests navigateur peuvent réutiliser un serveur avec `PLAYWRIGHT_BASE_URL`. Sur Windows, `PLAYWRIGHT_CHANNEL=msedge` utilise Edge installé. Sinon, installer le navigateur Chromium de Playwright.
