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

## Déployer sur GitHub puis Vercel
```bash
git init && git add . && git commit -m "Portfolio initial"
git branch -M main
git remote add origin https://github.com/Awaniass26/portfolio.git   # dépôt créé sur github.com/new
git push -u origin main
```
Sur vercel.com : *Add New → Project → importer le dépôt* (Vite détecté, `vercel.json` fourni) → *Deploy*.
Ensuite, remplace `REMPLACE-MOI.vercel.app` dans `public/robots.txt` et `public/sitemap.xml` par ton URL réelle, et pousse.

## Formulaire de contact
Envoi direct via **Web3Forms** (gratuit, sans serveur) :
1. Sur https://web3forms.com, saisis ton adresse email : tu reçois une *Access Key* (clé publique, prévue pour être côté navigateur).
2. En local : copie `.env.example` en `.env.local` et renseigne `VITE_WEB3FORMS_KEY=ta-clé`.
3. Sur Vercel : *Settings → Environment Variables* → `VITE_WEB3FORMS_KEY`, puis redéploie.

Sans clé, le formulaire retombe sur l’ouverture du client mail (mailto) ; un bouton « Copier » l’adresse est toujours affiché.
