import { createContext, useContext, useEffect, useLayoutEffect, useMemo, useState, type ReactNode } from 'react'
import { readStore, writeStore } from '../lib/storage'
import type { EquipmentId, Gender, Locale, SavedWorkout, ThemeMode, UserAccount, WorkoutItem, WorkoutSession } from '../types'

interface AppState {
  locale: Locale
  theme: ThemeMode
  gender: Gender
  user: UserAccount | null
  favorites: string[]
  myWorkouts: SavedWorkout[]
  draft: { name: string; items: WorkoutItem[] }
  equipment: EquipmentId[]
  sessions: WorkoutSession[]
  searchOpen: boolean
  notice: string
  setLocale: (locale: Locale) => void
  cycleTheme: () => void
  setGender: (gender: Gender) => void
  setSearchOpen: (open: boolean) => void
  setNotice: (notice: string) => void
  register: (account: UserAccount) => string | null
  login: (email: string, password: string) => string | null
  logout: () => void
  toggleFavorite: (slug: string) => boolean
  saveWorkout: (workout: SavedWorkout) => void
  removeWorkout: (id: string) => void
  setDraft: (draft: { name: string; items: WorkoutItem[] }) => void
  setEquipment: (equipment: EquipmentId[]) => void
  saveSession: (session: WorkoutSession) => void
}

const AppContext = createContext<AppState | null>(null)

function applyTheme(theme: ThemeMode) {
  const dark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => readStore<Locale>('locale', 'pt'))
  const [theme, setTheme] = useState<ThemeMode>(() => readStore<ThemeMode>('theme', 'dark'))
  const [gender, setGenderState] = useState<Gender>(() => readStore<Gender>('gender', 'male'))
  const [user, setUser] = useState<UserAccount | null>(() => readStore<UserAccount | null>('session', null))
  const [favorites, setFavorites] = useState<string[]>(() => readStore<string[]>('favorites', []))
  const [myWorkouts, setMyWorkouts] = useState<SavedWorkout[]>(() => readStore<SavedWorkout[]>('workouts', []))
  const [draft, setDraftState] = useState(() => readStore('draft', { name: '', items: [] as WorkoutItem[] }))
  const [equipment, setEquipmentState] = useState<EquipmentId[]>(() => readStore<EquipmentId[]>('equipment', ['featured']))
  const [sessions, setSessions] = useState<WorkoutSession[]>(() => readStore<WorkoutSession[]>('sessions', []))
  const [searchOpen, setSearchOpen] = useState(false)
  const [notice, setNotice] = useState('')

  useLayoutEffect(() => {
    applyTheme(theme)
    writeStore('theme', theme)
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => applyTheme(theme)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = locale === 'pt' ? 'pt-BR' : 'en'
    writeStore('locale', locale)
  }, [locale])

  const value = useMemo<AppState>(() => ({
    locale,
    theme,
    gender,
    user,
    favorites,
    myWorkouts,
    draft,
    equipment,
    sessions,
    searchOpen,
    notice,
    setLocale: setLocaleState,
    cycleTheme: () => setTheme((current) => (current === 'light' ? 'dark' : current === 'dark' ? 'system' : 'light')),
    setGender: (next) => {
      setGenderState(next)
      writeStore('gender', next)
    },
    setSearchOpen,
    setNotice,
    register: (account) => {
      const users = readStore<UserAccount[]>('users', [])
      if (users.some((item) => item.email === account.email)) return 'emailUsed'
      writeStore('users', [...users, account])
      writeStore('session', account)
      setUser(account)
      return null
    },
    login: (email, password) => {
      const users = readStore<UserAccount[]>('users', [])
      const found = users.find((item) => item.email === email && item.password === password)
      if (!found) return 'badLogin'
      writeStore('session', found)
      setUser(found)
      return null
    },
    logout: () => {
      writeStore('session', null)
      setUser(null)
    },
    toggleFavorite: (slug) => {
      if (!user) return false
      setFavorites((current) => {
        const next = current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug]
        writeStore('favorites', next)
        return next
      })
      return true
    },
    saveWorkout: (workout) => {
      setMyWorkouts((current) => {
        const next = [workout, ...current.filter((item) => item.id !== workout.id)]
        writeStore('workouts', next)
        return next
      })
    },
    removeWorkout: (id) => {
      setMyWorkouts((current) => {
        const next = current.filter((item) => item.id !== id)
        writeStore('workouts', next)
        return next
      })
    },
    setDraft: (next) => {
      setDraftState(next)
      writeStore('draft', next)
    },
    setEquipment: (next) => {
      setEquipmentState(next)
      writeStore('equipment', next)
    },
    saveSession: (session) => {
      setSessions((current) => {
        const next = [session, ...current.filter((item) => item.id !== session.id)].slice(0, 40)
        writeStore('sessions', next)
        return next
      })
    },
  }), [locale, theme, gender, user, favorites, myWorkouts, draft, equipment, sessions, searchOpen, notice])

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const value = useContext(AppContext)
  if (!value) throw new Error('AppProvider missing')
  return value
}
