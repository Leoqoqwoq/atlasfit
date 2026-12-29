import { useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { BodyMapPair } from '../components/BodyMap'
import { ExerciseCard } from '../components/ExerciseCard'
import { useApp } from '../context/AppContext'
import { getExercise } from '../data/exercises'
import { featuredExercises, mistakesFor, progressionFor } from '../data/guides'
import { directoryMuscles, equipmentLabel, equipmentList, muscleLabel, muscles } from '../data/muscles'
import { difficultyLabel, t } from '../lib/i18n'
import { filterExercises } from '../lib/plan'
import { alternativesFor } from '../lib/training'
import type { Difficulty, EquipmentId } from '../types'

const PAGE_SIZE = 8

export function ExerciseDirectoryPage() {
  const { locale } = useApp()
  const [params] = useSearchParams()
  if (params.get('equipment')) return <ExerciseListPage />
  return (
    <main className="page page-narrow">
      <p className="kicker">{t(locale, 'library')}</p>
      <h1>{t(locale, 'explore')}</h1>
      <p className="lead">{t(locale, 'exploreLead')}</p>
      <h2>{t(locale, 'byMuscle')}</h2>
      <div className="chip-grid">
        {directoryMuscles.map((muscle) => (
          <Link key={muscle.id} className="chip" to={`/exercises/${muscle.id}`}>
            {muscle[locale]}
            <small>{filterExercises({ muscle: muscle.id }).length}</small>
          </Link>
        ))}
      </div>
      <h2 style={{ marginTop: 24 }}>{t(locale, 'byEquipment')}</h2>
      <div className="chip-grid">
        {equipmentList.filter((item) => item.id !== 'featured' && item.id !== 'recovery').map((item) => (
          <Link key={item.id} className="chip" to={`/exercises?equipment=${item.id}`}>{item[locale]}</Link>
        ))}
      </div>
    </main>
  )
}

export function ExerciseListPage() {
  const { muscle, page } = useParams()
  const [params] = useSearchParams()
  const app = useApp()
  const [difficulty, setDifficulty] = useState<Difficulty | ''>('')
  const [selected, setSelected] = useState<EquipmentId[]>(() => {
    const raw = params.get('equipment')
    if (raw) return raw.split(',') as EquipmentId[]
    return app.equipment.length > 0 ? app.equipment : ['featured']
  })
  const currentPage = Math.max(1, Number(page ?? params.get('page') ?? '1'))
  const list = useMemo(() => filterExercises({ muscle, equipment: selected, difficulty }), [muscle, selected, difficulty])
  const pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE))
  const safePage = Math.min(currentPage, pages)
  const slice = list.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)
  const title = muscle ? muscleLabel(muscle, app.locale) : t(app.locale, 'explore')
  const featured = muscle && safePage === 1 && !difficulty ? featuredExercises(muscle).filter((exercise) => selected.includes('featured') || selected.includes(exercise.equipment)) : []

  function toggle(id: EquipmentId) {
    setSelected((current) => {
      const next = id === 'featured'
        ? ['featured'] as EquipmentId[]
        : (() => {
          const base = current.filter((item) => item !== 'featured')
          return base.includes(id) ? base.filter((item) => item !== id) : [...base, id]
        })()
      app.setEquipment(next.length > 0 ? next : ['featured'])
      return next.length > 0 ? next : ['featured']
    })
  }

  const equipmentQuery = selected.includes('featured') ? '' : `equipment=${selected.join(',')}`
  const base = muscle ? `/exercises/${muscle}` : '/exercises'
  const pageHref = (next: number) => {
    if (muscle) return `${next <= 1 ? base : `${base}/${next}`}${equipmentQuery ? `?${equipmentQuery}` : ''}`
    const query = [equipmentQuery, next > 1 ? `page=${next}` : ''].filter(Boolean).join('&')
    return query ? `${base}?${query}` : base
  }

  return (
    <main className="page">
      <div className="split">
        <section className="stack">
          <h1>{title}</h1>
          {featured.length > 0 && (
            <section className="panel">
              <h2>{t(app.locale, 'startHere')}</h2>
              <div className="chip-grid">
                {featured.map((exercise) => (
                  <Link key={exercise.slug} className="chip" to={`/exercise/${exercise.slug}`}>{exercise.name[app.locale]}</Link>
                ))}
              </div>
            </section>
          )}
          {slice.length === 0 && <p className="lead">{t(app.locale, 'results')}: 0</p>}
          {slice.map((exercise) => <ExerciseCard key={exercise.slug} exercise={exercise} />)}
          <div className="pager">
            <span>{list.length} {t(app.locale, 'results')}</span>
            {safePage > 1 && <Link className="pill" to={pageHref(safePage - 1)}>{t(app.locale, 'previous')}</Link>}
            {safePage < pages && <Link className="pill" to={pageHref(safePage + 1)}>{t(app.locale, 'next')}</Link>}
          </div>
        </section>
        <aside className="panel">
          <h3>{t(app.locale, 'difficulty')}</h3>
          <select value={difficulty} onChange={(event) => setDifficulty(event.target.value as Difficulty | '')} aria-label={t(app.locale, 'difficulty')}>
            <option value="">{t(app.locale, 'all')}</option>
            {(Object.keys(difficultyLabel[app.locale]) as Difficulty[]).map((item) => (
              <option key={item} value={item}>{difficultyLabel[app.locale][item]}</option>
            ))}
          </select>
          <h3>{t(app.locale, 'equipment')}</h3>
          <div className="stack">
            {equipmentList.map((item) => (
              <label key={item.id} className="check">
                <input type="checkbox" checked={selected.includes(item.id)} disabled={item.id === 'recovery'} onChange={() => toggle(item.id)} />
                {item[app.locale]}
              </label>
            ))}
          </div>
        </aside>
      </div>
    </main>
  )
}

