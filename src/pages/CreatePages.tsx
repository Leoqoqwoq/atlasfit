import { useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { BodyMapPair } from '../components/BodyMap'
import { useApp } from '../context/AppContext'
import { exercises, getExercise } from '../data/exercises'
import { directoryMuscles, equipmentList } from '../data/muscles'
import { difficultyLabel, goalLabel, t } from '../lib/i18n'
import { estimateMinutes, generateWorkout } from '../lib/plan'
import { alternativesFor, volumeByMuscle, weeklyVolume } from '../lib/training'
import type { Difficulty, EquipmentId, Goal, MuscleId, WorkoutItem } from '../types'

function usableEquipment(equipment: EquipmentId[], fallback: EquipmentId[]) {
  const usable = equipment.filter((id) => id !== 'featured' && id !== 'recovery')
  return usable.length > 0 ? usable : fallback
}

function VolumeList({ items, locale, weekly = false }: { items: WorkoutItem[][]; locale: 'pt' | 'en'; weekly?: boolean }) {
  const rows = weekly ? weeklyVolume(items, locale) : volumeByMuscle(items[0] ?? [], locale)
  if (rows.length === 0) return null
  return (
    <div>
      {rows.map((row) => (
        <div key={row.muscle} className="volume-row">
          <span>{row.label}</span>
          <span className="volume-bar"><i style={{ width: `${Math.min(100, row.sets * (weekly ? 6 : 12))}%` }} /></span>
          <strong>{row.sets}</strong>
        </div>
      ))}
    </div>
  )
}

export function GeneratorHubPage() {
  const { locale } = useApp()
  return (
    <main className="page page-narrow">
      <p className="kicker">{t(locale, 'generator')}</p>
      <h1>{t(locale, 'howTrain')}</h1>
      <p className="lead">{t(locale, 'howTrainLead')}</p>
      <div className="hero-choice">
        <div className="stack">
          <Link className="card choice" to="/workout-generator"><h2>{t(locale, 'todayWorkout')}</h2></Link>
          <Link className="card choice" to="/routine-generator"><h2>{t(locale, 'weeklyPlan')}</h2></Link>
          <Link className="card choice selected" to="/workout-builder"><h2>{t(locale, 'buildManual')}</h2></Link>
          <p className="lead">{t(locale, 'noLogin')}</p>
        </div>
        <PreviewCard />
      </div>
    </main>
  )
}

function PreviewCard() {
  const app = useApp()
  const sample = exercises.filter((exercise) => ['goblet-squat', 'push-up', 'barbell-bench-press'].includes(exercise.slug))
  return (
    <aside className="panel">
      <BodyMapPair
        gender={app.gender}
        highlight={{
          primary: sample.flatMap((exercise) => exercise.primary),
          secondary: sample.flatMap((exercise) => exercise.secondary),
          tertiary: sample.flatMap((exercise) => exercise.tertiary),
        }}
      />
      <h3>{t(app.locale, 'summary')}</h3>
      <p>3 {t(app.locale, 'exercises')} · 9 {t(app.locale, 'sets')} · 28 {t(app.locale, 'minutes')}</p>
      <ol>
        {sample.map((exercise) => <li key={exercise.slug}>{exercise.name[app.locale]}</li>)}
      </ol>
    </aside>
  )
}

export function WorkoutGeneratorPage() {
  const app = useApp()
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [muscles, setMuscles] = useState<MuscleId[]>(['chest'])
  const [equipment, setEquipment] = useState<EquipmentId[]>(() => usableEquipment(app.equipment, ['dumbbells', 'bodyweight']))
  const [difficulty, setDifficulty] = useState<Difficulty>('beginner')
  const [goal, setGoal] = useState<Goal>('muscle')
  const plan = useMemo(() => generateWorkout({ muscles, equipment, difficulty, goal }), [muscles, equipment, difficulty, goal])

  return (
    <main className="page page-narrow">
      <h1>{t(app.locale, 'todayWorkout')}</h1>
      {step === 0 && (
        <section className="hero-choice">
          <button type="button" className={`card choice ${app.gender === 'male' ? 'selected' : ''}`} onClick={() => { app.setGender('male'); setStep(1) }}>{t(app.locale, 'male')}</button>
          <button type="button" className={`card choice ${app.gender === 'female' ? 'selected' : ''}`} onClick={() => { app.setGender('female'); setStep(1) }}>{t(app.locale, 'female')}</button>
        </section>
      )}
      {step === 1 && (
        <section className="stack">
          <h2>{t(app.locale, 'goal')}</h2>
          <div className="chip-grid">
            {(Object.keys(goalLabel[app.locale]) as Goal[]).map((item) => (
              <button key={item} type="button" className={`chip ${goal === item ? 'selected' : ''}`} onClick={() => setGoal(item)}>{goalLabel[app.locale][item]}</button>
            ))}
          </div>
          <h2>{t(app.locale, 'experience')}</h2>
          <select value={difficulty} onChange={(event) => setDifficulty(event.target.value as Difficulty)}>
            {(Object.keys(difficultyLabel[app.locale]) as Difficulty[]).map((item) => <option key={item} value={item}>{difficultyLabel[app.locale][item]}</option>)}
          </select>
          <h2>{t(app.locale, 'equipment')}</h2>
          <div className="check-grid">
            {equipmentList.filter((item) => item.id !== 'featured' && item.id !== 'recovery').map((item) => (
              <label key={item.id} className="check">
                <input type="checkbox" checked={equipment.includes(item.id)} onChange={() => setEquipment((current) => {
                  const next = current.includes(item.id) ? current.filter((value) => value !== item.id) : [...current, item.id]
                  app.setEquipment(next.length > 0 ? next : ['featured'])
                  return next
                })} />
                {item[app.locale]}
              </label>
            ))}
          </div>
          <h2>{t(app.locale, 'muscles')}</h2>
          <div className="chip-grid">
            {directoryMuscles.map((muscle) => (
              <button key={muscle.id} type="button" className="chip" onClick={() => setMuscles((current) => current.includes(muscle.id) ? current.filter((id) => id !== muscle.id) : [...current, muscle.id])}>
                {muscles.includes(muscle.id) ? '✓ ' : ''}{muscle[app.locale]}
              </button>
            ))}
          </div>
          <button type="button" className="solid" onClick={() => setStep(2)}>{t(app.locale, 'generate')}</button>
        </section>
      )}
      {step === 2 && (
        <section className="stack">
          <p>{plan.length} {t(app.locale, 'exercises')} · {estimateMinutes(plan)} {t(app.locale, 'minutes')}</p>
          <h2>{t(app.locale, 'weeklyVolume')}</h2>
          <VolumeList items={[plan]} locale={app.locale} />
          <ol>
            {plan.map((item) => <li key={item.slug}>{getExercise(item.slug)?.name[app.locale]} · {item.sets} × {item.reps}</li>)}
          </ol>
          <button
            type="button"
            className="solid"
            onClick={() => {
              const id = `gen-${Date.now()}`
              app.saveWorkout({ id, name: t(app.locale, 'todayWorkout'), items: plan, createdAt: new Date().toISOString() })
              app.setDraft({ name: t(app.locale, 'todayWorkout'), items: plan })
              navigate('/my-workouts')
            }}
          >
            {t(app.locale, 'saveWorkout')}
          </button>
        </section>
      )}
    </main>
  )
}

export function RoutineGeneratorPage() {
  const app = useApp()
  const [step, setStep] = useState(0)
  const [goal, setGoal] = useState<Goal>('muscle')
  const [difficulty, setDifficulty] = useState<Difficulty>('beginner')
  const [days, setDays] = useState(3)
  const [equipment, setEquipment] = useState<EquipmentId[]>(() => usableEquipment(app.equipment, ['dumbbells']))
  const dayPlans = Array.from({ length: days }, (_, index) => generateWorkout({
    muscles: index % 2 === 0 ? ['chest', 'shoulders', 'triceps'] : ['quads', 'lats', 'abdominals'],
    equipment,
    difficulty,
    goal,
  }))

  return (
    <main className="page page-narrow">
      <h1>{t(app.locale, 'weeklyPlan')}</h1>
      {step < 4 && <p>{step + 1} / 4</p>}
      {step === 0 && (
        <div className="chip-grid">
          {(Object.keys(goalLabel[app.locale]) as Goal[]).map((item) => (
            <button key={item} type="button" className="chip" onClick={() => { setGoal(item); setStep(1) }}>{goalLabel[app.locale][item]}</button>
          ))}
        </div>
      )}
      {step === 1 && (
        <div className="chip-grid">
          {(Object.keys(difficultyLabel[app.locale]) as Difficulty[]).map((item) => (
            <button key={item} type="button" className="chip" onClick={() => { setDifficulty(item); setStep(2) }}>{difficultyLabel[app.locale][item]}</button>
          ))}
        </div>
      )}
      {step === 2 && (
        <div className="toolbar">
          {[3, 4, 5, 6].map((value) => (
            <button key={value} type="button" className="pill" onClick={() => { setDays(value); setStep(3) }}>{value}</button>
          ))}
        </div>
      )}
      {step === 3 && (
        <div className="stack">
          <div className="check-grid">
            {equipmentList.filter((item) => !['featured', 'recovery'].includes(item.id)).map((item) => (
              <label key={item.id} className="check">
                <input type="checkbox" checked={equipment.includes(item.id)} onChange={() => setEquipment((current) => {
                  const next = current.includes(item.id) ? current.filter((value) => value !== item.id) : [...current, item.id]
                  app.setEquipment(next.length > 0 ? next : ['featured'])
                  return next
                })} />
                {item[app.locale]}
              </label>
            ))}
          </div>
          <button type="button" className="solid" onClick={() => setStep(4)}>{t(app.locale, 'generate')}</button>
        </div>
      )}
      {step === 4 && (
        <div className="stack">
          <article className="panel">
            <h2>{t(app.locale, 'weeklyVolume')}</h2>
            <VolumeList items={dayPlans} locale={app.locale} weekly />
          </article>
          {dayPlans.map((plan, index) => (
            <article key={index} className="panel">
              <h2>{app.locale === 'pt' ? `Dia ${index + 1}` : `Day ${index + 1}`}</h2>
              <ul>{plan.map((item) => <li key={item.slug}>{getExercise(item.slug)?.name[app.locale]} · {item.sets} × {item.reps}</li>)}</ul>
              <VolumeList items={[plan]} locale={app.locale} />
            </article>
          ))}
          <button
            type="button"
            className="solid"
            onClick={() => {
              dayPlans.forEach((plan, index) => {
                app.saveWorkout({ id: `routine-${Date.now()}-${index}`, name: `${t(app.locale, 'weeklyPlan')} ${index + 1}`, items: plan, createdAt: new Date().toISOString() })
              })
            }}
          >
            {t(app.locale, 'saveWorkout')}
          </button>
        </div>
      )}
    </main>
  )
}

export function WorkoutBuilderPage() {
  const app = useApp()
  const [params] = useSearchParams()
  const loaded = app.myWorkouts.find((workout) => workout.id === params.get('load'))
  const [name, setName] = useState(loaded?.name ?? app.draft.name)
  const [items, setItems] = useState<WorkoutItem[]>(loaded?.items ?? app.draft.items)
  const [query, setQuery] = useState('')
  const usable: EquipmentId[] = app.equipment.filter((id) => id !== 'featured' && id !== 'recovery')
  const matches = exercises.filter((exercise) => {
    const nameOk = exercise.name[app.locale].toLowerCase().includes(query.toLowerCase())
    const equipmentOk = usable.length === 0 || usable.includes(exercise.equipment) || exercise.equipment === 'bodyweight'
    return nameOk && equipmentOk
  }).slice(0, 6)
  const primary = items.flatMap((item) => getExercise(item.slug)?.primary ?? [])
  const [swapIndex, setSwapIndex] = useState<number | null>(null)

  function update(next: WorkoutItem[], nextName = name) {
    setItems(next)
    setName(nextName)
    app.setDraft({ name: nextName, items: next })
  }

  return (
    <main className="page">
      <div className="split split-reverse">
        <aside className="panel">
          <BodyMapPair gender={app.gender} highlight={{ primary }} />
          <h3>{t(app.locale, 'summary')}</h3>
          {items.length === 0 ? <p className="lead">{t(app.locale, 'emptyWorkout')}</p> : (
            <>
              <p>{items.length} {t(app.locale, 'exercises')} · {items.reduce((sum, item) => sum + item.sets, 0)} {t(app.locale, 'sets')} · {estimateMinutes(items)} {t(app.locale, 'minutes')}</p>
              <h3>{t(app.locale, 'weeklyVolume')}</h3>
              <VolumeList items={[items]} locale={app.locale} />
            </>
          )}
        </aside>
        <section className="stack">
          <h1>{t(app.locale, 'buildManual')}</h1>
          <label className="field">{t(app.locale, 'workoutName')}
            <input value={name} onChange={(event) => update(items, event.target.value)} />
          </label>
          {items.map((item, index) => (
            <div key={`${item.slug}-${index}`} className="panel stack">
              <div className="toolbar">
                <strong>{getExercise(item.slug)?.name[app.locale]}</strong>
                <input type="number" min={1} value={item.sets} onChange={(event) => update(items.map((entry, itemIndex) => itemIndex === index ? { ...entry, sets: Number(event.target.value) } : entry))} />
                <input value={item.reps} onChange={(event) => update(items.map((entry, itemIndex) => itemIndex === index ? { ...entry, reps: event.target.value } : entry))} />
                <button type="button" className="ghost" onClick={() => setSwapIndex(swapIndex === index ? null : index)}>{t(app.locale, 'swap')}</button>
                <button type="button" className="ghost" onClick={() => update(items.filter((_, itemIndex) => itemIndex !== index))}>{t(app.locale, 'remove')}</button>
              </div>
              {swapIndex === index && (
                <div className="stack">
                  {alternativesFor(item.slug, app.equipment).map((option) => (
                    <button key={option.slug} type="button" className="ghost" onClick={() => { update(items.map((entry, itemIndex) => itemIndex === index ? { ...entry, slug: option.slug } : entry)); setSwapIndex(null) }}>
                      {option.name[app.locale]}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t(app.locale, 'searchPlaceholder')} />
          {matches.map((exercise) => (
            <button key={exercise.slug} type="button" className="ghost" onClick={() => update([...items, { slug: exercise.slug, sets: 3, reps: '10' }])}>
              + {exercise.name[app.locale]}
            </button>
          ))}
          <button
            type="button"
            className="solid"
            disabled={!name.trim() || items.length === 0}
            onClick={() => app.saveWorkout({ id: `custom-${Date.now()}`, name: name.trim(), items, createdAt: new Date().toISOString() })}
          >
            {t(app.locale, 'saveWorkout')}
          </button>
        </section>
      </div>
    </main>
  )
}
