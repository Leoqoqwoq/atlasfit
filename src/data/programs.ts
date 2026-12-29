import type { Article, Routine, Workout } from '../types'

export const workouts: Workout[] = [
  {
    slug: 'full-body-start',
    name: { pt: 'Corpo inteiro para começar', en: 'Full Body Starter' },
    summary: { pt: 'Sessão curta com halteres e peso corporal.', en: 'A short session with dumbbells and bodyweight.' },
    difficulty: 'novice',
    goal: 'muscle',
    equipment: ['dumbbells', 'bodyweight'],
    items: [
      { slug: 'goblet-squat', sets: 3, reps: '10' },
      { slug: 'push-up', sets: 3, reps: '8' },
      { slug: 'dumbbell-row', sets: 3, reps: '10' },
      { slug: 'plank', sets: 3, reps: '30s' },
    ],
  },
  {
    slug: 'upper-strength',
    name: { pt: 'Força de membros superiores', en: 'Upper Body Strength' },
    summary: { pt: 'Empurrar e puxar com barra e cabos.', en: 'Push and pull work with barbell and cables.' },
    difficulty: 'intermediate',
    goal: 'strength',
    equipment: ['barbell', 'cables', 'bodyweight'],
    items: [
      { slug: 'barbell-bench-press', sets: 4, reps: '6' },
      { slug: 'barbell-row', sets: 4, reps: '6' },
      { slug: 'overhead-press', sets: 3, reps: '8' },
      { slug: 'triceps-pushdown', sets: 3, reps: '12' },
    ],
  },
  {
    slug: 'lower-power',
    name: { pt: 'Pernas e quadril', en: 'Legs and Hips' },
    summary: { pt: 'Agachamento, terra romeno e panturrilha.', en: 'Squat, Romanian deadlift, and calves.' },
    difficulty: 'intermediate',
    goal: 'muscle',
    equipment: ['barbell', 'machine'],
    items: [
      { slug: 'barbell-back-squat', sets: 4, reps: '8' },
      { slug: 'romanian-deadlift', sets: 3, reps: '8' },
      { slug: 'walking-lunge', sets: 3, reps: '10' },
      { slug: 'standing-calf-raise', sets: 3, reps: '12' },
    ],
  },
  {
    slug: 'home-band',
    name: { pt: 'Treino em casa com elástico', en: 'Home Band Session' },
    summary: { pt: 'Pouca carga, foco em postura e pernas.', en: 'Light load focused on posture and legs.' },
    difficulty: 'beginner',
    goal: 'mobility',
    equipment: ['band', 'bodyweight'],
    items: [
      { slug: 'bodyweight-squat', sets: 3, reps: '12' },
      { slug: 'band-pull-apart', sets: 3, reps: '15' },
      { slug: 'side-plank', sets: 3, reps: '20s' },
      { slug: 'worlds-greatest-stretch', sets: 2, reps: '6' },
    ],
  },
  {
    slug: 'kettlebell-condition',
    name: { pt: 'Condicionamento com kettlebell', en: 'Kettlebell Conditioning' },
    summary: { pt: 'Swing e estabilidade para o corpo inteiro.', en: 'Swings and stability for the whole body.' },
    difficulty: 'intermediate',
    goal: 'fat-loss',
    equipment: ['kettlebells', 'bodyweight'],
    items: [
      { slug: 'kettlebell-swing', sets: 5, reps: '15' },
      { slug: 'goblet-squat', sets: 3, reps: '12' },
      { slug: 'push-up', sets: 3, reps: '10' },
      { slug: 'jumping-jack', sets: 3, reps: '40s' },
    ],
  },
  {
    slug: 'core-control',
    name: { pt: 'Controle de core', en: 'Core Control' },
    summary: { pt: 'Estabilidade de tronco e quadril.', en: 'Trunk and hip stability.' },
    difficulty: 'beginner',
    goal: 'mobility',
    equipment: ['bodyweight'],
    items: [
      { slug: 'plank', sets: 3, reps: '30s' },
      { slug: 'side-plank', sets: 3, reps: '20s' },
      { slug: 'dead-bug', sets: 3, reps: '10' },
      { slug: 'side-lying-adduction', sets: 3, reps: '12' },
    ],
  },
]

export const routines: Routine[] = [
  {
    slug: 'novice-three-day',
    name: { pt: 'Rotina iniciante de 3 dias', en: 'Novice 3-Day Routine' },
    summary: { pt: 'Três sessões de corpo inteiro para quem está começando.', en: 'Three full-body sessions for people just starting.' },
    difficulty: 'novice',
    goal: 'muscle',
    daysPerWeek: 3,
    equipment: ['dumbbells', 'bodyweight'],
    days: [true, false, true, false, true, false, false],
    workoutSlugs: ['full-body-start', 'home-band', 'core-control'],
  },
  {
    slug: 'upper-lower-four',
    name: { pt: 'Superior e inferior em 4 dias', en: 'Upper Lower 4-Day' },
    summary: { pt: 'Alterna membros superiores e inferiores ao longo da semana.', en: 'Alternates upper and lower body across the week.' },
    difficulty: 'intermediate',
    goal: 'strength',
    daysPerWeek: 4,
    equipment: ['barbell', 'machine', 'cables'],
    days: [true, true, false, true, true, false, false],
    workoutSlugs: ['upper-strength', 'lower-power', 'upper-strength', 'lower-power'],
  },
  {
    slug: 'home-mobility',
    name: { pt: 'Mobilidade em casa', en: 'Home Mobility' },
    summary: { pt: 'Duas sessões leves para manter movimento e postura.', en: 'Two light sessions to keep movement and posture.' },
    difficulty: 'beginner',
    goal: 'mobility',
    daysPerWeek: 2,
    equipment: ['band', 'bodyweight'],
    days: [true, false, false, true, false, false, false],
    workoutSlugs: ['home-band', 'core-control'],
  },
  {
    slug: 'conditioning-week',
    name: { pt: 'Semana de condicionamento', en: 'Conditioning Week' },
    summary: { pt: 'Três sessões com kettlebell e cardio curto.', en: 'Three sessions with kettlebell and short cardio.' },
    difficulty: 'intermediate',
    goal: 'fat-loss',
    daysPerWeek: 3,
    equipment: ['kettlebells', 'bodyweight'],
    days: [true, false, true, false, true, false, false],
    workoutSlugs: ['kettlebell-condition', 'full-body-start', 'kettlebell-condition'],
  },
]

