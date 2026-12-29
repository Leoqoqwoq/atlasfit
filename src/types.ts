export type Locale = 'pt' | 'en'
export type ThemeMode = 'light' | 'dark' | 'system'
export type Gender = 'male' | 'female'
export type Difficulty = 'novice' | 'beginner' | 'intermediate' | 'advanced'
export type Force = 'push' | 'pull' | 'static'
export type Mechanic = 'compound' | 'isolation'
export type Goal = 'muscle' | 'strength' | 'fat-loss' | 'mobility'

export type MuscleId =
  | 'abdominals'
  | 'upper-abdominals'
  | 'lower-abdominals'
  | 'obliques'
  | 'chest'
  | 'upper-pectoralis'
  | 'mid-lower-pectoralis'
  | 'shoulders'
  | 'front-shoulders'
  | 'anterior-deltoid'
  | 'lateral-deltoid'
  | 'rear-shoulders'
  | 'posterior-deltoid'
  | 'biceps'
  | 'long-head-bicep'
  | 'short-head-bicep'
  | 'triceps'
  | 'long-head-triceps'
  | 'lateral-head-triceps'
  | 'medial-head-triceps'
  | 'forearms'
  | 'wrist-flexors'
  | 'wrist-extensors'
  | 'traps'
  | 'upper-trapezius'
  | 'traps-middle'
  | 'lower-trapezius'
  | 'lats'
  | 'lowerback'
  | 'neck'
  | 'glutes'
  | 'gluteus-maximus'
  | 'gluteus-medius'
  | 'quads'
  | 'inner-quadricep'
  | 'outer-quadricep'
  | 'rectus-femoris'
  | 'hamstrings'
  | 'lateral-hamstrings'
  | 'medial-hamstrings'
  | 'calves'
  | 'gastrocnemius'
  | 'soleus'
  | 'tibialis'
  | 'groin'
  | 'inner-thigh'
  | 'hands'
  | 'feet'

export type EquipmentId =
  | 'featured'
  | 'barbell'
  | 'dumbbells'
  | 'bodyweight'
  | 'machine'
  | 'medicine-ball'
  | 'kettlebells'
  | 'stretches'
  | 'cables'
  | 'band'
  | 'plate'
  | 'trx'
  | 'yoga'
  | 'bosu-ball'
  | 'cardio'
  | 'smith-machine'
  | 'recovery'
  | 'pilates'

export interface MuscleInfo {
  id: MuscleId
  parent?: MuscleId
  view: 'front' | 'back' | 'both'
  pt: string
  en: string
}

export interface Exercise {
  slug: string
  name: { pt: string; en: string }
  primary: MuscleId[]
  secondary: MuscleId[]
  tertiary: MuscleId[]
  equipment: EquipmentId
  difficulty: Difficulty
  force: Force
  mechanic: Mechanic
  grips: { pt: string; en: string }
  steps: { pt: string[]; en: string[] }
  tips: { pt: string; en: string }
}

export interface WorkoutItem {
  slug: string
  sets: number
  reps: string
}

export interface Workout {
  slug: string
  name: { pt: string; en: string }
  summary: { pt: string; en: string }
  difficulty: Difficulty
  goal: Goal
  equipment: EquipmentId[]
  items: WorkoutItem[]
}

export interface Routine {
  slug: string
  name: { pt: string; en: string }
  summary: { pt: string; en: string }
  difficulty: Difficulty
  goal: Goal
  daysPerWeek: number
  equipment: EquipmentId[]
  days: boolean[]
  workoutSlugs: string[]
}

export interface Article {
  slug: string
  title: { pt: string; en: string }
  excerpt: { pt: string; en: string }
  category: string
  date: string
  body: { pt: string[]; en: string[] }
}

export interface SavedWorkout {
  id: string
  name: string
  items: WorkoutItem[]
  createdAt: string
}

export interface LoggedSet {
  reps: string
  weight: string
  done: boolean
}

export interface SessionExercise {
  slug: string
  sets: number
  reps: string
  logged: LoggedSet[]
}

export interface WorkoutSession {
  id: string
  sourceId: string
  name: string
  startedAt: string
  finishedAt?: string
  exercises: SessionExercise[]
}

export interface UserAccount {
  name: string
  email: string
  password: string
}
