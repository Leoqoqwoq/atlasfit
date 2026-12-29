import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { readStore, writeStore } from '../lib/storage'
import { t } from '../lib/i18n'

function validEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function SignInPage() {
  const app = useApp()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    if (!validEmail(email)) return setError(t(app.locale, 'invalidEmail'))
    if (password.length < 8) return setError(t(app.locale, 'shortPassword'))
    const result = app.login(email.trim().toLowerCase(), password)
    if (result) return setError(t(app.locale, 'badLogin'))
    navigate('/')
  }

  return (
    <main className="auth-wrap">
      <form className="card auth-card" onSubmit={onSubmit}>
        <Link to="/" className="brand"><span className="brand-mark">AF</span>AtlasFit</Link>
        <h1>{t(app.locale, 'signIn')}</h1>
        <p className="lead">{t(app.locale, 'oauthNote')}</p>
        <label className="field">{t(app.locale, 'email')}<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>
        <label className="field">{t(app.locale, 'password')}<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required /></label>
        {error && <p className="error">{error}</p>}
        <button className="solid" type="submit">{t(app.locale, 'login')}</button>
        <Link to="/signup">{t(app.locale, 'noAccount')}</Link>
      </form>
    </main>
  )
}

export function SignUpPage() {
  const app = useApp()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [terms, setTerms] = useState(false)
  const [newsletter, setNewsletter] = useState(true)
  const [error, setError] = useState('')

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    if (!name.trim()) return setError(t(app.locale, 'required'))
    if (!validEmail(email)) return setError(t(app.locale, 'invalidEmail'))
    if (password.length < 8) return setError(t(app.locale, 'shortPassword'))
    if (!terms) return setError(t(app.locale, 'termsRequired'))
    const result = app.register({ name: name.trim(), email: email.trim().toLowerCase(), password })
    if (result) return setError(t(app.locale, 'emailUsed'))
    writeStore('newsletter', newsletter)
    app.setNotice(t(app.locale, 'accountCreated'))
    navigate('/')
  }

  return (
    <main className="auth-wrap">
      <form className="card auth-card" onSubmit={onSubmit}>
        <Link to="/" className="brand"><span className="brand-mark">AF</span>AtlasFit</Link>
        <h1>{t(app.locale, 'createAccount')}</h1>
        <label className="field">{t(app.locale, 'name')}<input value={name} onChange={(event) => setName(event.target.value)} required /></label>
        <label className="field">{t(app.locale, 'email')}<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>
        <label className="field">{t(app.locale, 'password')}<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required /></label>
        <label className="check"><input type="checkbox" checked={terms} onChange={(event) => setTerms(event.target.checked)} />{t(app.locale, 'acceptTerms')}</label>
        <label className="check"><input type="checkbox" checked={newsletter} onChange={(event) => setNewsletter(event.target.checked)} />{t(app.locale, 'newsletter')}</label>
        {error && <p className="error">{error}</p>}
        <button className="solid" type="submit">{t(app.locale, 'register')}</button>
        <Link to="/auth/signin">{t(app.locale, 'haveAccount')}</Link>
      </form>
    </main>
  )
}

export function PremiumPage() {
  const app = useApp()
  const [saved, setSaved] = useState(() => readStore('premium-interest', false))
  return (
    <main className="page page-narrow">
      <h1>{t(app.locale, 'premium')}</h1>
      <p className="lead">{t(app.locale, 'premiumLead')}</p>
      <button
        type="button"
        className="solid"
        onClick={() => {
          writeStore('premium-interest', true)
          setSaved(true)
        }}
      >
        {t(app.locale, 'startTrial')}
      </button>
      {saved && <p>{t(app.locale, 'interestSaved')}</p>}
    </main>
  )
}
