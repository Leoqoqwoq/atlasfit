import { exercises } from '../data/exercises'
import { muscleMatches } from '../data/muscles'
import type { Difficulty, EquipmentId, Exercise, Goal, MuscleId, WorkoutItem } from '../types'

const rank: Record<Difficulty, number> = {
  novice: 0,
  beginner: 1,
  intermediate: 2,
  advanced: 3,
}

export function filterExercises(options: {
  muscle?: string
  equipment?: EquipmentId[]
  query?: string
  difficulty?: Difficulty | ''
}) {
  return exercises.filter((exercise) => {
    if (options.muscle) {
      const ids = [...exercise.primary, ...exercise.secondary, ...exercise.tertiary]
      if (!muscleMatches(ids, options.muscle)) return false
    }
    if (options.equipment && options.equipment.length > 0 && !options.equipment.includes('featured')) {
      if (!options.equipment.includes(exercise.equipment)) return false
    }
    if (options.difficulty && exercise.difficulty !== options.difficulty) return false
    if (options.query) {
      const q = options.query.toLowerCase()
      const hay = `${exercise.name.pt} ${exercise.name.en} ${exercise.slug}`.toLowerCase()
      if (!hay.includes(q)) return false
    }
    return true
  })
}

export function generateWorkout(options: {
  muscles: MuscleId[]
  equipment: EquipmentId[]
  difficulty: Difficulty
  goal: Goal
}): WorkoutItem[] {
  const pool = exercises.filter((exercise) => {
    const muscleOk = options.muscles.length === 0 || exercise.primary.some((muscle) => options.muscles.includes(muscle) || options.muscles.some((selected) => muscle.startsWith(selected) || selected.startsWith(muscle.split('-')[0] ?? '')))
    const equipmentOk = options.equipment.length === 0 || options.equipment.includes(exercise.equipment) || exercise.equipment === 'bodyweight'
    const levelOk = rank[exercise.difficulty] <= rank[options.difficulty] + 1
    return muscleOk && equipmentOk && levelOk && exercise.equipment !== 'recovery'
  })
  const picked: Exercise[] = []
  for (const muscle of options.muscles.length ? options.muscles : (['quads', 'chest', 'lats', 'abdominals'] as MuscleId[])) {
    const match = pool.find((exercise) => exercise.primary.includes(muscle) && !picked.includes(exercise))
    if (match) picked.push(match)
  }
  for (const exercise of pool) {
    if (picked.length >= 5) break
    if (!picked.includes(exercise)) picked.push(exercise)
  }
  const reps = options.goal === 'strength' ? '6' : options.goal === 'fat-loss' ? '15' : '10'
  const sets = options.goal === 'strength' ? 4 : 3
  return picked.slice(0, 5).map((exercise) => ({ slug: exercise.slug, sets, reps }))
}

export function estimateMinutes(items: WorkoutItem[]) {
  const sets = items.reduce((sum, item) => sum + item.sets, 0)
  return Math.max(12, sets * 3)
}
