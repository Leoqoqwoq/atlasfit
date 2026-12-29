import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { articles, getArticle } from '../data/programs'
import { t } from '../lib/i18n'

const PAGE = 3

export function ArticlesPage() {
  const { locale } = useApp()
  const [category, setCategory] = useState('')
  const [page, setPage] = useState(1)
  const categories = [...new Set(articles.map((article) => article.category))]
  const list = useMemo(() => articles.filter((article) => article.slug !== articles[0]?.slug && (!category || article.category === category)), [category])
  const pages = Math.max(1, Math.ceil(list.length / PAGE))
  const slice = list.slice((page - 1) * PAGE, page * PAGE)
  const featured = articles[0]

  return (
    <main className="page page-narrow">
      <div className="split">
        <section className="stack">
          {featured && (
            <article className="card panel">
              <p className="kicker">{t(locale, 'featuredArticles')}</p>
              <h1><Link to={`/articles/${featured.slug}`}>{featured.title[locale]}</Link></h1>
              <p className="lead">{featured.excerpt[locale]}</p>
            </article>
          )}
          {slice.map((article) => (
            <article key={article.slug} className="panel">
              <h2><Link to={`/articles/${article.slug}`}>{article.title[locale]}</Link></h2>
              <p className="lead">{article.excerpt[locale]}</p>
              <small>{article.date} · {article.category}</small>
            </article>
          ))}
          <div className="pager">
            <button type="button" className="ghost" disabled={page === 1} onClick={() => setPage((value) => value - 1)}>{t(locale, 'previous')}</button>
            <span>{page}/{pages}</span>
            <button type="button" className="ghost" disabled={page === pages} onClick={() => setPage((value) => value + 1)}>{t(locale, 'next')}</button>
          </div>
        </section>
        <aside className="panel">
          <h3>{t(locale, 'category')}</h3>
          <button type="button" className="ghost" onClick={() => { setCategory(''); setPage(1) }}>{t(locale, 'all')}</button>
          {categories.map((item) => (
            <button key={item} type="button" className="ghost" onClick={() => { setCategory(item); setPage(1) }}>{item}</button>
          ))}
        </aside>
      </div>
    </main>
  )
}

export function ArticleDetailPage() {
  const { slug = '' } = useParams()
  const { locale } = useApp()
  const article = getArticle(slug)
  if (!article) return <main className="page"><h1>{t(locale, 'notFound')}</h1></main>
  return (
    <main className="page page-narrow">
      <p><Link to="/articles">{t(locale, 'articles')}</Link></p>
      <h1>{article.title[locale]}</h1>
      <p className="lead">{article.date} · {article.category}</p>
      {article.body[locale].map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
    </main>
  )
}

export function MacrosInfoPage() {
  const { locale } = useApp()
  const copy = locale === 'pt'
    ? [
        ['Carboidratos', 'São convertidos em glicose e armazenados como glicogênio nos músculos e no fígado. Cada grama fornece cerca de 4 kcal.'],
        ['Gorduras', 'Ajudam na produção de energia em esforços longos e participam da estrutura celular e hormonal. Cada grama fornece cerca de 9 kcal.'],
        ['Proteínas', 'Servem principalmente como material de construção dos tecidos. Cada grama fornece cerca de 4 kcal.'],
      ]
    : [
        ['Carbohydrates', 'They are converted to glucose and stored as glycogen in muscle and liver. Each gram provides about 4 kcal.'],
        ['Fats', 'They support energy during longer efforts and take part in cell and hormone structure. Each gram provides about 9 kcal.'],
        ['Proteins', 'They mainly serve as building material for tissues. Each gram provides about 4 kcal.'],
      ]
  return (
    <main className="page page-narrow">
      <h1>{t(locale, 'macrosPage')}</h1>
      {copy.map(([title, text]) => (
        <section key={title}>
          <h2>{title}</h2>
          <p>{text}</p>
        </section>
      ))}
      <p><Link to="/tools/macro_calculator">{t(locale, 'macro')}</Link></p>
    </main>
  )
}

export function LegalPage({ kind }: { kind: 'terms' | 'privacy' | 'disclaimer' }) {
  const { locale } = useApp()
  const title = kind === 'terms' ? t(locale, 'terms') : kind === 'privacy' ? t(locale, 'privacy') : t(locale, 'disclaimer')
  const text = locale === 'pt'
    ? 'Este aplicativo é uma versão própria para desenvolvimento e testes. Contas, favoritos e treinos ficam apenas neste navegador. O conteúdo de exercícios e artigos foi escrito para este projeto e não reproduz o material do MuscleWiki. As demonstrações usam animações 3D da biblioteca free-exercise-3d (CC0), vídeos CC0 de workout-free-videos e clipes com licença livre do Pixabay, do Pexels, do Your Move, do DVIDS, do wger, da Vinys e da CrossFitOS. As animações da CrossFitOS são CC BY-SA 4.0. Anatomia 3D: Z-Anatomy (CC BY-SA 4.0), baseada em BodyParts3D (CC BY 4.0); corpo: MakeHuman (CC0). The appearance of U.S. Department of War (DoW) visual information does not imply or constitute DoW endorsement. As calculadoras usam fórmulas públicas e não substituem orientação profissional.'
    : 'This app is an original version for development and testing. Accounts, favorites, and workouts stay in this browser only. Exercise text and articles were written for this project and do not reproduce MuscleWiki material. Demonstrations use 3D animations from the free-exercise-3d library (CC0), CC0 videos from workout-free-videos, and freely licensed clips from Pixabay, Pexels, Your Move, DVIDS, wger, Vinys, and CrossFitOS. CrossFitOS animations are CC BY-SA 4.0. 3D anatomy: Z-Anatomy (CC BY-SA 4.0), based on BodyParts3D (CC BY 4.0); body: MakeHuman (CC0). The appearance of U.S. Department of War (DoW) visual information does not imply or constitute DoW endorsement. Calculators use public formulas and do not replace professional advice.'
  return (
    <main className="page page-narrow">
      <h1>{title}</h1>
      <p>{text}</p>
    </main>
  )
}

export function NotFoundPage() {
  const { locale } = useApp()
  return (
    <main className="page">
      <h1>{t(locale, 'notFound')}</h1>
      <Link to="/">{t(locale, 'backHome')}</Link>
    </main>
  )
}
