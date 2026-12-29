import type { EquipmentId, MuscleInfo } from '../types'

export const muscles: MuscleInfo[] = [
  { id: 'abdominals', view: 'front', pt: 'Abdominais', en: 'Abdominals' },
  { id: 'upper-abdominals', parent: 'abdominals', view: 'front', pt: 'Abdominais superiores', en: 'Upper Abdominals' },
  { id: 'lower-abdominals', parent: 'abdominals', view: 'front', pt: 'Abdominais inferiores', en: 'Lower Abdominals' },
  { id: 'obliques', view: 'front', pt: 'Oblíquos', en: 'Obliques' },
  { id: 'chest', view: 'front', pt: 'Peito', en: 'Chest' },
  { id: 'upper-pectoralis', parent: 'chest', view: 'front', pt: 'Peitoral superior', en: 'Upper Pectoralis' },
  { id: 'mid-lower-pectoralis', parent: 'chest', view: 'front', pt: 'Peitoral médio e inferior', en: 'Mid and Lower Chest' },
  { id: 'shoulders', view: 'both', pt: 'Ombros', en: 'Shoulders' },
  { id: 'front-shoulders', parent: 'shoulders', view: 'front', pt: 'Ombros frontais', en: 'Front Shoulders' },
  { id: 'anterior-deltoid', parent: 'shoulders', view: 'front', pt: 'Deltoide anterior', en: 'Anterior Deltoid' },
  { id: 'lateral-deltoid', parent: 'shoulders', view: 'both', pt: 'Deltoide lateral', en: 'Lateral Deltoid' },
  { id: 'rear-shoulders', parent: 'shoulders', view: 'back', pt: 'Ombros posteriores', en: 'Rear Shoulders' },
  { id: 'posterior-deltoid', parent: 'shoulders', view: 'back', pt: 'Deltoide posterior', en: 'Posterior Deltoid' },
  { id: 'biceps', view: 'front', pt: 'Bíceps', en: 'Biceps' },
  { id: 'long-head-bicep', parent: 'biceps', view: 'front', pt: 'Cabeça longa do bíceps', en: 'Long Head Bicep' },
  { id: 'short-head-bicep', parent: 'biceps', view: 'front', pt: 'Cabeça curta do bíceps', en: 'Short Head Bicep' },
  { id: 'triceps', view: 'back', pt: 'Tríceps', en: 'Triceps' },
  { id: 'long-head-triceps', parent: 'triceps', view: 'back', pt: 'Cabeça longa do tríceps', en: 'Long Head Tricep' },
  { id: 'lateral-head-triceps', parent: 'triceps', view: 'back', pt: 'Cabeça lateral do tríceps', en: 'Lateral Head Triceps' },
  { id: 'medial-head-triceps', parent: 'triceps', view: 'back', pt: 'Cabeça medial do tríceps', en: 'Medial Head Triceps' },
  { id: 'forearms', view: 'both', pt: 'Antebraços', en: 'Forearms' },
  { id: 'wrist-flexors', parent: 'forearms', view: 'front', pt: 'Flexores do punho', en: 'Wrist Flexors' },
  { id: 'wrist-extensors', parent: 'forearms', view: 'back', pt: 'Extensores do punho', en: 'Wrist Extensors' },
  { id: 'traps', view: 'back', pt: 'Trapézio', en: 'Traps' },
  { id: 'upper-trapezius', parent: 'traps', view: 'back', pt: 'Trapézio superior', en: 'Upper Traps' },
  { id: 'traps-middle', parent: 'traps', view: 'back', pt: 'Trapézio médio', en: 'Traps (mid-back)' },
  { id: 'lower-trapezius', parent: 'traps', view: 'back', pt: 'Trapézio inferior', en: 'Lower Traps' },
  { id: 'lats', view: 'back', pt: 'Dorsais', en: 'Lats' },
  { id: 'lowerback', view: 'back', pt: 'Lombar', en: 'Lower back' },
  { id: 'neck', view: 'both', pt: 'Pescoço', en: 'Neck' },
  { id: 'glutes', view: 'back', pt: 'Glúteos', en: 'Glutes' },
  { id: 'gluteus-maximus', parent: 'glutes', view: 'back', pt: 'Glúteo máximo', en: 'Gluteus Maximus' },
  { id: 'gluteus-medius', parent: 'glutes', view: 'back', pt: 'Glúteo médio', en: 'Gluteus Medius' },
  { id: 'quads', view: 'front', pt: 'Quadríceps', en: 'Quads' },
  { id: 'inner-quadricep', parent: 'quads', view: 'front', pt: 'Quadríceps interno', en: 'Inner Quadriceps' },
  { id: 'outer-quadricep', parent: 'quads', view: 'front', pt: 'Quadríceps externo', en: 'Outer Quadricep' },
  { id: 'rectus-femoris', parent: 'quads', view: 'front', pt: 'Reto femoral', en: 'Rectus Femoris' },
  { id: 'hamstrings', view: 'back', pt: 'Posteriores de coxa', en: 'Hamstrings' },
  { id: 'lateral-hamstrings', parent: 'hamstrings', view: 'back', pt: 'Posteriores laterais', en: 'Lateral Hamstrings' },
  { id: 'medial-hamstrings', parent: 'hamstrings', view: 'back', pt: 'Posteriores mediais', en: 'Medial Hamstrings' },
  { id: 'calves', view: 'both', pt: 'Panturrilhas', en: 'Calves' },
  { id: 'gastrocnemius', parent: 'calves', view: 'back', pt: 'Gastrocnêmio', en: 'Gastrocnemius' },
  { id: 'soleus', parent: 'calves', view: 'back', pt: 'Sóleo', en: 'Soleus' },
  { id: 'tibialis', view: 'front', pt: 'Tibial', en: 'Tibialis' },
  { id: 'groin', view: 'front', pt: 'Virilha', en: 'Groin' },
  { id: 'inner-thigh', parent: 'groin', view: 'front', pt: 'Coxa interna', en: 'Inner Thigh' },
  { id: 'hands', view: 'both', pt: 'Mãos', en: 'Hands' },
  { id: 'feet', view: 'both', pt: 'Pés', en: 'Feet' },
]

