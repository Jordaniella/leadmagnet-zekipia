# Zekipia — Site de vente et lead magnets

Site Next.js en français :

- `/` : site de vente (pubs Ads, vidéos IA, tunnels automatisés, 45 Outils Pépites)
- `/mentions-legales`, `/cgv`, `/confidentialite` : pages légales à compléter

## Modifier le contenu

Textes, prix, liens de paiement, réseaux sociaux, vidéos et FAQ : `src/features/site/data/site.ts`.
Tout ce qui manque s’affiche surligné entre [crochets] sur le site.

Les visuels 3D fixes sont dans `public/visuels`. La scène animée du haut de page est dans `src/features/site/three/heroScene.ts`, et le logo vectorisé dans `src/features/site/data/logo.ts`.

Pour recevoir les contacts du formulaire, définir `LEADS_WEBHOOK_URL` (Make, Zapier, n8n...) dans `.env.local` et chez l’hébergeur. Sans elle, le formulaire renvoie une erreur en production.

## Stack

- Next.js + React
- TypeScript
- Redux Toolkit / React Redux
- Tailwind CSS
- Framer Motion
- Lucide React

## Lancer en local

```bash
npm install
npm run dev
```

Puis ouvrez [http://localhost:3000](http://localhost:3000).

## Vérifications

```bash
npm run typecheck
npm run lint
npm run build
```

## Structure

```text
src/
  app/                     Pages Next.js, layout, providers Redux, styles globaux
  components/ui/           Composants UI réutilisables premium
  features/site/           Site de vente : composants et contenu
  features/quiz/           Ancien diagnostic IA, retiré du site (code conservé, aucune page ne l’utilise)
    components/            Landing, quiz, capture lead, résultats
    data/                  Contenu exact du quiz et bandes de scoring
    lib/                   Types et logique de scoring
    store/                 Redux slice, store et hooks typés
```

## Intégrations futures

La capture lead du quiz stocke temporairement les données en `localStorage`. Le point de branchement API / webhook / CRM est isolé dans `persistLeadLocally` (`src/features/quiz/components/LeadCapture.tsx`). La route `POST /api/leads`, utilisée par le site de vente, peut servir de point d’entrée.
