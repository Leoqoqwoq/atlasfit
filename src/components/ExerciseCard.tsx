import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { exerciseVideo } from '../data/videos'
import { difficultyLabel, t } from '../lib/i18n'
import type { Exercise } from '../types'

export function ExerciseCard({ exercise }: { exercise: Exercise }) {
  const app = useApp()
  const favorite = app.favorites.includes(exercise.slug)
  const video = exerciseVideo(exercise.slug)
  const player = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const node = player.current
    if (!node || video?.embed) return
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => {
      if (media.matches) node.pause()
      else void node.play().catch(() => undefined)
    }
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [video?.src, video?.embed])

  async function share() {
    const url = `${window.location.origin}/exercise/${exercise.slug}`
    try {
      await navigator.clipboard.writeText(url)
      app.setNotice(t(app.locale, 'copied'))
      window.setTimeout(() => app.setNotice(''), 1800)
    } catch {
      app.setNotice(url)
    }
  }

  return (
    <article className="card exercise-card">
      <div className="exercise-head">
        <h2><Link to={`/exercise/${exercise.slug}`}>{exercise.name[app.locale]}</Link></h2>
        <div>
          <button
            type="button"
            className="icon-btn"
            aria-label={t(app.locale, 'favorite')}
            onClick={() => {
              if (!app.toggleFavorite(exercise.slug)) app.setNotice(t(app.locale, 'loginRequired'))
              window.setTimeout(() => app.setNotice(''), 1800)
            }}
          >
            {favorite ? '★' : '☆'}
          </button>
          <button type="button" className="icon-btn" aria-label={t(app.locale, 'share')} onClick={share}>↗</button>
        </div>
      </div>
      <div style={{ padding: '8px 16px 0' }}>
        <span className="badge">{difficultyLabel[app.locale][exercise.difficulty]}</span>
      </div>
      {video ? (
        <>
          <div className="demo demo-video">
            {video.embed ? (
              <iframe
                src={video.embed}
                title={video.credit.en}
                loading="lazy"
                allow="fullscreen; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <video
                ref={player}
                src={video.src}
                poster={video.poster}
                muted
                loop
                playsInline
                autoPlay
                preload="metadata"
                aria-label={app.locale === 'pt' ? `Demonstração: ${exercise.name.pt}` : `Demonstration: ${exercise.name.en}`}
              />
            )}
          </div>
          <p className="demo-credit">
            <a href={video.credit.href} target="_blank" rel="noreferrer">{video.credit[app.locale]}</a>
          </p>
          {video.source === 'dvids' && (
            <p className="demo-credit">
              The appearance of U.S. Department of War (DoW) visual information does not imply or constitute DoW endorsement.
            </p>
          )}
        </>
      ) : (
        <div className="demo" aria-hidden="true">
          <div className="demo-frame">
            <svg className="demo-figure" viewBox="0 0 70 120">
              <circle cx="35" cy="14" r="10" fill="currentColor" />
              <path d="M35 26 v34 M35 40 l-16 16 M35 40 l16 16 M35 60 l-12 28 M35 60 l12 28" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="limb" d="M35 40 l18 -8" stroke="currentColor" strokeWidth="4" />
            </svg>
          </div>
          <div className="demo-frame">
            <svg className="demo-figure" viewBox="0 0 70 120">
              <circle cx="28" cy="16" r="10" fill="currentColor" />
              <path d="M30 28 l8 30 M38 58 l-16 26 M38 58 l18 22 M32 40 l-14 8" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="limb" d="M36 42 l16 10" stroke="currentColor" strokeWidth="4" />
            </svg>
          </div>
        </div>
      )}
      <ol className="steps">
        {exercise.steps[app.locale].map((step, index) => (
          <li key={step}>
            <span className="step-num">{index + 1}</span>
            <span>{step}</span>
          </li>
        ))}
      </ol>
    </article>
  )
}
