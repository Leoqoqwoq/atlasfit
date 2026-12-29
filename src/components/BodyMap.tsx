import { useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Body, { type ExtendedBodyPart, type Slug } from 'react-muscle-highlighter'
import { useApp } from '../context/AppContext'
import { muscleLabel, muscles } from '../data/muscles'
import type { Gender, MuscleId } from '../types'

type View = 'front' | 'back'
type Highlight = { primary?: string[]; secondary?: string[]; tertiary?: string[] }
type Point = { x: number; y: number }
type Box = { x: number; y: number; w: number; h: number }

const ALL_SLUGS: Slug[] = [
  'abs', 'adductors', 'ankles', 'biceps', 'calves', 'chest', 'deltoids', 'feet', 'forearm', 'gluteal',
  'hamstring', 'hands', 'hair', 'head', 'knees', 'lower-back', 'neck', 'obliques', 'quadriceps',
  'tibialis', 'trapezius', 'triceps', 'upper-back',
]

const slugToMuscle: Partial<Record<Slug, MuscleId>> = {
  abs: 'abdominals',
  adductors: 'groin',
  biceps: 'biceps',
  calves: 'calves',
  chest: 'chest',
  deltoids: 'shoulders',
  feet: 'feet',
  forearm: 'forearms',
  gluteal: 'glutes',
  hamstring: 'hamstrings',
  hands: 'hands',
  'lower-back': 'lowerback',
  neck: 'neck',
  obliques: 'obliques',
  quadriceps: 'quads',
  tibialis: 'tibialis',
  trapezius: 'traps',
  triceps: 'triceps',
  'upper-back': 'lats',
}

const muscleToSlug = new Map<string, Slug>(
  Object.entries(slugToMuscle).map(([slug, muscle]) => [muscle, slug as Slug]),
)

const COLORS = { primary: '#e35d4f', secondary: '#e0a15a', tertiary: '#e6d36a' }

function rootMuscle(id: string) {
  return muscles.find((muscle) => muscle.id === id)?.parent ?? id
}

function slugFor(id: string): Slug | undefined {
  if (id === 'traps-middle') return 'upper-back'
  return muscleToSlug.get(rootMuscle(id))
}

function subMuscles(id: MuscleId, view: View) {
  const all = muscles.filter((muscle) => muscle.parent === id)
  const visible = all.filter((muscle) => muscle.view === view || muscle.view === 'both')
  const children = visible.length > 0 ? visible : all
  if (id === 'lats') {
    const middle = muscles.find((muscle) => muscle.id === 'traps-middle')
    if (middle) children.push(middle)
  }
  return children
}

function union(boxes: Box[]): Box | null {
  if (boxes.length === 0) return null
  const x = Math.min(...boxes.map((box) => box.x))
  const y = Math.min(...boxes.map((box) => box.y))
  const right = Math.max(...boxes.map((box) => box.x + box.w))
  const bottom = Math.max(...boxes.map((box) => box.y + box.h))
  return { x, y, w: right - x, h: bottom - y }
}

function jointPoints(svg: SVGSVGElement, view: View): Point[] {
  const viewBox = svg.viewBox.baseVal
  const center = viewBox.x + viewBox.width / 2
  const boxesOf = (slug: Slug) =>
    [...svg.querySelectorAll<SVGPathElement>(`path[id="${slug}"]`)].map((path) => {
      const box = path.getBBox()
      return { x: box.x, y: box.y, w: box.width, h: box.height }
    })
  const side = (slug: Slug, left: boolean) =>
    union(boxesOf(slug).filter((box) => (box.x + box.w / 2 < center) === left))

  const points: Point[] = []
  const neck = union(boxesOf('neck'))
  if (neck) points.push({ x: neck.x + neck.w / 2, y: neck.y + neck.h * 0.55 })

  for (const left of [true, false]) {
    const shoulder = side('deltoids', left)
    const upperArm = side(view === 'front' ? 'biceps' : 'triceps', left)
    const forearm = side('forearm', left)
    const hand = side('hands', left)
    const thigh = side(view === 'front' ? 'quadriceps' : 'hamstring', left)
    const calf = side('calves', left)
    const foot = side('feet', left)

    if (shoulder) points.push({ x: shoulder.x + shoulder.w / 2, y: shoulder.y + shoulder.h * 0.45 })
    if (upperArm && forearm) {
      points.push({ x: (upperArm.x + upperArm.w / 2 + forearm.x + forearm.w / 2) / 2, y: (upperArm.y + upperArm.h + forearm.y) / 2 })
    }
    if (forearm && hand) {
      points.push({ x: (forearm.x + forearm.w / 2 + hand.x + hand.w / 2) / 2, y: (forearm.y + forearm.h + hand.y) / 2 })
    }
    if (thigh) points.push({ x: thigh.x + thigh.w / 2, y: thigh.y + thigh.h * 0.08 })
    if (thigh && calf) {
      points.push({ x: (thigh.x + thigh.w / 2 + calf.x + calf.w / 2) / 2, y: (thigh.y + thigh.h + calf.y) / 2 })
    }
    if (calf && foot) {
      points.push({ x: (calf.x + calf.w / 2 + foot.x + foot.w / 2) / 2, y: (calf.y + calf.h + foot.y) / 2 })
    }
  }
  return points
}

export function BodyMap({
  view,
  gender,
  advanced,
  jointsOn,
  highlight,
  interactive = true,
  query = '',
  onPick,
}: {
  view: View
  gender: Gender
  advanced: boolean
  jointsOn: boolean
  highlight?: Highlight
  interactive?: boolean
  query?: string
  onPick?: (muscle: MuscleId) => void
}) {
  const navigate = useNavigate()
  const { locale } = useApp()
  const host = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState<Slug | null>(null)
  const [picker, setPicker] = useState<MuscleId | null>(null)
  const [overlay, setOverlay] = useState<{ viewBox: string; points: Point[] }>({ viewBox: '', points: [] })

  const href = (id: MuscleId) => `/exercises/${id}${query ? `?${query}` : ''}`

  const data = useMemo<ExtendedBodyPart[]>(() => {
    const tones = new Map<Slug, string>()
    for (const level of ['tertiary', 'secondary', 'primary'] as const) {
      for (const id of highlight?.[level] ?? []) {
        const slug = slugFor(id)
        if (slug) tones.set(slug, COLORS[level])
      }
    }
    return ALL_SLUGS.map((slug) => {
      const muscle = slugToMuscle[slug]
      let fill = muscle ? 'var(--body-muscle)' : 'var(--body-neutral)'
      if (slug === 'hair') fill = 'var(--body-hair)'
      fill = tones.get(slug) ?? fill
      if (interactive && muscle && (hovered === slug || (advanced && picker === muscle))) fill = 'var(--accent)'
      return { slug, styles: { fill } }
    })
  }, [highlight, interactive, hovered, advanced, picker])

  useLayoutEffect(() => {
    const svg = host.current?.querySelector<SVGSVGElement>('svg')
    if (!svg) return
    svg.setAttribute('role', interactive ? 'group' : 'img')
    svg.setAttribute('aria-label', view === 'front' ? (locale === 'pt' ? 'Frente' : 'Front') : (locale === 'pt' ? 'Costas' : 'Back'))
    const seen = new Set<string>()
    for (const path of svg.querySelectorAll<SVGPathElement>('path[id]')) {
      const muscle = slugToMuscle[path.id as Slug]
      if (!interactive || !muscle) {
        path.style.cursor = 'default'
        path.removeAttribute('tabindex')
        path.removeAttribute('role')
        path.removeAttribute('aria-label')
        continue
      }
      path.dataset.muscle = muscle
      if (seen.has(path.id)) {
        path.setAttribute('aria-hidden', 'true')
        continue
      }
      seen.add(path.id)
      path.setAttribute('tabindex', '0')
      path.setAttribute('role', 'link')
      path.setAttribute('aria-label', muscleLabel(muscle, locale))
    }
    if (jointsOn) {
      setOverlay({ viewBox: svg.getAttribute('viewBox') ?? '', points: jointPoints(svg, view) })
    }
  }, [view, gender, interactive, locale, jointsOn])

  function select(slug: Slug | undefined) {
    const muscle = slug ? slugToMuscle[slug] : undefined
    if (!interactive || !muscle) return
    if (advanced && subMuscles(muscle, view).length > 0) {
      setPicker(muscle)
      onPick?.(muscle)
      return
    }
    if (onPick) {
      onPick(muscle)
      return
    }
    navigate(href(muscle))
  }

  function slugFrom(target: EventTarget): Slug | null {
    const id = target instanceof SVGPathElement ? (target.id as Slug) : null
    return id && slugToMuscle[id] ? id : null
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape') setPicker(null)
    const slug = slugFrom(event.target)
    if (slug && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault()
      select(slug)
    }
  }

  const hoveredMuscle = hovered ? slugToMuscle[hovered] : undefined
  const choices = advanced && picker ? subMuscles(picker, view) : []

  return (
    <div
      className={`bodymap ${interactive ? 'interactive' : ''}`}
      ref={host}
      onMouseOver={(event: MouseEvent<HTMLDivElement>) => interactive && setHovered(slugFrom(event.target))}
      onMouseLeave={() => setHovered(null)}
      onFocus={(event) => interactive && setHovered(slugFrom(event.target))}
      onBlur={() => setHovered(null)}
      onKeyDown={onKeyDown}
    >
      <Body
        key={`${gender}-${view}`}
        data={data}
        side={view}
        gender={gender}
        border="var(--body-outline)"
        onBodyPartPress={interactive ? (part) => select(part.slug) : undefined}
      />
      {jointsOn && overlay.viewBox && (
        <svg className="joint-layer" viewBox={overlay.viewBox} aria-hidden="true">
          {overlay.points.map((point, index) => (
            <circle key={index} className="joint" cx={point.x} cy={point.y} r="13" />
          ))}
        </svg>
      )}
      {interactive && hoveredMuscle && choices.length === 0 && (
        <span className="muscle-tip">{muscleLabel(hoveredMuscle, locale)}</span>
      )}
      {picker && choices.length > 0 && (
        <div className="muscle-picker" role="group" aria-label={muscleLabel(picker, locale)}>
          <div className="muscle-picker-head">
            <strong>{muscleLabel(picker, locale)}</strong>
            <button type="button" aria-label={locale === 'pt' ? 'Fechar' : 'Close'} onClick={() => setPicker(null)}>×</button>
          </div>
          {onPick ? (
            <button type="button" className="ghost" onClick={() => { onPick(picker); setPicker(null) }}>{locale === 'pt' ? 'Ver todo o grupo' : 'See whole group'}</button>
          ) : (
            <Link to={href(picker)}>{locale === 'pt' ? 'Ver todo o grupo' : 'See whole group'}</Link>
          )}
          {choices.map((child) => (
            onPick ? (
              <button key={child.id} type="button" className="ghost" onClick={() => { onPick(child.id); setPicker(null) }}>{child[locale]}</button>
            ) : (
              <Link key={child.id} to={href(child.id)}>{child[locale]}</Link>
            )
          ))}
        </div>
      )}
    </div>
  )
}

export function BodyMapPair({ gender, highlight }: { gender: Gender; highlight: Highlight }) {
  return (
    <div className="bodymap-pair">
      <BodyMap view="front" gender={gender} advanced={false} jointsOn={false} interactive={false} highlight={highlight} />
      <BodyMap view="back" gender={gender} advanced={false} jointsOn={false} interactive={false} highlight={highlight} />
    </div>
  )
}