export const directoryMuscles = muscles.filter((muscle) => !muscle.parent)

export const equipmentList: { id: EquipmentId; pt: string; en: string }[] = [
  { id: 'featured', pt: 'Destaques', en: 'Featured' },
  { id: 'barbell', pt: 'Barra', en: 'Barbell' },
  { id: 'dumbbells', pt: 'Halteres', en: 'Dumbbells' },
  { id: 'bodyweight', pt: 'Peso corporal', en: 'Bodyweight' },
  { id: 'machine', pt: 'Máquina', en: 'Machine' },
  { id: 'medicine-ball', pt: 'Medicine ball', en: 'Medicine Ball' },
  { id: 'kettlebells', pt: 'Kettlebell', en: 'Kettlebells' },
  { id: 'stretches', pt: 'Alongamentos', en: 'Stretches' },
  { id: 'cables', pt: 'Cabos', en: 'Cables' },
  { id: 'band', pt: 'Elástico', en: 'Band' },
  { id: 'plate', pt: 'Anilha', en: 'Plate' },
  { id: 'trx', pt: 'TRX', en: 'TRX' },
  { id: 'yoga', pt: 'Yoga', en: 'Yoga' },
  { id: 'cardio', pt: 'Cardio', en: 'Cardio' },
  { id: 'smith-machine', pt: 'Smith', en: 'Smith Machine' },
  { id: 'recovery', pt: 'Recuperação', en: 'Recovery' },
]

export function muscleLabel(id: string, locale: 'pt' | 'en') {
  return muscles.find((muscle) => muscle.id === id)?.[locale] ?? id
}

export function equipmentLabel(id: string, locale: 'pt' | 'en') {
  return equipmentList.find((item) => item.id === id)?.[locale] ?? id
}

export function muscleMatches(exerciseMuscles: string[], selected: string) {
  if (exerciseMuscles.includes(selected)) return true
  const info = muscles.find((muscle) => muscle.id === selected)
  if (!info?.parent) {
    return exerciseMuscles.some((id) => muscles.find((muscle) => muscle.id === id)?.parent === selected)
  }
  return exerciseMuscles.includes(info.parent)
}
