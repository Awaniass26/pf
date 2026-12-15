import type { Bi } from './i18n'
export const LINKS = {
  email: 'hawamaama002@gmail.com',
  github: 'https://github.com/Awaniass26',
  linkedin: 'https://www.linkedin.com/in/awa-seyni-niass-6a64b8264/',
  cv: '/CV_Awa_Seyni_Niass.pdf',
}
export type Status = 'done' | 'progress' | 'experimental'
export type Cat = 'ml' | 'bi' | 'fintech' | 'dev'
export interface Figure { src: string; alt: Bi; caption: Bi; shot?: boolean } // shot : capture d’écran (remplit le cadre)
export interface Project {
  id: string; name: string; status: Status; cat: Cat; desc: Bi; tech: string[]
  repo?: string          // lien GitHub public
  privateRepo?: boolean  // code privé : affiche « code privé, sur demande »
  top?: boolean          // « Top 4 » : grande carte détaillée (bento)
  fig?: Figure           // vraie figure issue du projet (dans public/projets/)
  more?: Figure[]        // figures supplémentaires (ouvertes dans la visionneuse)
  flow?: Bi              // schéma d’architecture simplifié (texte)
  metrics?: { v: string; l: Bi }[]           // indicateurs clés (vérifiés)
  links?: { href: string; label: Bi }[]      // démo, étude de cas…
}
const GH = 'https://github.com/Awaniass26/'
export const PROJECTS: Project[] = [
  { id: 'samagarab', name: 'Sama Garab', status: 'done', cat: 'ml', top: true, privateRepo: true,
    tech: ['IA · ordonnance', 'Wolof', 'Supabase', 'Twilio', 'Assistant vocal'],
    desc: { fr: 'Prix « Audace et Courage » — Banlieue Smart Genius 2026. Suivi de traitement pensé pour ceux qui n’ont pas de smartphone : l’IA lit l’ordonnance, le patient reçoit un appel en wolof et répond d’une touche, l’aidant est prévenu. Projet d’équipe (4).', en: '“Audace et Courage” Award — Banlieue Smart Genius 2026. Treatment follow-up designed for people without a smartphone: AI reads the prescription, the patient gets a call in Wolof and answers with one key, the caregiver is notified. Team project (4).' },
    fig: { src: '/sama-garab-poster.webp', alt: { fr: 'Écran d’accueil de Sama Garab', en: 'Sama Garab welcome screen' }, caption: { fr: 'Image de la démonstration vidéo de Sama Garab.', en: 'Frame from the Sama Garab demo video.' }, shot: true },
    metrics: [{ v: '0', l: { fr: 'smartphone requis côté patient', en: 'smartphone needed by the patient' } }, { v: '1', l: { fr: 'touche : 1 = waaw, 2 = déedéet', en: 'key: 1 = waaw, 2 = déedéet' } }, { v: '🏆', l: { fr: 'Prix Audace et Courage', en: 'Audace et Courage Award' } }],
    links: [{ href: '#samagarab', label: { fr: 'Voir l’étude de cas et la démo', en: 'See the case study and demo' } }, { href: 'https://sama-garab.vercel.app', label: { fr: 'Essayer l’application', en: 'Try the app' } }] },
  { id: 'dataflow', name: 'DataFlow360', status: 'done', cat: 'fintech', top: true, repo: GH + 'Projet-Dataflow360',
    tech: ['Python', 'XGBoost', 'Scikit-learn', 'SMOTE', 'SHAP', 'FastAPI', 'PostgreSQL', 'Kafka', 'MLflow', 'React', 'Docker'],
    desc: { fr: 'Détection de fraude et scoring de crédit alternatif sur des transactions Mobile Money synthétiques (plateforme SenTerangaSafe). Cinq modèles comparés (régression logistique, Random Forest, XGBoost, avec SMOTE ou sous-échantillonnage) ; XGBoost retenu, expliqué par SHAP et suivi dans MLflow. Un outil d’aide à la décision, jamais une décision automatique.', en: 'Fraud detection and alternative credit scoring on synthetic Mobile Money transactions (SenTerangaSafe platform). Five models compared (logistic regression, Random Forest, XGBoost, with SMOTE or undersampling); XGBoost selected, explained with SHAP and tracked in MLflow. A decision-support tool, never an automated decision.' },
    fig: { src: '/projets/dataflow-dashboard.webp', alt: { fr: 'Tableau de bord décisionnel SenTerangaSafe : score crédit moyen, clients à risque, alertes fraude', en: 'SenTerangaSafe decision dashboard: average credit score, high-risk clients, fraud alerts' }, caption: { fr: 'Capture de l’interface React lancée en local avec Docker (données synthétiques : 500 clients, 24 000 transactions scorées).', en: 'Screenshot of the React interface running locally with Docker (synthetic data: 500 clients, 24,000 scored transactions).' }, shot: true },
    more: [{ src: '/projets/dataflow-courbes.webp', alt: { fr: 'Courbes ROC et précision-rappel des 5 modèles de fraude', en: 'ROC and precision-recall curves of the 5 fraud models' }, caption: { fr: 'Comparaison des 5 modèles sur le jeu de test (données synthétiques, 2,5 % de fraudes) : XGBoost obtient la meilleure PR-AUC (0,942), la métrique la plus parlante quand la fraude est rare.', en: 'Comparison of the 5 models on the test set (synthetic data, 2.5% fraud): XGBoost gets the best PR-AUC (0.942), the most telling metric when fraud is rare.' } }, { src: '/projets/dataflow-shap.webp', alt: { fr: 'Graphique SHAP : impact de chaque variable sur le score de fraude', en: 'SHAP chart: impact of each feature on the fraud score' }, caption: { fr: 'Explicabilité SHAP du modèle de fraude : montant, nouveau destinataire et nouvel appareil pèsent le plus.', en: 'SHAP explainability of the fraud model: amount, new recipient and new device weigh the most.' } }],
    metrics: [{ v: '0,942', l: { fr: 'PR-AUC fraude (XGBoost)', en: 'fraud PR-AUC (XGBoost)' } }, { v: '0,995', l: { fr: 'ROC-AUC fraude', en: 'fraud ROC-AUC' } }, { v: '2,5 %', l: { fr: 'de fraudes : classe rare', en: 'fraud rate: rare class' } }],
    flow: { fr: 'Producteur → Kafka → consommateur fraude → API FastAPI\nPostgreSQL · MongoDB · Redis → tableau de bord React', en: 'Producer → Kafka → fraud consumer → FastAPI API\nPostgreSQL · MongoDB · Redis → React dashboard' } },
  { id: 'dechets', name: 'Tri des déchets par Deep Learning', status: 'done', cat: 'ml', top: true, repo: GH + 'tri-dechets',
    tech: ['CNN · MobileNetV2', 'Transfer learning', 'TensorFlow / Keras', 'Flask', 'OpenCV'],
    desc: { fr: 'CNN MobileNetV2 pré-entraîné sur ImageNet, ré-entraîné par transfer learning pour 6 catégories de déchets, avec application web et webcam en temps réel. Sous 70 % de confiance, l’application répond « incertain » au lieu de deviner.', en: 'MobileNetV2 CNN pre-trained on ImageNet, retrained by transfer learning for 6 waste categories, with a real-time web and webcam app. Below 70% confidence, the app answers “uncertain” instead of guessing.' },
    fig: { src: '/projets/dechets-app.webp', alt: { fr: 'Application de tri : une canette analysée, classée « métal » à 99 % de confiance', en: 'Sorting app: a can analysed, classified as “metal” with 99% confidence' }, caption: { fr: 'Application Flask lancée en local : une canette (photo libre de droits) reconnue comme « métal » → poubelle jaune.', en: 'Flask app running locally: a can (royalty-free photo) recognised as “metal” → yellow bin.' }, shot: true },
    more: [{ src: '/projets/dechets-confusion.webp', alt: { fr: 'Matrice de confusion du modèle de tri des déchets', en: 'Confusion matrix of the waste-sorting model' }, caption: { fr: 'Matrice de confusion : le verre et le plastique sont les classes les plus confondues.', en: 'Confusion matrix: glass and plastic are the most often confused classes.' } }],
    metrics: [{ v: '≈ 84 %', l: { fr: 'accuracy (jeu d’évaluation)', en: 'accuracy (evaluation set)' } }, { v: '384', l: { fr: 'images d’évaluation', en: 'evaluation images' } }, { v: '6', l: { fr: 'catégories', en: 'categories' } }] },
  { id: 'banque', name: 'Risques bancaires — Plateforme ML', status: 'done', cat: 'fintech', repo: GH + 'PLATEFORME-INTELLIGENTE-DE-GESTION-DES-RISQUES-BANCAIRES',
    tech: ['Scikit-learn', 'XGBoost', 'SHAP', 'imbalanced-learn', 'Streamlit'],
    desc: { fr: 'Cinq jeux financiers : scoring de défaut (ROC-AUC 0,78 sur Home Credit), détection de fraude, régression de pertes, segmentation client, interprétabilité SHAP et application Streamlit. Prototypes pédagogiques.', en: 'Five financial datasets: default scoring (ROC-AUC 0.78 on Home Credit), fraud detection, loss regression, customer segmentation, SHAP interpretability and a Streamlit app. Teaching prototypes.' },
    fig: { src: '/projets/banque-streamlit.webp', alt: { fr: 'Application Streamlit : formulaire de scoring de crédit et probabilité estimée', en: 'Streamlit app: credit-scoring form and estimated probability' }, caption: { fr: 'Application Streamlit lancée en local : scoring d’un profil fictif (démonstration pédagogique).', en: 'Streamlit app running locally: scoring a fictitious profile (teaching demo).' }, shot: true } },
  { id: 'xaalis', name: 'Xaalis Gateway', status: 'done', cat: 'fintech', privateRepo: true,
    tech: ['FastAPI', 'PostgreSQL', 'Redis', 'Alembic', 'GraphQL', 'SSE', 'Docker', 'CI'],
    desc: { fr: 'Passerelle de paiement mobile money multi-opérateurs : une API unique pour les marchands, routage vers trois opérateurs simulés, webhooks signés, grand livre en partie double, rapprochement des relevés et virements T+1 simulés.', en: 'Multi-operator mobile money payment gateway: one API for merchants, routing to three simulated operators, signed webhooks, double-entry ledger, statement reconciliation and simulated T+1 payouts.' },
    flow: { fr: 'Marchand → API FastAPI → routage → Go Pay · Teranga Money · Ndiaga Cash\nCallbacks signés → grand livre (PostgreSQL) → worker → webhooks marchand', en: 'Merchant → FastAPI API → routing → Go Pay · Teranga Money · Ndiaga Cash\nSigned callbacks → ledger (PostgreSQL) → worker → merchant webhooks' } },
  { id: 'gopay', name: 'Go Pay', status: 'done', cat: 'fintech', repo: GH + 'go-pay',
    tech: ['FastAPI', 'GraphQL', 'gRPC', 'WebSocket', 'JWT', 'React', 'TypeScript'],
    desc: { fr: 'Portefeuille mobile de démonstration : dépôts, transferts, paiements marchands. API REST, GraphQL et gRPC, notifications temps réel, rôles et modèle de scoring de fraude servi par FastAPI.', en: 'Demo mobile wallet: deposits, transfers, merchant payments. REST, GraphQL and gRPC APIs, real-time notifications, roles and a fraud-scoring model served by FastAPI.' },
    fig: { src: '/projets/gopay-dashboard.webp', alt: { fr: 'Tableau de bord du portefeuille Go Pay avec solde et activité récente', en: 'Go Pay wallet dashboard with balance and recent activity' }, caption: { fr: 'Capture de l’interface React lancée en local (données de démonstration).', en: 'Screenshot of the React interface running locally (demo data).' }, shot: true } },
  { id: 'rose', name: 'PinkData — Octobre Rose', status: 'done', cat: 'bi', tech: ['Power BI', 'Power Query', 'DAX', 'Python', 'Streamlit'],
    desc: { fr: 'Tableau de bord sur des données cliniques du cancer du sein (569 patientes) : taux de malignité, répartition bénin/malin, impact de la taille et de la texture des tumeurs, corrélation rayon/concavité, avec filtres interactifs.', en: 'Dashboard on clinical breast cancer data (569 patients): malignancy rate, benign/malignant split, impact of tumour size and texture, radius/concavity correlation, with interactive filters.' },
    fig: { src: '/projets/octobre-rose-dashboard.webp', alt: { fr: 'Tableau de bord Power BI PinkData Octobre Rose', en: 'PinkData Pink October Power BI dashboard' }, caption: { fr: 'Tableau de bord Power BI : 569 patientes, taux de malignité de 37,3 %.', en: 'Power BI dashboard: 569 patients, 37.3% malignancy rate.' } } },
  { id: 'realestate', name: 'ImmoAnalyse — Qualité des données immobilières', status: 'done', cat: 'bi', repo: GH + 'immo-analyse',
    tech: ['Python', 'Pandas', 'Pytest', 'Matplotlib'],
    desc: { fr: 'Chaîne reproductible sur des annonces synthétiques inspirées du Sénégal : cinq formats de sources, nettoyage, quarantaine des lignes bloquantes, doublons, rapports qualité et préparation pour le ML.', en: 'Reproducible pipeline on synthetic listings inspired by Senegal: five source formats, cleaning, quarantine of blocking rows, duplicates, quality reports and preparation for ML.' },
    fig: { src: '/projets/immo-prix-m2.webp', alt: { fr: 'Prix médian au m² par ville', en: 'Median price per m² by city' }, caption: { fr: 'Prix médian au m² par ville (données synthétiques).', en: 'Median price per m² by city (synthetic data).' } } },
  { id: 'eau', name: 'Dashboard Power BI — Eau potable', status: 'done', cat: 'bi', tech: ['Power BI', 'Power Query', 'DAX'],
    desc: { fr: 'Transformation et modélisation de données sur l’accès à l’eau potable, puis tableau de bord interactif avec indicateurs clés.', en: 'Data transformation and modelling on access to drinking water, then an interactive dashboard with key indicators.' } },
  { id: 'wine', name: 'Wine Sales Analysis', status: 'done', cat: 'bi', tech: ['Python', 'Pandas', 'Excel', 'SQLite'],
    desc: { fr: 'Nettoyage, analyse exploratoire, détection d’anomalies, analyse de Pareto et indicateurs de performance.', en: 'Cleaning, exploratory analysis, anomaly detection, Pareto analysis and performance indicators.' } },
  { id: 'dq-rh', name: 'Data Quality — Données RH', status: 'done', cat: 'bi', tech: ['Python', 'Excel'],
    desc: { fr: 'Valeurs manquantes, doublons, incohérences, contrôle des formats et règles métier, indicateurs de qualité.', en: 'Missing values, duplicates, inconsistencies, format checks and business rules, quality indicators.' } },
  { id: 'api', name: 'API de gestion d’étudiants', status: 'done', cat: 'dev', repo: GH + 'Projet-final-integrateur-framework-API-ODC', tech: ['FastAPI', 'Pydantic', 'PostgreSQL', 'psycopg'],
    desc: { fr: 'API REST avec modèles de validation Pydantic et base PostgreSQL pour gérer étudiants et devoirs.', en: 'REST API with Pydantic validation models and a PostgreSQL database to manage students and assignments.' } },
  { id: 'senhub', name: 'Sen Hub', status: 'experimental', cat: 'ml', tech: ['NLP'],
    desc: { fr: 'Exploration du NLP pour les langues africaines : wolof, pulaar, sérère.', en: 'Exploring NLP for African languages: Wolof, Pulaar, Serer.' } },

]
/** Compétences utilisées dans des projets livrés, en 4 piliers */
export const SKILLS: { title: Bi; items: string[] }[] = [
  { title: { fr: 'Data & BI', en: 'Data & BI' }, items: ['SQL', 'PostgreSQL', 'Pandas', 'NumPy', 'Power BI', 'DAX', 'Power Query', 'Excel', 'Data Quality', 'MCD/MLD · Merise'] },
  { title: { fr: 'Machine Learning & IA', en: 'Machine Learning & AI' }, items: ['Scikit-learn', 'XGBoost', 'SHAP', 'SMOTE', 'TensorFlow / Keras', 'Transfer learning', 'MLflow'] },
  { title: { fr: 'Développement & API', en: 'Development & API' }, items: ['Python', 'FastAPI', 'REST API', 'Pydantic', 'GraphQL', 'React / TypeScript', 'Streamlit', 'Flask'] },
  { title: { fr: 'Outils & déploiement', en: 'Tools & deployment' }, items: ['Docker', 'Git / GitHub', 'Linux', 'Kafka', 'Redis', 'Elasticsearch / Kibana'] },
]
/** Ce que j'explore (R&D) : pas encore éprouvé dans un projet livré */
export const EXPLORING: { name: string; note: Bi }[] = [
  { name: 'Agents IA', note: { fr: 'Assistants capables d’enchaîner des outils', en: 'Assistants that chain tools' } },
  { name: 'RAG', note: { fr: 'Réponses appuyées sur des documents', en: 'Document-grounded answers' } },
  { name: 'Deep Learning · PyTorch', note: { fr: 'Au-delà du transfer learning', en: 'Beyond transfer learning' } },
  { name: 'NLP langues africaines', note: { fr: 'Wolof, pulaar, sérère (Sen Hub)', en: 'Wolof, Pulaar, Serer (Sen Hub)' } },
  { name: 'Apache Airflow', note: { fr: 'Orchestration de pipelines', en: 'Pipeline orchestration' } },
]
export const JOURNEY: { when: Bi; where: string; what: Bi; now?: boolean }[] = [
  { when: { fr: 'Déc. 2026', en: 'Dec. 2026' }, where: 'Banlieue Smart Genius', what: { fr: 'Prix « Audace et Courage » avec Sama Garab (équipe de 4, catégorie Build & Ship)', en: '“Audace et Courage” Award with Sama Garab (team of 4, Build & Ship category)' } },
  { when: { fr: 'Depuis nov. 2025', en: 'Since Nov. 2025' }, where: 'ISM Dakar', what: { fr: 'Master 2 Data & Intelligence Artificielle · diplôme prévu en juillet 2027', en: 'Master’s (M2) in Data & Artificial Intelligence · expected July 2027' }, now: true },
  { when: { fr: 'Depuis fév. 2026', en: 'Since Feb. 2026' }, where: 'Sonatel Academy', what: { fr: 'Certification Développement Data (en cours)', en: 'Data Development certification (ongoing)' }, now: true },
  { when: { fr: 'En cours', en: 'Ongoing' }, where: 'Coursera', what: { fr: 'Certificat Google Data Analytics (en cours)', en: 'Google Data Analytics Certificate (ongoing)' }, now: true },
  { when: { fr: '2022 – 2025', en: '2022 – 2025' }, where: 'ISM Dakar', what: { fr: 'Licence en Conception et Développement de solutions digitales', en: 'Bachelor’s in Digital Solutions Design & Development' } },
  { when: { fr: 'Formation', en: 'Training' }, where: 'École 221', what: { fr: 'Formation en développement informatique', en: 'Software development training' } },
]
