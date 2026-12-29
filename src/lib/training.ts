import { exercises, getExercise } from '../data/exercises'
import { rootMuscle } from '../data/guides'
import { muscleLabel, muscles } from '../data/muscles'
import type { EquipmentId, Locale, WorkoutItem, WorkoutSession } from '../types'

export function targetReps(reps: string) {
  const numbers = reps.match(/\d+/g)?.map(Number) ?? []
  if (numbers.length === 0) return 0
  return Math.max(...numbers)
}

export function isTimed(reps: string) {
  return /s$/i.test(reps.trim())
}

export function alternativesFor(slug: string, equipment: EquipmentId[] = []) {
  const current = getExercise(slug)
  if (!current) return []
  const usable: EquipmentId[] = equipment.filter((id) => id !== 'featured' && id !== 'recovery')
  return exercises
    .filter((exercise) => exercise.slug !== slug)
    .map((exercise) => {
      const sharedPrimary = exercise.primary.some((muscle) => current.primary.includes(muscle) || current.primary.some((item) => rootMuscle(item) === rootMuscle(muscle)))
      if (!sharedPrimary) return null
      if (usable.length > 0 && !usable.includes(exercise.equipment) && exercise.equipment !== 'bodyweight') return null
      let score = 0
      if (exercise.force === current.force) score += 3
      if (exercise.mechanic === current.mechanic) score += 2
      if (exercise.primary[0] === current.primary[0]) score += 2
      if (usable.length === 0 || usable.includes(exercise.equipment) || exercise.equipment === 'bodyweight') score += 2
      return { exercise, score }
    })
    .filter((item): item is { exercise: NonNullable<typeof item>['exercise']; score: number } => Boolean(item && item.score > 0))
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map((item) => item.exercise)
}

export function volumeByMuscle(items: WorkoutItem[], locale: Locale) {
  const totals = new Map<string, number>()
  for (const item of items) {
    const exercise = getExercise(item.slug)
    if (!exercise) continue
    const roots = new Set(exercise.primary.map((muscle) => rootMuscle(muscle)))
    for (const muscle of roots) totals.set(muscle, (totals.get(muscle) ?? 0) + item.sets)
  }
  return [...totals.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([muscle, sets]) => ({ muscle, label: muscleLabel(muscle, locale), sets }))
}

export function weeklyVolume(days: WorkoutItem[][], locale: Locale) {
  return volumeByMuscle(days.flat(), locale)
}

export function lastPerformance(sessions: WorkoutSession[], slug: string) {
  for (const session of sessions) {
    if (!session.finishedAt) continue
    const entry = session.exercises.find((exercise) => exercise.slug === slug)
    if (!entry) continue
    const done = entry.logged.filter((set) => set.done)
    if (done.length === 0) continue
    return { session, entry, done }
  }
  return null
}

export function progressionHint(sessions: WorkoutSession[], slug: string, reps: string, locale: Locale) {
  const last = lastPerformance(sessions, slug)
  if (!last) {
    return locale === 'pt' ? 'Primeira sessão registrada deste exercício.' : 'First logged session for this exercise.'
  }
  const target = targetReps(reps)
  const completed = last.done.length >= last.entry.sets && last.done.every((set) => targetReps(set.reps) >= target)
  const lastWeight = Math.max(...last.done.map((set) => Number(set.weight) || 0))
  const lastReps = Math.max(...last.done.map((set) => targetReps(set.reps)))
  if (!completed) {
    return locale === 'pt'
      ? `Última vez: ${lastReps} reps${lastWeight ? ` com ${lastWeight} kg` : ''}. Repita a mesma meta até fechar todas as séries.`
      : `Last time: ${lastReps} reps${lastWeight ? ` at ${lastWeight} kg` : ''}. Repeat the same target until every set is completed.`
  }
  if (isTimed(reps)) {
    return locale === 'pt'
      ? `Você fechou ${reps} na última sessão. Pode manter o tempo ou somar 5 segundos.`
      : `You completed ${reps} last session. Keep the time or add 5 seconds.`
  }
  if (lastWeight > 0) {
    const next = Math.round((lastWeight + 2.5) * 10) / 10
    return locale === 'pt'
      ? `Você fechou as séries com ${lastWeight} kg. Sugestão: ${next} kg.`
      : `You completed the sets at ${lastWeight} kg. Suggestion: ${next} kg.`
  }
  return locale === 'pt'
    ? `Você fechou ${lastReps} repetições. Sugestão: tente ${lastReps + 1}.`
    : `You completed ${lastReps} reps. Suggestion: try ${lastReps + 1}.`
}

export function directoryVolumeLabel(id: string, locale: Locale) {
  return muscles.find((muscle) => muscle.id === id)?.[locale] ?? id
}
