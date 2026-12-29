export type Sex = 'male' | 'female'
export type Units = 'metric' | 'imperial'
export type Activity = 'sedentary' | 'light' | 'moderate' | 'active' | 'very'
export type CalorieGoal = 'lose' | 'maintain' | 'gain'

const activityFactor: Record<Activity, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  very: 1.9,
}

export function toMetric(input: {
  units: Units
  height: number
  weight: number
}) {
  if (input.units === 'metric') return { heightCm: input.height, weightKg: input.weight }
  return { heightCm: input.height * 2.54, weightKg: input.weight * 0.453592 }
}

export function harrisBenedict(sex: Sex, age: number, heightCm: number, weightKg: number) {
  if (sex === 'male') return 88.362 + 13.397 * weightKg + 4.799 * heightCm - 5.677 * age
  return 447.593 + 9.247 * weightKg + 3.098 * heightCm - 4.33 * age
}

export function caloriePlan(input: {
  sex: Sex
  age: number
  height: number
  weight: number
  units: Units
  activity: Activity
  goal: CalorieGoal
}) {
  const metric = toMetric(input)
  const bmr = harrisBenedict(input.sex, input.age, metric.heightCm, metric.weightKg)
  const maintenance = bmr * activityFactor[input.activity]
  const target = input.goal === 'lose' ? maintenance - 500 : input.goal === 'gain' ? maintenance + 300 : maintenance
  const weeklyChange = input.goal === 'lose' ? -0.45 : input.goal === 'gain' ? 0.27 : 0
  return {
    bmr: Math.round(bmr),
    maintenance: Math.round(maintenance),
    target: Math.round(target),
    lose: Math.round(maintenance - 500),
    gain: Math.round(maintenance + 300),
    weeklyChange,
  }
}

export const macroSplits = {
  balanced: { carbs: 0.4, protein: 0.3, fat: 0.3 },
  lowcarb: { carbs: 0.2, protein: 0.4, fat: 0.4 },
  highprotein: { carbs: 0.3, protein: 0.4, fat: 0.3 },
  keto: { carbs: 0.05, protein: 0.25, fat: 0.7 },
} as const

export type MacroSplit = keyof typeof macroSplits

export function macroPlan(calories: number, split: MacroSplit, meals: number) {
  const ratios = macroSplits[split]
  const carbs = Math.round((calories * ratios.carbs) / 4)
  const protein = Math.round((calories * ratios.protein) / 4)
  const fat = Math.round((calories * ratios.fat) / 9)
  const safeMeals = Math.max(1, meals)
  return {
    carbs,
    protein,
    fat,
    carbKcal: carbs * 4,
    proteinKcal: protein * 4,
    fatKcal: fat * 9,
    perMeal: {
      carbs: Math.round(carbs / safeMeals),
      protein: Math.round(protein / safeMeals),
      fat: Math.round(fat / safeMeals),
    },
  }
}

export function oneRepMax(weight: number, reps: number) {
  if (reps <= 1) return weight
  const epley = weight * (1 + reps / 30)
  const brzycki = weight * (36 / (37 - reps))
  return (epley + brzycki) / 2
}

export function trainingZones(max: number) {
  return [
    { id: 'warmup', min: 0.5, max: 0.6 },
    { id: 'volume', min: 0.65, max: 0.75 },
    { id: 'strength', min: 0.8, max: 0.9 },
    { id: 'peak', min: 0.95, max: 1 },
  ].map((zone) => ({
    ...zone,
    low: Math.round(max * zone.min),
    high: Math.round(max * zone.max),
  }))
}
