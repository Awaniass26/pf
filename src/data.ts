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
  id: string; name: string; status: Status; cat: Cat
  desc: Bi               // 1 à 2 phrases : le détail est dans le README du dépôt
  highlight?: Bi         // un seul résultat clé, vérifié
  tech: string[]         // logos et liens vers la doc : voir components/Tech.tsx
  repo?: string          // lien GitHub public
  privateRepo?: boolean  // code privé
  demo?: string          // application déployée
  caseStudy?: string     // ancre vers une étude de cas sur la page
  top?: boolean          // projet phare : carte avec capture
  fig?: Figure           // capture principale (dans public/projets/)
  more?: Figure[]        // visuels supplémentaires (visionneuse)
}
const GH = 'https://github.com/Awaniass26/'
export const PROJECTS: Project[] = [
  { id: 'samagarab', name: 'Sama Garab', status: 'done', cat: 'ml', top: true, privateRepo: true, demo: 'https://sama-garab.vercel.app', caseStudy: '#samagarab',
    tech: ['Supabase', 'Twilio', 'React / TypeScript', 'IA vocale'],
    highlight: { fr: 'Prix « Audace et Courage » · Banlieue Smart Genius 2026', en: '“Audace et Courage” Award · Banlieue Smart Genius 2026' },
    desc: { fr: 'Rappels de traitement par appel vocal en wolof pour les patients sans smartphone ; l’aidant est prévenu aussitôt. Projet d’équipe.', en: 'Treatment reminders by voice call in Wolof for patients without a smartphone; the caregiver is notified at once. Team project.' },
    fig: { src: '/sama-garab-poster.webp', alt: { fr: 'Écran d’accueil de Sama Garab', en: 'Sama Garab welcome screen' }, caption: { fr: 'Image de la démonstration vidéo de Sama Garab.', en: 'Frame from the Sama Garab demo video.' }, shot: true }, },
  { id: 'dataflow', name: 'DataFlow360', status: 'done', cat: 'fintech', top: true, repo: GH + 'Projet-Dataflow360',
    tech: ['Python', 'XGBoost', 'SHAP', 'FastAPI', 'Kafka', 'PostgreSQL', 'React', 'Docker', 'MLflow'],
    highlight: { fr: 'PR-AUC 0,942 en détection de fraude (XGBoost)', en: 'Fraud-detection PR-AUC 0.942 (XGBoost)' },
    desc: { fr: 'Détection de fraude et scoring de crédit sur des transactions Mobile Money, en temps réel avec Kafka et une API de scoring. Projet d’équipe.', en: 'Fraud detection and credit scoring on Mobile Money transactions, in real time with Kafka and a scoring API. Team project.' },
    fig: { src: '/projets/dataflow-dashboard.webp', alt: { fr: 'Tableau de bord décisionnel SenTerangaSafe : score crédit moyen, clients à risque, alertes fraude', en: 'SenTerangaSafe decision dashboard: average credit score, high-risk clients, fraud alerts' }, caption: { fr: 'Capture de l’interface React lancée en local avec Docker (données synthétiques : 500 clients, 24 000 transactions scorées).', en: 'Screenshot of the React interface running locally with Docker (synthetic data: 500 clients, 24,000 scored transactions).' }, shot: true },
    more: [{ src: '/projets/dataflow-courbes.webp', alt: { fr: 'Courbes ROC et précision-rappel des 5 modèles de fraude', en: 'ROC and precision-recall curves of the 5 fraud models' }, caption: { fr: 'Comparaison des 5 modèles sur le jeu de test (données synthétiques, 2,5 % de fraudes) : XGBoost obtient la meilleure PR-AUC (0,942), la métrique la plus parlante quand la fraude est rare.', en: 'Comparison of the 5 models on the test set (synthetic data, 2.5% fraud): XGBoost gets the best PR-AUC (0.942), the most telling metric when fraud is rare.' } }, { src: '/projets/dataflow-shap.webp', alt: { fr: 'Graphique SHAP : impact de chaque variable sur le score de fraude', en: 'SHAP chart: impact of each feature on the fraud score' }, caption: { fr: 'Explicabilité SHAP du modèle de fraude : montant, nouveau destinataire et nouvel appareil pèsent le plus.', en: 'SHAP explainability of the fraud model: amount, new recipient and new device weigh the most.' } }], },
  { id: 'dechets', name: 'Tri des déchets par Deep Learning', status: 'done', cat: 'ml', top: true, repo: GH + 'tri-dechets',
    tech: ['TensorFlow / Keras', 'Transfer learning', 'Flask', 'OpenCV'],
    highlight: { fr: '84,1 % d’exactitude sur le jeu de test', en: '84.1% test-set accuracy' },
    desc: { fr: 'Reconnaissance de 6 types de déchets par webcam, avec la poubelle à utiliser.', en: 'Recognises 6 types of waste from a webcam and suggests the right bin.' },
    fig: { src: '/projets/dechets-app.webp', alt: { fr: 'Application de tri : une canette analysée, classée « métal » à 99 % de confiance', en: 'Sorting app: a can analysed, classified as “metal” with 99% confidence' }, caption: { fr: 'Application Flask lancée en local : une canette (photo libre de droits) reconnue comme « métal » → poubelle jaune.', en: 'Flask app running locally: a can (royalty-free photo) recognised as “metal” → yellow bin.' }, shot: true },
    more: [{ src: '/projets/dechets-confusion.webp', alt: { fr: 'Matrice de confusion du modèle de tri des déchets', en: 'Confusion matrix of the waste-sorting model' }, caption: { fr: 'Matrice de confusion : le verre et le plastique sont les classes les plus confondues.', en: 'Confusion matrix: glass and plastic are the most often confused classes.' } }] },
  { id: 'banque', name: 'Risques bancaires — Plateforme ML', status: 'done', cat: 'fintech', repo: GH + 'PLATEFORME-INTELLIGENTE-DE-GESTION-DES-RISQUES-BANCAIRES',
    tech: ['Scikit-learn', 'XGBoost', 'SHAP', 'Streamlit'],
    highlight: { fr: 'ROC-AUC 0,78 sur Home Credit', en: 'ROC-AUC 0.78 on Home Credit' },
    desc: { fr: 'Cinq problèmes de risque bancaire (défaut de crédit, fraude, pertes, segmentation), avec une démo Streamlit.', en: 'Five banking-risk problems (credit default, fraud, losses, segmentation), with a Streamlit demo.' },
    fig: { src: '/projets/banque-streamlit.webp', alt: { fr: 'Application Streamlit : formulaire de scoring de crédit et probabilité estimée', en: 'Streamlit app: credit-scoring form and estimated probability' }, caption: { fr: 'Application Streamlit lancée en local : scoring d’un profil fictif (démonstration pédagogique).', en: 'Streamlit app running locally: scoring a fictitious profile (teaching demo).' }, shot: true } },
  { id: 'xaalis', name: 'Xaalis Gateway', status: 'done', cat: 'fintech', privateRepo: true,
    tech: ['FastAPI', 'PostgreSQL', 'Redis', 'GraphQL', 'Docker'],
    desc: { fr: 'Passerelle de paiement Mobile Money multi-opérateurs : une API unique pour les marchands, webhooks signés, grand livre comptable.', en: 'Multi-operator Mobile Money payment gateway: one API for merchants, signed webhooks, accounting ledger.' }, },
  { id: 'gopay', name: 'Go Pay', status: 'done', cat: 'fintech', repo: GH + 'go-pay',
    tech: ['FastAPI', 'GraphQL', 'React', 'TypeScript'],
    desc: { fr: 'Portefeuille mobile de démonstration : dépôts, transferts et paiements marchands, avec API REST, GraphQL et gRPC.', en: 'Demo mobile wallet: deposits, transfers and merchant payments, with REST, GraphQL and gRPC APIs.' },
    fig: { src: '/projets/gopay-dashboard.webp', alt: { fr: 'Tableau de bord du portefeuille Go Pay avec solde et activité récente', en: 'Go Pay wallet dashboard with balance and recent activity' }, caption: { fr: 'Capture de l’interface React lancée en local (données de démonstration).', en: 'Screenshot of the React interface running locally (demo data).' }, shot: true } },
  { id: 'rose', name: 'PinkData — Octobre Rose', status: 'done', cat: 'bi', tech: ['Power BI', 'Power Query', 'DAX', 'Python', 'Streamlit'],
    highlight: { fr: '569 patientes analysées', en: '569 patients analysed' },
    desc: { fr: 'Tableau de bord Power BI sur des données cliniques du cancer du sein : taux de malignité et facteurs liés aux tumeurs.', en: 'Power BI dashboard on breast-cancer clinical data: malignancy rate and tumour-related factors.' },
    fig: { src: '/projets/octobre-rose-dashboard.webp', alt: { fr: 'Tableau de bord Power BI PinkData Octobre Rose', en: 'PinkData Pink October Power BI dashboard' }, caption: { fr: 'Tableau de bord Power BI : 569 patientes, taux de malignité de 37,3 %.', en: 'Power BI dashboard: 569 patients, 37.3% malignancy rate.' } } },
  { id: 'realestate', name: 'ImmoAnalyse — Qualité des données immobilières', status: 'done', cat: 'bi', repo: GH + 'immo-analyse',
    tech: ['Python', 'Pandas', 'Pytest', 'Matplotlib'],
    desc: { fr: 'Pipeline reproductible de nettoyage et de contrôle qualité d’annonces immobilières (données synthétiques).', en: 'Reproducible cleaning and quality-control pipeline for real-estate listings (synthetic data).' },
    fig: { src: '/projets/immo-prix-m2.webp', alt: { fr: 'Prix médian au m² par ville', en: 'Median price per m² by city' }, caption: { fr: 'Prix médian au m² par ville (données synthétiques).', en: 'Median price per m² by city (synthetic data).' } } },
  { id: 'dq-rh', name: 'Data Quality — Données RH', status: 'done', cat: 'bi', tech: ['Python', 'Excel'],
    desc: { fr: 'Contrôle qualité de données RH : valeurs manquantes, doublons, incohérences et règles métier.', en: 'Quality control of HR data: missing values, duplicates, inconsistencies and business rules.' } },
  { id: 'api', name: 'API de gestion d’étudiants', status: 'done', cat: 'dev', repo: GH + 'Projet-final-integrateur-framework-API-ODC', tech: ['FastAPI', 'Pydantic', 'PostgreSQL', 'psycopg'],
    desc: { fr: 'API REST pour gérer étudiants et devoirs, avec validation Pydantic et base PostgreSQL.', en: 'REST API to manage students and assignments, with Pydantic validation and PostgreSQL.' } },
  { id: 'senhub', name: 'Sen Hub', status: 'experimental', cat: 'ml', tech: ['NLP'],
    desc: { fr: 'Exploration du traitement automatique des langues pour le wolof, le pulaar et le sérère.', en: 'Exploring natural language processing for Wolof, Pulaar and Serer.' } },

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
