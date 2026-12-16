import type { ComponentType } from 'react'
import {
  siPython, siPostgresql, siPandas, siNumpy, siSqlite, siScikitlearn, siTensorflow, siMlflow, siFastapi, siPydantic,
  siGraphql, siReact, siTypescript, siStreamlit, siFlask, siDocker, siGit, siLinux, siApachekafka, siRedis,
  siElasticsearch, siOpencv, siSupabase, siPytorch, siApacheairflow, siMongodb, siPytest, siJsonwebtokens,
  siGithubactions, siSocketdotio, siLangchain, siJupyter, type SimpleIcon,
} from 'simple-icons'
import { BarChart3, Brain, Database, FileSpreadsheet, Filter, GitBranch, LineChart, Phone, Scale, ShieldCheck, Sigma, Sparkles, TreeDeciduous, Webhook, type LucideProps } from 'lucide-react'

/** Une technologie : logo officiel (simple-icons) ou icône générique à la couleur de la marque, et lien vers la doc */
type Def = { icon: SimpleIcon | ComponentType<LucideProps>; color: string; docs: string }
const si = (icon: SimpleIcon, docs: string): Def => ({ icon, color: `#${icon.hex}`, docs })
const lu = (icon: ComponentType<LucideProps>, color: string, docs: string): Def => ({ icon, color, docs })

const TECH: Record<string, Def> = {
  Python: si(siPython, 'https://docs.python.org/fr/3/'),
  SQL: lu(Database, '#336791', 'https://www.postgresql.org/docs/current/sql.html'),
  PostgreSQL: si(siPostgresql, 'https://www.postgresql.org/docs/'),
  SQLite: si(siSqlite, 'https://www.sqlite.org/docs.html'),
  MongoDB: si(siMongodb, 'https://www.mongodb.com/docs/'),
  Pandas: si(siPandas, 'https://pandas.pydata.org/docs/'),
  NumPy: si(siNumpy, 'https://numpy.org/doc/'),
  'Power BI': lu(BarChart3, '#F2C811', 'https://learn.microsoft.com/fr-fr/power-bi/'),
  DAX: lu(Sigma, '#F2C811', 'https://learn.microsoft.com/fr-fr/dax/'),
  'Power Query': lu(Filter, '#F2C811', 'https://learn.microsoft.com/fr-fr/power-query/'),
  Excel: lu(FileSpreadsheet, '#217346', 'https://support.microsoft.com/fr-fr/excel'),
  'Data Quality': lu(ShieldCheck, '#10B981', 'https://pandas.pydata.org/docs/user_guide/missing_data.html'),
  'MCD/MLD · Merise': lu(GitBranch, '#6366F1', 'https://fr.wikipedia.org/wiki/Merise_(informatique)'),
  'Scikit-learn': si(siScikitlearn, 'https://scikit-learn.org/stable/'),
  XGBoost: lu(TreeDeciduous, '#189FDD', 'https://xgboost.readthedocs.io/'),
  SHAP: lu(Sparkles, '#FF0D57', 'https://shap.readthedocs.io/'),
  SMOTE: lu(Scale, '#8B5CF6', 'https://imbalanced-learn.org/stable/over_sampling.html'),
  'imbalanced-learn': lu(Scale, '#8B5CF6', 'https://imbalanced-learn.org/stable/'),
  'TensorFlow / Keras': si(siTensorflow, 'https://www.tensorflow.org/guide/keras'),
  'Transfer learning': lu(Brain, '#FF6F00', 'https://www.tensorflow.org/tutorials/images/transfer_learning'),
  'CNN · MobileNetV2': si(siTensorflow, 'https://keras.io/api/applications/mobilenet/'),
  MLflow: si(siMlflow, 'https://mlflow.org/docs/latest/'),
  PyTorch: si(siPytorch, 'https://pytorch.org/docs/'),
  LangChain: si(siLangchain, 'https://python.langchain.com/'),
  Jupyter: si(siJupyter, 'https://docs.jupyter.org/'),
  FastAPI: si(siFastapi, 'https://fastapi.tiangolo.com/fr/'),
  'REST API': lu(Webhook, '#0EA5E9', 'https://developer.mozilla.org/fr/docs/Glossary/REST'),
  Pydantic: si(siPydantic, 'https://docs.pydantic.dev/'),
  GraphQL: si(siGraphql, 'https://graphql.org/learn/'),
  React: si(siReact, 'https://fr.react.dev/'),
  TypeScript: si(siTypescript, 'https://www.typescriptlang.org/docs/'),
  'React / TypeScript': si(siReact, 'https://fr.react.dev/learn/typescript'),
  Streamlit: si(siStreamlit, 'https://docs.streamlit.io/'),
  Flask: si(siFlask, 'https://flask.palletsprojects.com/'),
  OpenCV: si(siOpencv, 'https://docs.opencv.org/'),
  Docker: si(siDocker, 'https://docs.docker.com/'),
  'Git / GitHub': si(siGit, 'https://git-scm.com/doc'),
  Linux: si(siLinux, 'https://www.kernel.org/doc/html/latest/'),
  Kafka: si(siApachekafka, 'https://kafka.apache.org/documentation/'),
  Redis: si(siRedis, 'https://redis.io/docs/latest/'),
  'Elasticsearch / Kibana': si(siElasticsearch, 'https://www.elastic.co/guide/index.html'),
  Supabase: si(siSupabase, 'https://supabase.com/docs'),
  Twilio: lu(Phone, '#F22F46', 'https://www.twilio.com/docs'),
  Pytest: si(siPytest, 'https://docs.pytest.org/'),
  Matplotlib: lu(LineChart, '#11557C', 'https://matplotlib.org/stable/'),
  JWT: si(siJsonwebtokens, 'https://jwt.io/introduction'),
  CI: si(siGithubactions, 'https://docs.github.com/actions'),
  WebSocket: si(siSocketdotio, 'https://developer.mozilla.org/fr/docs/Web/API/WebSockets_API'),
  'Apache Airflow': si(siApacheairflow, 'https://airflow.apache.org/docs/'),
}
export const hasTech = (name: string) => name in TECH

/** Les logos très sombres (noirs, bleu nuit) deviennent clairs en mode sombre pour rester lisibles */
function isDark(hex: string) {
  const n = parseInt(hex.slice(1), 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 60
}

export function TechIcon({ name, size = 14 }: { name: string; size?: number }) {
  const d = TECH[name]
  if (!d) return null
  const style = { color: d.color }
  const cls = `shrink-0 ${isDark(d.color) ? 'dark:!text-slate-200' : ''}`
  if ('path' in d.icon) return <svg role="img" aria-hidden viewBox="0 0 24 24" width={size} height={size} fill="currentColor" style={style} className={cls}><path d={d.icon.path} /></svg>
  const Icon = d.icon
  return <Icon size={size} style={style} className={cls} aria-hidden />
}

/** Pilule de technologie : logo en couleur + nom, cliquable vers la documentation officielle */
export function TechPill({ name, small }: { name: string; small?: boolean }) {
  const d = TECH[name]
  const base = `inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-card/60 dark:border-white/10 ${small ? 'px-2 py-0.5 text-xs' : 'px-3 py-1.5 text-sm'}`
  if (!d) return <span className={base}>{name}</span>
  return (
    <a href={d.docs} target="_blank" rel="noopener noreferrer" title={`Documentation ${name}`} className={`${base} transition-colors hover:border-rose hover:text-rose`}>
      <TechIcon name={name} size={small ? 12 : 15} />{name}
    </a>
  )
}
