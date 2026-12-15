# Awa Seyni Niass — Portfolio

**Data Analyst & AI/ML Engineer Enthusiast** · Master 2 Data & IA, ISM Dakar

🔗 **Site en ligne : https://portfolio-five-wine-99m04vsnn2.vercel.app/**

Portfolio bilingue (FR / EN), en mode clair et sombre, qui présente mes projets en data, machine learning et IA appliquée au Sénégal.

---

## Projets mis en avant

| Projet | En bref | Preuves |
|---|---|---|
| **Sama Garab** 🏆 | Suivi de traitement pour les patients sans smartphone : l’IA lit l’ordonnance, rappel vocal en wolof, réponse par touche 1 / 2, aidant prévenu. **Prix « Audace et Courage » — Banlieue Smart Genius 2026** (projet d’équipe). | Vidéo de démo, [application en ligne](https://sama-garab.vercel.app) |
| **DataFlow360** | Détection de fraude et scoring de crédit sur des transactions Mobile Money synthétiques. 5 modèles comparés, XGBoost retenu : **PR-AUC 0,942**, ROC-AUC 0,995 (fraude ≈ 2,5 %). Kafka, FastAPI, MLflow, SHAP, Docker. Projet d’équipe (4). | [Code](https://github.com/Awaniass26/Projet-Dataflow360), captures, courbes ROC / PR |
| **Tri des déchets** | CNN MobileNetV2 (transfer learning) sur 6 catégories, application Flask avec webcam : **84,1 % d’exactitude** sur 384 images de test. | [Code](https://github.com/Awaniass26/tri-dechets), capture, matrice de confusion |

Le site présente aussi des projets en FinTech (Xaalis Gateway, Go Pay, risques bancaires), BI (PinkData — Octobre Rose, qualité des données) et API.

## Stack du site

- **React 19** + **TypeScript** + **Vite**
- **Tailwind CSS 4** (variables de thème, mode sombre `data-theme`)
- **Motion** pour les animations (apparition au défilement, filtres)
- **Lucide** pour les icônes
- **Web3Forms** pour le formulaire de contact (sans serveur)
- Déploiement **Vercel**, redéployé à chaque `git push`

## Structure

```
src/
├── data.ts              # tout le contenu : projets, compétences, parcours, liens (FR + EN)
├── i18n.tsx             # bascule FR / EN
├── index.css            # thème (couleurs, polices)
└── components/
    ├── Hero.tsx         # accueil
    ├── SamaGarab.tsx    # étude de cas Sama Garab (vidéo, architecture, équipe)
    ├── AgriNova.tsx     # initiative AgriNova
    ├── Projects.tsx     # projets phares + grille compacte, filtres, visionneuse
    ├── Skills.tsx       # compétences (4 piliers + exploration R&D)
    ├── Journey.tsx      # parcours
    └── Contact.tsx      # formulaire Web3Forms
public/
├── projets/             # captures des projets (WebP)
├── sama-garab-demo.mp4  # démo vidéo
└── CV_Awa_Seyni_Niass.pdf
```

## Lancer en local

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # vérifie les types puis construit dist/
```

## Mettre à jour le contenu

Tout se passe dans `src/data.ts`, avec chaque texte en `fr` et `en` :
- **projet** : un objet dans `PROJECTS` (`top: true` pour une grande carte, `repo` pour le lien GitHub, `privateRepo` pour un dépôt privé) ;
- **capture** : un fichier WebP dans `public/projets/`, référencé par `fig` ;
- **CV** : remplacer `public/CV_Awa_Seyni_Niass.pdf` · **photo** : `public/photo.jpg`.

## Formulaire de contact

Les messages partent par [Web3Forms](https://web3forms.com) vers ma boîte mail. La clé d’accès est dans `src/components/Contact.tsx` : elle est publique par conception et ne permet que de m’envoyer un message. Pour en utiliser une autre, définir `VITE_WEB3FORMS_KEY` (voir `.env.example`) en local ou dans Vercel.

## Contact

- LinkedIn : [awa-seyni-niass](https://www.linkedin.com/in/awa-seyni-niass-6a64b8264/)
- GitHub : [Awaniass26](https://github.com/Awaniass26)
- Email : hawamaama002@gmail.com
