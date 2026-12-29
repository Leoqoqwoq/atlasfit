import { useMemo, useState } from 'react'
import { useApp } from '../context/AppContext'
import { caloriePlan, macroPlan, oneRepMax, trainingZones, type Activity, type CalorieGoal, type MacroSplit, type Sex, type Units } from '../lib/calc'
import { t } from '../lib/i18n'

export function CaloriePage() {
  const { locale } = useApp()
  const [sex, setSex] = useState<Sex>('male')
  const [units, setUnits] = useState<Units>('metric')
  const [age, setAge] = useState(32)
  const [height, setHeight] = useState(178)
  const [weight, setWeight] = useState(82)
  const [activity, setActivity] = useState<Activity>('moderate')
  const [goal, setGoal] = useState<CalorieGoal>('maintain')
  const [result, setResult] = useState(() => caloriePlan({ sex: 'male', age: 32, height: 178, weight: 82, units: 'metric', activity: 'moderate', goal: 'maintain' }))
  const percent = Math.min(100, Math.round((result.target / 4000) * 100))

  return (
    <main className="page page-narrow">
      <h1>{t(locale, 'calorie')}</h1>
      <div className="form-grid">
        <form className="panel stack" onSubmit={(event) => { event.preventDefault(); setResult(caloriePlan({ sex, age, height, weight, units, activity, goal })) }}>
          <h2>{t(locale, 'yourDetails')}</h2>
          <div className="toolbar">
            <button type="button" className={sex === 'male' ? 'solid' : 'ghost'} onClick={() => setSex('male')}>{t(locale, 'male')}</button>
            <button type="button" className={sex === 'female' ? 'solid' : 'ghost'} onClick={() => setSex('female')}>{t(locale, 'female')}</button>
          </div>
          <div className="toolbar">
            <button type="button" className={units === 'metric' ? 'solid' : 'ghost'} onClick={() => setUnits('metric')}>Metric</button>
            <button type="button" className={units === 'imperial' ? 'solid' : 'ghost'} onClick={() => setUnits('imperial')}>Imperial</button>
          </div>
          <label className="field">{t(locale, 'age')}<div className="range-row"><input type="number" min={13} max={80} value={age} onChange={(event) => setAge(Number(event.target.value))} /><input type="range" min={13} max={80} value={age} onChange={(event) => setAge(Number(event.target.value))} /></div></label>
          <label className="field">{t(locale, 'height')}<div className="range-row"><input type="number" value={height} onChange={(event) => setHeight(Number(event.target.value))} /><input type="range" min={units === 'metric' ? 120 : 48} max={units === 'metric' ? 220 : 86} value={height} onChange={(event) => setHeight(Number(event.target.value))} /></div></label>
          <label className="field">{t(locale, 'weight')}<div className="range-row"><input type="number" value={weight} onChange={(event) => setWeight(Number(event.target.value))} /><input type="range" min={units === 'metric' ? 30 : 66} max={units === 'metric' ? 300 : 660} value={weight} onChange={(event) => setWeight(Number(event.target.value))} /></div></label>
          <label className="field">{t(locale, 'activity')}
            <select value={activity} onChange={(event) => setActivity(event.target.value as Activity)}>
              <option value="sedentary">Sedentary</option>
              <option value="light">Light</option>
              <option value="moderate">Moderate</option>
              <option value="active">Active</option>
              <option value="very">Very active</option>
            </select>
          </label>
          <div className="toolbar">
            <button type="button" className={goal === 'lose' ? 'accent pill' : 'ghost'} onClick={() => setGoal('lose')}>{t(locale, 'lose')}</button>
            <button type="button" className={goal === 'maintain' ? 'accent pill' : 'ghost'} onClick={() => setGoal('maintain')}>{t(locale, 'maintain')}</button>
            <button type="button" className={goal === 'gain' ? 'accent pill' : 'ghost'} onClick={() => setGoal('gain')}>{t(locale, 'gain')}</button>
          </div>
          <button className="solid" type="submit">{t(locale, 'calculate')}</button>
        </form>
        <section className="panel">
          <div className="gauge" style={{ ['--p' as string]: `${percent}%` }}>
            <strong>{result.target}</strong>
          </div>
          <p style={{ textAlign: 'center' }}>{t(locale, 'dailyTarget')}</p>
          <div className="meta-row"><span>BMR</span><strong>{result.bmr}</strong></div>
          <div className="meta-row"><span>{t(locale, 'maintain')}</span><strong>{result.maintenance}</strong></div>
          <div className="meta-row"><span>{t(locale, 'lose')}</span><strong>{result.lose}</strong></div>
          <div className="meta-row"><span>{t(locale, 'gain')}</span><strong>{result.gain}</strong></div>
        </section>
      </div>
    </main>
  )
}