export const articles: Article[] = [
  {
    slug: 'como-organizar-a-semana',
    title: { pt: 'Como organizar a semana de treino', en: 'How to organize a training week' },
    excerpt: { pt: 'Uma forma simples de distribuir sessões, descanso e progressão.', en: 'A simple way to distribute sessions, rest, and progression.' },
    category: 'iniciantes',
    date: '2026-02-11',
    body: {
      pt: [
        'Uma semana útil começa com a quantidade de dias que você realmente consegue treinar. Três sessões bem feitas costumam render mais do que seis sessões incompletas.',
        'Alterne estímulos: um dia pode enfatizar pernas e quadril, outro pode enfatizar empurrar e puxar. Deixe pelo menos um dia leve ou de descanso entre sessões pesadas do mesmo grupo.',
        'Anote carga, repetições e percepção de esforço. Essa nota simples mostra quando vale aumentar o peso e quando vale repetir a mesma sessão.',
      ],
      en: [
        'A useful week starts with the number of days you can actually train. Three complete sessions usually beat six unfinished ones.',
        'Alternate the emphasis: one day can focus on legs and hips, another on pushing and pulling. Leave at least one easy or rest day between hard sessions for the same area.',
        'Write down load, reps, and effort. That simple note shows when to add weight and when to repeat the same session.',
      ],
    },
  },
  {
    slug: 'tecnica-antes-da-carga',
    title: { pt: 'Técnica antes da carga', en: 'Technique before load' },
    excerpt: { pt: 'Por que a amplitude controlada vem antes de aumentar o peso.', en: 'Why controlled range comes before adding weight.' },
    category: 'tecnica',
    date: '2026-01-20',
    body: {
      pt: [
        'A carga só ajuda quando o movimento continua estável. Se o tronco balança, a lombar compensa ou a amplitude encurta, o peso já passou do ponto útil.',
        'Grave uma série de lado e de frente. Observe joelhos, coluna e trajetória. Ajuste a carga até o movimento ficar repetível.',
        'Progressão pode ser mais uma repetição, uma pausa mais longa ou um tempo mais lento, não apenas mais peso na barra.',
      ],
      en: [
        'Load only helps when the movement stays stable. If the torso swings, the lower back compensates, or the range shortens, the weight is already past the useful point.',
        'Film one set from the side and the front. Watch knees, spine, and bar path. Adjust the load until the movement is repeatable.',
        'Progress can be one more rep, a longer pause, or a slower tempo, not only more weight on the bar.',
      ],
    },
  },
  {
    slug: 'descanso-entre-series',
    title: { pt: 'Quanto descansar entre as séries', en: 'How long to rest between sets' },
    excerpt: { pt: 'O intervalo muda conforme o objetivo da série.', en: 'The rest interval changes with the goal of the set.' },
    category: 'forca',
    date: '2025-11-04',
    body: {
      pt: [
        'Séries pesadas de força pedem mais descanso, muitas vezes de dois a três minutos, para a próxima série ainda sair com qualidade.',
        'Trabalho de hipertrofia costuma funcionar bem com intervalos intermediários, desde que a técnica não se degrade.',
        'Circuitos e condicionamento usam pausas menores, mas ainda precisam de controle respiratório antes de recomeçar.',
      ],
      en: [
        'Heavy strength sets usually need more rest, often two to three minutes, so the next set still looks sharp.',
        'Hypertrophy work often fits intermediate rests, as long as technique does not fall apart.',
        'Circuits and conditioning use shorter pauses, but breathing still needs to settle before the next effort.',
      ],
    },
  },
  {
    slug: 'proteina-no-dia-a-dia',
    title: { pt: 'Proteína no dia a dia', en: 'Protein across the day' },
    excerpt: { pt: 'Como distribuir refeições sem transformar a dieta em regra rígida.', en: 'How to spread meals without turning eating into a rigid rule.' },
    category: 'nutricao',
    date: '2025-09-18',
    body: {
      pt: [
        'A maior parte das pessoas se beneficia de incluir uma fonte de proteína nas refeições principais, em vez de concentrar tudo em um único horário.',
        'Alimentos comuns como ovos, iogurte, feijão, peixe e carnes magras já cobrem boa parte da necessidade quando aparecem com regularidade.',
        'Suplemento é conveniente, mas não substitui uma alimentação variada. Ajuste quantidades com um profissional se houver condição clínica.',
      ],
      en: [
        'Most people benefit from including a protein source in main meals instead of concentrating it in one sitting.',
        'Common foods such as eggs, yogurt, beans, fish, and lean meats already cover much of the need when they appear regularly.',
        'A supplement is convenient, but it does not replace varied eating. Adjust amounts with a professional if a clinical condition is involved.',
      ],
    },
  },
]

export function getWorkout(slug: string) {
  return workouts.find((workout) => workout.slug === slug)
}

export function getRoutine(slug: string) {
  return routines.find((routine) => routine.slug === slug)
}

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug)
}
