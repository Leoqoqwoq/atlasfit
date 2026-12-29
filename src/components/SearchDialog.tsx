import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { exercises } from '../data/exercises'
import { t } from '../lib/i18n'

export function SearchDialog() {
  const { searchOpen, setSearchOpen, locale } = useApp()
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return exercises.slice(0, 8)
    return exercises.filter((exercise) => `${exercise.name.pt} ${exercise.name.en}`.toLowerCase().includes(q)).slice(0, 12)
  }, [query])

  if (!searchOpen) return null

  return (
    <div className="overlay" onClick={() => setSearchOpen(false)}>
      <div className="dialog" role="dialog" aria-modal="true" aria-label={t(locale, 'search')} onClick={(event) => event.stopPropagation()}>
        <input
          autoFocus
          value={query}
          placeholder={t(locale, 'searchPlaceholder')}
          onChange={(event) => setQuery(event.target.value)}
        />
        <div className="stack" style={{ marginTop: 8 }}>
          {results.map((exercise) => (
            <button
              key={exercise.slug}
              className="option"
              onClick={() => {
                setSearchOpen(false)
                navigate(`/exercise/${exercise.slug}`)
              }}
            >
              {exercise.name[locale]}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
