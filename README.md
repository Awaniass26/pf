# Portfolio — Awa Niass (Data & IA)

React 19 · TypeScript · Vite · Tailwind CSS 4 · Motion · Lucide. Bilingue FR/EN, mode clair/sombre.

## Lancer en local
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # vérifie les types puis construit dist/
```

## Mettre à jour le contenu
Tout le contenu est dans `src/data.ts` (projets, compétences, parcours, liens) avec les textes FR/EN.
- **Ajouter un lien GitHub à un projet** : ajoute `repo: 'https://github.com/Awaniass26/…'`.
- **Changer un statut** : `status: 'done' | 'progress' | 'experimental'` (à confirmer pour chaque projet).
- **CV** : remplace `public/CV_Awa_Seyni_Niass.pdf` · **Photo** : `public/photo.jpg`.
- Le cas Sama Garab est dans `src/components/SamaGarab.tsx`.

## Déployer (GitHub + Vercel)
Le code est sur https://github.com/Awaniass26/pf (branche `master`).
```bash
npm run build                 # vérifie avant de pousser
git add . && git commit -m "…"
git push origin master
```
Sur vercel.com : *Add New → Project → importer `Awaniass26/pf`* (Vite détecté, `vercel.json` fourni) → *Deploy*. Chaque `git push` redéploie ensuite automatiquement. `dist/` n’est pas versionné : Vercel le reconstruit.
Ensuite, remplace `REMPLACE-MOI.vercel.app` dans `public/robots.txt` et `public/sitemap.xml` par l’URL réelle, et pousse.

## Formulaire de contact
Envoi direct via **Web3Forms** (gratuit, sans serveur) :
1. Sur https://web3forms.com, saisis ton adresse email : tu reçois une *Access Key* (clé publique, prévue pour être côté navigateur).
2. En local : copie `.env.example` en `.env.local` et renseigne `VITE_WEB3FORMS_KEY=ta-clé`.
3. Sur Vercel : *Settings → Environment Variables* → `VITE_WEB3FORMS_KEY`, puis redéploie.

Sans clé, le formulaire retombe sur l’ouverture du client mail (mailto) ; un bouton « Copier » l’adresse est toujours affiché.
