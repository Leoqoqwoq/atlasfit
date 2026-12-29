import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ExerciseCard } from '../components/ExerciseCard'
import { useApp } from '../context/AppContext'
import { getExercise } from '../data/exercises'
import { getWorkout } from '../data/programs'
import { t } from '../lib/i18n'
import { alternativesFor, lastPerformance, progressionHint } from '../lib/training'
import type { SessionExercise, WorkoutItem, WorkoutSession } from '../types'

function blankSets(item: WorkoutItem): SessionExercise {
  return {
    slug: item.slug,
    sets: item.sets,
    reps: item.reps,
    logged: Array.from({ length: item.sets }, () => ({ reps: item.reps, weight: '', done: false })),
  }
}

export function SessionPage() {
  const { source = '' } = useParams()
  const app = useApp()
  const navigate = useNavigate()
  const catalog = getWorkout(source)
  const saved = app.myWorkouts.find((workout) => workout.id === source)
  const plan = catalog?.items ?? saved?.items ?? []
  const title = catalog?.name[app.locale] ?? saved?.name ?? ''
  const [session, setSession] = useState<WorkoutSession | null>(null)
  const [index, setIndex] = useState(0)
  const [rest, setRest] = useState(0)
  const [swapOpen, setSwapOpen] = useState(false)

  useEffect(() => {
    if (!title || plan.length === 0) return
    setSession({
      id: `session-${source}-${Date.now()}`,
      sourceId: source,
      name: title,
      startedAt: new Date().toISOString(),
      exercises: plan.map(blankSets),
    })
  }, [source, title, plan.length])

  useEffect(() => {
    if (rest <= 0) return
    const timer = window.setTimeout(() => setRest((value) => value - 1), 1000)
    return () => window.clearTimeout(timer)
  }, [rest])

  const current = session?.exercises[index]
  const exercise = current ? getExercise(current.slug) : undefined
  const alternatives = useMemo(() => current ? alternativesFor(current.slug, app.equipment) : [], [current, app.equipment])
  const previous = current ? lastPerformance(app.sessions, current.slug) : null

  if (!title || plan.length === 0) {
    return <main className="page"><h1>{t(app.locale, 'notFound')}</h1></main>
  }
  if (!session || !current || !exercise) {
    return <main className="page"><p>{t(app.locale, 'loading')}</p></main>
  }

  function updateSet(setIndex: number, patch: Partial<SessionExercise['logged'][number]>) {
    setSession((active) => {
      if (!active) return active
      return {
        ...active,
        exercises: active.exercises.map((entry, entryIndex) => entryIndex !== index ? entry : {
          ...entry,
          logged: entry.logged.map((set, loggedIndex) => loggedIndex === setIndex ? { ...set, ...patch } : set),
        }),
      }
    })
  }

  function completeSet(setIndex: number) {
    updateSet(setIndex, { done: true })
    setRest(90)
  }

  function swapTo(slug: string) {
    setSession((active) => {
      if (!active) return active
      return {
        ...active,
        exercises: active.exercises.map((entry, entryIndex) => entryIndex !== index ? entry : blankSets({ slug, sets: entry.sets, reps: entry.reps })),
      }
    })
    setSwapOpen(false)
  }

  function finish() {
    if (!session) return
    app.saveSession({ ...session, finishedAt: new Date().toISOString() })
    app.setNotice(t(app.locale, 'sessionDone'))
    navigate(catalog ? `/workout/${source}` : '/my-workouts')
  }

  return (
    <main className="page">
      <p><Link to="/workouts">{t(app.locale, 'workouts')}</Link> / {title}</p>
      <div className="toolbar">
        <button type="button" className="icon-btn" disabled={index === 0} onClick={() => setIndex((value) => value - 1)}>‹</button>
        <strong>{index + 1} / {session.exercises.length}</strong>
        <button type="button" className="icon-btn" disabled={index === session.exercises.length - 1} onClick={() => setIndex((value) => value + 1)}>›</button>
        {rest > 0 && (
          <span className="rest-timer">{t(app.locale, 'rest')}: {rest}s</span>
        )}
        {rest > 0 && <button type="button" className="ghost" onClick={() => setRest(0)}>{t(app.locale, 'skipRest')}</button>}
      </div>
      <div className="split">
        <section className="stack">
          <ExerciseCard exercise={exercise} />
          <article className="panel stack">
            <p>{t(app.locale, 'suggestion')}: {progressionHint(app.sessions, current.slug, current.reps, app.locale)}</p>
            {previous && (
              <p>{t(app.locale, 'lastLoad')}: {previous.done.map((set) => `${set.reps}${set.weight ? ` × ${set.weight} kg` : ''}`).join(' · ')}</p>
            )}
            {current.logged.map((set, setIndex) => (
              <div key={setIndex} className="session-set">
                <strong>{setIndex + 1}</strong>
                <label className="field">{t(app.locale, 'reps')}
                  <input value={set.reps} onChange={(event) => updateSet(setIndex, { reps: event.target.value })} />
                </label>
                <label className="field">{t(app.locale, 'weightKg')}
                  <input inputMode="decimal" value={set.weight} onChange={(event) => updateSet(setIndex, { weight: event.target.value })} />
                </label>
                <button type="button" className={set.done ? 'solid' : 'ghost'} onClick={() => completeSet(setIndex)}>{t(app.locale, 'markSet')}</button>
              </div>
            ))}
            <button type="button" className="ghost" onClick={() => setSwapOpen((value) => !value)}>{t(app.locale, 'swap')}</button>
            {swapOpen && (
              <div className="stack">
                <strong>{t(app.locale, 'alternatives')}</strong>
                {alternatives.length === 0 && <p className="lead">{t(app.locale, 'noAlternatives')}</p>}
                {alternatives.map((item) => (
                  <button key={item.slug} type="button" className="ghost" onClick={() => swapTo(item.slug)}>{item.name[app.locale]}</button>
                ))}
              </div>
            )}
            <button type="button" className="solid" onClick={finish}>{t(app.locale, 'finish')}</button>
          </article>
        </section>
        <aside className="panel stack">
          {session.exercises.map((entry, entryIndex) => (
            <button key={`${entry.slug}-${entryIndex}`} type="button" className={entryIndex === index ? 'solid' : 'ghost'} onClick={() => setIndex(entryIndex)}>
              {getExercise(entry.slug)?.name[app.locale]}
            </button>
          ))}
        </aside>
      </div>
    </main>
  )
}
