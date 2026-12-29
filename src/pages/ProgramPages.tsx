import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { BodyMapPair } from '../components/BodyMap'
import { ExerciseCard } from '../components/ExerciseCard'
import { useApp } from '../context/AppContext'
import { getExercise } from '../data/exercises'
import { equipmentLabel } from '../data/muscles'
import { getRoutine, getWorkout, routines, workouts } from '../data/programs'
import { difficultyLabel, goalLabel, t } from '../lib/i18n'
import { alternativesFor, volumeByMuscle } from '../lib/training'
import type { Difficulty, Goal } from '../types'

const PAGE = 3

export function WorkoutsPage() {
  const app = useApp()
  const [goal, setGoal] = useState<Goal | ''>('')
  const [difficulty, setDifficulty] = useState<Difficulty | ''>('')
  const [page, setPage] = useState(1)
  const list = useMemo(() => workouts.filter((workout) => (!goal || workout.goal === goal) && (!difficulty || workout.difficulty === difficulty)), [goal, difficulty])
  const pages = Math.max(1, Math.ceil(list.length / PAGE))
  const slice = list.slice((page - 1) * PAGE, page * PAGE)

  return (
    <main className="page page-narrow">
      <div className="toolbar">
        <Link to="/workouts">{t(app.locale, 'workouts')}</Link>
        <Link to="/my-workouts">{t(app.locale, 'myWorkouts')}</Link>
        <Link className="solid pill" to="/workout-builder">{t(app.locale, 'buildManual')}</Link>
      </div>
      <div className="filters">
        <select value={goal} onChange={(event) => { setGoal(event.target.value as Goal | ''); setPage(1) }} aria-label={t(app.locale, 'goals')}>
          <option value="">{t(app.locale, 'goals')}</option>
          {Object.entries(goalLabel[app.locale]).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </select>
        <select value={difficulty} onChange={(event) => { setDifficulty(event.target.value as Difficulty | ''); setPage(1) }} aria-label={t(app.locale, 'difficulty')}>
          <option value="">{t(app.locale, 'difficulty')}</option>
          {Object.entries(difficultyLabel[app.locale]).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </select>
        <button type="button" className="ghost" onClick={() => { setGoal(''); setDifficulty(''); setPage(1) }}>{t(app.locale, 'clear')}</button>
      </div>
      <div className="cards">
        {slice.map((workout) => (
          <article key={workout.slug} className="card program-card">
            <header>
              <Link to={`/workout/${workout.slug}`}>{workout.name[app.locale]}</Link>
            </header>
            <div className="body">
              <span className="badge">{difficultyLabel[app.locale][workout.difficulty]}</span>
              <span>{goalLabel[app.locale][workout.goal]}</span>
              <p>{workout.summary[app.locale]}</p>
              <small>{workout.equipment.map((item) => equipmentLabel(item, app.locale)).join(' · ')}</small>
              <button
                type="button"
                className="solid"
                onClick={() => app.saveWorkout({ id: workout.slug, name: workout.name[app.locale], items: workout.items, createdAt: new Date().toISOString() })}
              >
                {t(app.locale, 'saveWorkout')}
              </button>
            </div>
          </article>
        ))}
      </div>
      <div className="pager">
        <button type="button" className="ghost" disabled={page === 1} onClick={() => setPage((value) => value - 1)}>{t(app.locale, 'previous')}</button>
        <span>{page} / {pages}</span>
        <button type="button" className="ghost" disabled={page === pages} onClick={() => setPage((value) => value + 1)}>{t(app.locale, 'next')}</button>
      </div>
    </main>
  )
}

export function MyWorkoutsPage() {
  const app = useApp()
  return (
    <main className="page page-narrow">
      <h1>{t(app.locale, 'myWorkouts')}</h1>
      {app.myWorkouts.length === 0 && <p className="lead">{t(app.locale, 'emptyMine')}</p>}
      <div className="stack">
        {app.myWorkouts.map((workout) => (
          <article key={workout.id} className="panel">
            <h2>{workout.name}</h2>
            <p>{workout.items.length} {t(app.locale, 'exercises')}</p>
            <Link className="solid pill" to={`/session/${workout.id}`}>{t(app.locale, 'startSession')}</Link>
            {' '}
            <Link className="pill" to={`/workout-builder?load=${workout.id}`}>{t(app.locale, 'builder')}</Link>
            {' '}
            <button type="button" className="ghost" onClick={() => app.removeWorkout(workout.id)}>{t(app.locale, 'remove')}</button>
          </article>
        ))}
      </div>
      {app.sessions.filter((session) => session.finishedAt).length > 0 && (
        <section className="stack" style={{ marginTop: 24 }}>
          <h2>{t(app.locale, 'sessionDone')}</h2>
          {app.sessions.filter((session) => session.finishedAt).slice(0, 5).map((session) => (
            <article key={session.id} className="panel">
              <strong>{session.name}</strong>
              <p>{session.finishedAt?.slice(0, 10)} · {session.exercises.length} {t(app.locale, 'exercises')}</p>
            </article>
          ))}
        </section>
      )}
    </main>
  )
}

export function WorkoutDetailPage() {
  const { slug = '' } = useParams()
  const app = useApp()
  const workout = getWorkout(slug)
  const [index, setIndex] = useState(0)
  if (!workout) return <main className="page"><h1>{t(app.locale, 'notFound')}</h1></main>
  const item = workout.items[index]
  const exercise = item ? getExercise(item.slug) : undefined
  const alternatives = item ? alternativesFor(item.slug, app.equipment) : []
  const volume = volumeByMuscle(workout.items, app.locale)

  return (
    <main className="page">
      <p><Link to="/workouts">{t(app.locale, 'workouts')}</Link> / {workout.name[app.locale]}</p>
      <div className="toolbar" style={{ marginBottom: 12 }}>
        <Link className="solid pill" to={`/session/${workout.slug}`}>{t(app.locale, 'startSession')}</Link>
      </div>
      <div className="panel" style={{ marginBottom: 12 }}>
        <div className="toolbar">
          <button type="button" className="icon-btn" disabled={index === 0} onClick={() => setIndex((value) => value - 1)}>‹</button>
          <div className="grow">
            <strong>{t(app.locale, 'progress')}</strong>
            <div style={{ height: 8, background: 'var(--line)', borderRadius: 99 }}>
              <div style={{ width: `${((index + 1) / workout.items.length) * 100}%`, height: 8, background: 'var(--brand)', borderRadius: 99 }} />
            </div>
            <div className="toolbar">
              {workout.items.map((entry, itemIndex) => (
                <button key={entry.slug} type="button" className="ghost" onClick={() => setIndex(itemIndex)}>
                  {getExercise(entry.slug)?.name[app.locale]}
                </button>
              ))}
            </div>
          </div>
          <button type="button" className="icon-btn" disabled={index === workout.items.length - 1} onClick={() => setIndex((value) => value + 1)}>›</button>
        </div>
      </div>
      {exercise && item && (
        <div className="split">
          <section>
            <ExerciseCard exercise={exercise} />
            <p>{t(app.locale, 'sets')}: {item.sets} × {item.reps}</p>
            <article className="panel stack">
              <h2>{t(app.locale, 'alternatives')}</h2>
              {alternatives.length === 0 && <p className="lead">{t(app.locale, 'noAlternatives')}</p>}
              {alternatives.map((option) => <Link key={option.slug} to={`/exercise/${option.slug}`}>{option.name[app.locale]}</Link>)}
            </article>
          </section>
          <aside className="panel">
            <BodyMapPair gender={app.gender} highlight={{ primary: exercise.primary, secondary: exercise.secondary, tertiary: exercise.tertiary }} />
            <div className="meta-row"><span>{t(app.locale, 'difficulty')}</span><strong>{difficultyLabel[app.locale][exercise.difficulty]}</strong></div>
            <h3>{t(app.locale, 'weeklyVolume')}</h3>
            {volume.map((row) => (
              <div key={row.muscle} className="volume-row">
                <span>{row.label}</span>
                <span className="volume-bar"><i style={{ width: `${Math.min(100, row.sets * 12)}%` }} /></span>
                <strong>{row.sets}</strong>
              </div>
            ))}
          </aside>
        </div>
      )}
    </main>
  )
}

export function RoutinesPage() {
  const app = useApp()
  const [query, setQuery] = useState('')
  const [goal, setGoal] = useState<Goal | ''>('')
  const [difficulty, setDifficulty] = useState<Difficulty | ''>('')
  const list = routines.filter((routine) => {
    const text = `${routine.name.pt} ${routine.name.en}`.toLowerCase()
    return text.includes(query.toLowerCase()) && (!goal || routine.goal === goal) && (!difficulty || routine.difficulty === difficulty)
  })

  return (
    <main className="page page-narrow">
      <p className="kicker">{t(app.locale, 'routines')}</p>
      <h1>{t(app.locale, 'routines')}</h1>
      <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t(app.locale, 'search')} />
      <div className="filters">
        <select value={goal} onChange={(event) => setGoal(event.target.value as Goal | '')}>
          <option value="">{t(app.locale, 'goal')}</option>
          {Object.entries(goalLabel[app.locale]).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </select>
        <select value={difficulty} onChange={(event) => setDifficulty(event.target.value as Difficulty | '')}>
          <option value="">{t(app.locale, 'experience')}</option>
          {Object.entries(difficultyLabel[app.locale]).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </select>
      </div>
      <p>{list.length} {t(app.locale, 'routines')}</p>
      <div className="cards">
        {list.map((routine) => (
          <article key={routine.slug} className="card program-card">
            <div className="body">
              <h2>{routine.name[app.locale]}</h2>
              <p className="lead">{routine.summary[app.locale]}</p>
              <span className="badge">{difficultyLabel[app.locale][routine.difficulty]}</span>
              <span>{routine.daysPerWeek} {t(app.locale, 'daysWeek')}</span>
              <div className="week" aria-hidden="true">
                {routine.days.map((on, index) => <i key={index} className={on ? 'on' : ''} />)}
              </div>
              <Link className="accent pill" to={`/routine/${routine.slug}`}>{t(app.locale, 'viewRoutine')}</Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  )
}

export function RoutineDetailPage() {
  const { slug = '' } = useParams()
  const app = useApp()
  const routine = getRoutine(slug)
  if (!routine) return <main className="page"><h1>{t(app.locale, 'notFound')}</h1></main>
  return (
    <main className="page page-narrow">
      <h1>{routine.name[app.locale]}</h1>
      <p className="lead">{routine.summary[app.locale]}</p>
      <p>{difficultyLabel[app.locale][routine.difficulty]} · {routine.daysPerWeek} {t(app.locale, 'daysWeek')}</p>
      <div className="stack">
        {routine.workoutSlugs.map((workoutSlug, index) => {
          const workout = getWorkout(workoutSlug)
          if (!workout) return null
          return (
            <article key={`${workoutSlug}-${index}`} className="panel">
              <h2>{app.locale === 'pt' ? `Dia ${index + 1}` : `Day ${index + 1}`} · {workout.name[app.locale]}</h2>
              <ul>
                {workout.items.map((item) => (
                  <li key={item.slug}>{getExercise(item.slug)?.name[app.locale]} · {item.sets} × {item.reps}</li>
                ))}
              </ul>
              <Link className="solid pill" to={`/session/${workout.slug}`}>{t(app.locale, 'startSession')}</Link>
              {' '}
              <Link className="pill" to={`/workout/${workout.slug}`}>{t(app.locale, 'startDay')}</Link>
            </article>
          )
        })}
      </div>
    </main>
  )
}
