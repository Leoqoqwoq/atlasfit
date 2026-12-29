import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BodyMap } from '../components/BodyMap'
import { useApp } from '../context/AppContext'
import { featuredExercises, muscleFunction } from '../data/guides'
import { equipmentList, muscleLabel } from '../data/muscles'
import { t } from '../lib/i18n'
import { filterExercises } from '../lib/plan'
import type { EquipmentId, MuscleId } from '../types'

export function HomePage() {
  const app = useApp()
  const [advanced, setAdvanced] = useState(false)
  const [joints, setJoints] = useState(false)
  const [picked, setPicked] = useState<MuscleId | null>(null)
  const [side, setSide] = useState<'front' | 'back'>('front')
  const equipment = app.equipment
  const equipmentQuery = equipment.length > 0 && !equipment.includes('featured') ? `equipment=${equipment.join(',')}` : ''
  const starters = picked ? (() => {
    const preferred = featuredExercises(picked).filter((exercise) => equipment.includes('featured') || equipment.includes(exercise.equipment))
    return preferred.length > 0 ? preferred : filterExercises({ muscle: picked, equipment }).slice(0, 4)
  })() : []

  function toggleEquipment(id: EquipmentId) {
    if (id === 'featured') {
      app.setEquipment(['featured'])
      return
    }
    const withoutFeatured = equipment.filter((item) => item !== 'featured')
    const next = withoutFeatured.includes(id) ? withoutFeatured.filter((item) => item !== id) : [...withoutFeatured, id]
    app.setEquipment(next.length > 0 ? next : ['featured'])
  }

  return (
    <main className="page">
      <header className="home-hero">
        <p className="kicker">AtlasFit</p>
        <h1>{t(app.locale, 'tagline')}</h1>
      </header>
      <div className="home-grid">
        <section>
          <div className="map-stage">
            <div className="desktop-maps maps">
              <BodyMap view="front" gender={app.gender} advanced={advanced} jointsOn={joints} query={equipmentQuery} onPick={setPicked} />
              <BodyMap view="back" gender={app.gender} advanced={advanced} jointsOn={joints} query={equipmentQuery} onPick={setPicked} />
            </div>
            <div className="mobile-only">
              <div className="toolbar">
                <button type="button" className="pill" onClick={() => app.setGender(app.gender === 'male' ? 'female' : 'male')}>
                  {app.gender === 'male' ? t(app.locale, 'male') : t(app.locale, 'female')}
                </button>
                <button type="button" className="pill" onClick={() => setAdvanced((value) => !value)}>
                  {advanced ? t(app.locale, 'advanced') : t(app.locale, 'standard')}
                </button>
                <button type="button" className="pill" onClick={() => setSide((value) => (value === 'front' ? 'back' : 'front'))}>
                  {side === 'front' ? t(app.locale, 'showBack') : t(app.locale, 'showFront')}
                </button>
              </div>
              <div className="maps">
                <BodyMap view={side} gender={app.gender} advanced={advanced} jointsOn={joints} query={equipmentQuery} onPick={setPicked} />
              </div>
            </div>
          </div>
          {picked && (
            <article className="panel stack" style={{ marginTop: 16 }}>
              <h2>{muscleLabel(picked, app.locale)}</h2>
              <p><strong>{t(app.locale, 'muscleFunction')}:</strong> {muscleFunction(picked, app.locale)}</p>
              <div className="chip-grid">
                {starters.map((exercise) => (
                  <Link key={exercise.slug} className="chip" to={`/exercise/${exercise.slug}`}>{exercise.name[app.locale]}</Link>
                ))}
              </div>
              <Link className="solid pill" to={`/exercises/${picked}${equipmentQuery ? `?${equipmentQuery}` : ''}`}>{t(app.locale, 'seeAll')}</Link>
            </article>
          )}
          {equipment.length > 0 && !equipment.includes('featured') && (
            <p className="lead">
              <Link to={`/exercises?equipment=${equipment.join(',')}`}>{t(app.locale, 'explore')}</Link>
            </p>
          )}
          <p className="lead">{t(app.locale, 'savedEquipment')}</p>
        </section>
        <aside className="stack">
          <div className="panel">
            <div className="switch-row">
              <span>{app.gender === 'male' ? t(app.locale, 'male') : t(app.locale, 'female')}</span>
              <button type="button" className="switch" role="switch" aria-checked={app.gender === 'male'} aria-label={t(app.locale, 'male')} onClick={() => app.setGender(app.gender === 'male' ? 'female' : 'male')} />
            </div>
            <div className="switch-row">
              <span>{t(app.locale, 'advanced')}</span>
              <button type="button" className="switch" role="switch" aria-checked={advanced} aria-label={t(app.locale, 'advanced')} onClick={() => setAdvanced((value) => !value)} />
            </div>
            <div className="switch-row">
              <span>{t(app.locale, 'joints')}</span>
              <button type="button" className="switch" role="switch" aria-checked={joints} aria-label={t(app.locale, 'joints')} onClick={() => setJoints((value) => !value)} />
            </div>
          </div>
          <div className="panel">
            <h3>{t(app.locale, 'equipment')}</h3>
            <div className="check-grid">
              {equipmentList.map((item) => (
                <label key={item.id} className="check">
                  <input
                    type="checkbox"
                    checked={equipment.includes(item.id)}
                    disabled={item.id === 'recovery'}
                    onChange={() => toggleEquipment(item.id)}
                  />
                  {item[app.locale]}
                </label>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </main>
  )
}