export function ExerciseDetailPage() {
  const { slug = '' } = useParams()
  const app = useApp()
  const exercise = getExercise(slug)

  if (!exercise) {
    return (
      <main className="page">
        <h1>{t(app.locale, 'notFound')}</h1>
        <Link to="/exercises">{t(app.locale, 'explore')}</Link>
      </main>
    )
  }

  const parent = muscles.find((muscle) => muscle.id === exercise.primary[0])
  const ladder = progressionFor(exercise.slug)
  const alternatives = alternativesFor(exercise.slug, app.equipment)

  return (
    <main className="page">
      <p>
        <Link to="/exercises">{t(app.locale, 'exercises')}</Link>
        {' / '}
        {parent && <Link to={`/exercises/${parent.id}`}>{parent[app.locale]}</Link>}
        {' / '}
        {exercise.name[app.locale]}
      </p>
      <div className="split">
        <section className="stack">
          <ExerciseCard exercise={exercise} />
          <article className="panel">
            <h2>{t(app.locale, 'tips')}</h2>
            <p>{exercise.tips[app.locale]}</p>
          </article>
          <article className="panel">
            <h2>{t(app.locale, 'mistakes')}</h2>
            <ul>
              {mistakesFor(exercise, app.locale).map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>
          {(ladder.easier.length > 0 || ladder.harder.length > 0) && (
            <article className="panel stack">
              {ladder.easier.length > 0 && (
                <p>{t(app.locale, 'easier')}: {ladder.easier.map((item, itemIndex) => <span key={item.slug}>{itemIndex > 0 ? ' · ' : ''}<Link to={`/exercise/${item.slug}`}>{item.name[app.locale]}</Link></span>)}</p>
              )}
              {ladder.harder.length > 0 && (
                <p>{t(app.locale, 'harder')}: {ladder.harder.map((item, itemIndex) => <span key={item.slug}>{itemIndex > 0 ? ' · ' : ''}<Link to={`/exercise/${item.slug}`}>{item.name[app.locale]}</Link></span>)}</p>
              )}
            </article>
          )}
          <article className="panel stack">
            <h2>{t(app.locale, 'alternatives')}</h2>
            {alternatives.length === 0 && <p className="lead">{t(app.locale, 'noAlternatives')}</p>}
            {alternatives.map((item) => <Link key={item.slug} to={`/exercise/${item.slug}`}>{item.name[app.locale]}</Link>)}
          </article>
        </section>
        <aside className="stack">
          <div className="panel">
            <BodyMapPair
              gender={app.gender}
              highlight={{ primary: exercise.primary, secondary: exercise.secondary, tertiary: exercise.tertiary }}
            />
            <div className="legend">
              <span><i className="dot" style={{ background: '#e35d4f' }} />{t(app.locale, 'primary')}</span>
              <span><i className="dot" style={{ background: '#e0a15a' }} />{t(app.locale, 'secondary')}</span>
              <span><i className="dot" style={{ background: '#e6d36a' }} />{t(app.locale, 'tertiary')}</span>
            </div>
          </div>
          <div className="panel">
            <div className="meta-row"><span>{t(app.locale, 'difficulty')}</span><strong>{difficultyLabel[app.locale][exercise.difficulty]}</strong></div>
            <div className="meta-row"><span>{t(app.locale, 'force')}</span><strong>{app.locale === 'pt' ? ({ push: 'Empurrar', pull: 'Puxar', static: 'Estático' }[exercise.force]) : exercise.force}</strong></div>
            <div className="meta-row"><span>{t(app.locale, 'grips')}</span><strong>{exercise.grips[app.locale]}</strong></div>
            <div className="meta-row"><span>{t(app.locale, 'mechanic')}</span><strong>{app.locale === 'pt' ? ({ compound: 'Composto', isolation: 'Isolado' }[exercise.mechanic]) : exercise.mechanic}</strong></div>
            <div className="meta-row"><span>{t(app.locale, 'equipment')}</span><strong>{equipmentLabel(exercise.equipment, app.locale)}</strong></div>
          </div>
        </aside>
      </div>
    </main>
  )
}