export function MacroPage() {
  const { locale } = useApp()
  const [calories, setCalories] = useState(2000)
  const [split, setSplit] = useState<MacroSplit>('balanced')
  const [meals, setMeals] = useState(3)
  const plan = useMemo(() => macroPlan(calories, split, meals), [calories, split, meals])
  return (
    <main className="page page-narrow">
      <h1>{t(locale, 'macro')}</h1>
      <div className="form-grid">
        <section className="panel stack">
          <label className="field">{t(locale, 'calories')}<input type="number" min={800} value={calories} onChange={(event) => setCalories(Number(event.target.value))} /></label>
          <label className="field">Split
            <select value={split} onChange={(event) => setSplit(event.target.value as MacroSplit)}>
              <option value="balanced">40 / 30 / 30</option>
              <option value="lowcarb">20 / 40 / 40</option>
              <option value="highprotein">30 / 40 / 30</option>
              <option value="keto">5 / 25 / 70</option>
            </select>
          </label>
          <div className="toolbar">
            <button type="button" className="ghost" onClick={() => setMeals((value) => Math.max(1, value - 1))}>-</button>
            <span>{meals} {t(locale, 'meals')}</span>
            <button type="button" className="ghost" onClick={() => setMeals((value) => value + 1)}>+</button>
          </div>
        </section>
        <section className="panel">
          <div className="meta-row"><span>Carbs</span><strong>{plan.carbs} g</strong></div>
          <div className="meta-row"><span>Protein</span><strong>{plan.protein} g</strong></div>
          <div className="meta-row"><span>Fat</span><strong>{plan.fat} g</strong></div>
          <h3>{t(locale, 'meals')}</h3>
          <p>{plan.perMeal.carbs} g · {plan.perMeal.protein} g · {plan.perMeal.fat} g</p>
        </section>
      </div>
    </main>
  )
}

export function OneRmPage() {
  const { locale } = useApp()
  const [weight, setWeight] = useState(80)
  const [reps, setReps] = useState(8)
  const [max, setMax] = useState(() => Math.round(oneRepMax(80, 8)))
  const zones = trainingZones(max)
  return (
    <main className="page page-narrow">
      <h1>{t(locale, 'oneRm')}</h1>
      <div className="form-grid">
        <form className="panel stack" onSubmit={(event) => { event.preventDefault(); setMax(Math.round(oneRepMax(weight, reps))) }}>
          <label className="field">{t(locale, 'liftWeight')}<input type="number" min={1} value={weight} onChange={(event) => setWeight(Number(event.target.value))} /></label>
          <label className="field">{t(locale, 'reps')}<input type="number" min={1} max={15} value={reps} onChange={(event) => setReps(Number(event.target.value))} /></label>
          <button className="solid" type="submit">{t(locale, 'calculate')}</button>
        </form>
        <section className="panel">
          <p>{t(locale, 'estimated')}</p>
          <h2>{max} kg</h2>
          {zones.map((zone) => (
            <div key={zone.id} className="meta-row"><span>{zone.id}</span><strong>{zone.low}–{zone.high} kg</strong></div>
          ))}
        </section>
      </div>
    </main>
  )
}
