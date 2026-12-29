import { exercises } from './exercises'
import { muscleMatches, muscles } from './muscles'
import type { Exercise, Locale, MuscleId } from '../types'

type Text = { pt: string; en: string }

export const muscleFunctions: Record<string, Text> = {
  abdominals: { pt: 'Flexionam o tronco e estabilizam a coluna nos agachamentos, puxadas e carregamentos.', en: 'They flex the trunk and brace the spine during squats, pulls, and carries.' },
  'upper-abdominals': { pt: 'A porção de cima do reto abdominal entra mais na flexão curta do tronco.', en: 'The upper rectus contributes more to a short trunk curl.' },
  'lower-abdominals': { pt: 'A porção de baixo ajuda a levar a pelve e as pernas em direção ao tronco.', en: 'The lower portion helps bring the pelvis and legs toward the trunk.' },
  obliques: { pt: 'Giram e inclinam o tronco, e impedem a rotação quando o exercício pede estabilidade.', en: 'They rotate and side-bend the trunk, and resist rotation when the drill asks for stability.' },
  chest: { pt: 'Empurram a carga para frente e fecham os braços na frente do corpo.', en: 'They press the load forward and bring the arms together in front of the body.' },
  'upper-pectoralis': { pt: 'A porção clavicular ajuda mais nos empurrões inclinados.', en: 'The clavicular portion contributes more in incline presses.' },
  'mid-lower-pectoralis': { pt: 'As porções média e inferior dominam o supino reto e os crucifixos.', en: 'The mid and lower portions dominate flat presses and flyes.' },
  shoulders: { pt: 'Elevam e conduzem o braço nos empurrões, elevações e puxadas.', en: 'They raise and guide the arm in presses, raises, and pulls.' },
  'front-shoulders': { pt: 'O deltoide anterior empurra a carga à frente e acima da cabeça.', en: 'The front delt presses the load forward and overhead.' },
  'anterior-deltoid': { pt: 'Participa da flexão do ombro e dos desenvolvimentos.', en: 'It assists shoulder flexion and overhead pressing.' },
  'lateral-deltoid': { pt: 'Abre o braço para o lado nas elevações laterais.', en: 'It lifts the arm out to the side in lateral raises.' },
  'rear-shoulders': { pt: 'Puxam o braço para trás e estabilizam a escápula.', en: 'They pull the arm back and help stabilize the shoulder blade.' },
  'posterior-deltoid': { pt: 'O deltoide posterior entra no crucifixo inverso e no face pull.', en: 'The rear delt works in reverse flyes and face pulls.' },
  biceps: { pt: 'Flexionam o cotovelo e ajudam nas puxadas com pegada supinada.', en: 'They bend the elbow and assist underhand pulls.' },
  'long-head-bicep': { pt: 'A cabeça longa fica mais exigida quando o braço começa mais atrás do tronco.', en: 'The long head is challenged more when the arm starts behind the torso.' },
  'short-head-bicep': { pt: 'A cabeça curta trabalha bem nas roscas com o cotovelo mais à frente.', en: 'The short head works well in curls with the elbow farther forward.' },
  triceps: { pt: 'Estendem o cotovelo no final dos empurrões e nas extensões isoladas.', en: 'They straighten the elbow at the end of presses and in isolation extensions.' },
  'long-head-triceps': { pt: 'A cabeça longa trabalha mais quando o braço está acima da cabeça.', en: 'The long head works harder when the arm is overhead.' },
  'lateral-head-triceps': { pt: 'A cabeça lateral aparece forte no pushdown e no coice.', en: 'The lateral head shows strongly in pushdowns and kickbacks.' },
  'medial-head-triceps': { pt: 'A cabeça medial acompanha quase toda extensão de cotovelo.', en: 'The medial head assists almost every elbow extension.' },
  forearms: { pt: 'Sustentam a pegada e movem o punho nas roscas e extensões.', en: 'They hold the grip and move the wrist in curls and extensions.' },
  'wrist-flexors': { pt: 'Flexionam o punho, com a palma subindo na rosca de punho.', en: 'They flex the wrist, bringing the palm upward in a wrist curl.' },
  'wrist-extensors': { pt: 'Estendem o punho e equilibram o trabalho dos flexores.', en: 'They extend the wrist and balance the work of the flexors.' },
  traps: { pt: 'Elevam, retraem e estabilizam a escápula nas remadas e encolhimentos.', en: 'They elevate, retract, and stabilize the shoulder blade in rows and shrugs.' },
  'upper-trapezius': { pt: 'A porção de cima eleva os ombros no encolhimento.', en: 'The upper portion lifts the shoulders in a shrug.' },
  'traps-middle': { pt: 'A porção média junta as escápulas nas remadas.', en: 'The middle portion squeezes the shoulder blades together in rows.' },
  'lower-trapezius': { pt: 'A porção de baixo ajuda a descer e estabilizar a escápula.', en: 'The lower portion helps depress and stabilize the shoulder blade.' },
  lats: { pt: 'Puxam o braço para baixo e para trás nas barras, puxadas e remadas.', en: 'They pull the arm down and back in pull-ups, pulldowns, and rows.' },
  lowerback: { pt: 'Mantêm a coluna estável no terra, no stiff e nas extensões controladas.', en: 'They keep the spine stable in deadlifts, hinges, and controlled extensions.' },
  neck: { pt: 'Sustentam a cabeça e acompanham os movimentos do tronco. O gato-vaca mobiliza essa região com a coluna.', en: 'They support the head and follow trunk movement. Cat-cow moves this area with the spine.' },
  glutes: { pt: 'Estendem o quadril no agachamento, no terra e na elevação de quadril.', en: 'They extend the hip in squats, deadlifts, and hip thrusts.' },
  'gluteus-maximus': { pt: 'O glúteo máximo é o principal extensor do quadril.', en: 'The gluteus maximus is the main hip extensor.' },
  'gluteus-medius': { pt: 'O glúteo médio estabiliza a pelve e afasta a coxa.', en: 'The gluteus medius stabilizes the pelvis and moves the thigh outward.' },
  quads: { pt: 'Estendem o joelho no agachamento, no afundo e na cadeira extensora.', en: 'They straighten the knee in squats, lunges, and leg extensions.' },
  'inner-quadricep': { pt: 'A porção interna ajuda a estabilizar o joelho na subida.', en: 'The inner portion helps stabilize the knee on the way up.' },
  'outer-quadricep': { pt: 'A porção externa acompanha a extensão do joelho nos agachamentos.', en: 'The outer portion assists knee extension in squats.' },
  'rectus-femoris': { pt: 'Além de estender o joelho, também flexiona o quadril.', en: 'Besides straightening the knee, it also flexes the hip.' },
  hamstrings: { pt: 'Flexionam o joelho e ajudam a estender o quadril no stiff e na flexora.', en: 'They bend the knee and help extend the hip in hinges and leg curls.' },
  'lateral-hamstrings': { pt: 'Os posteriores laterais entram na flexão do joelho e no controle do quadril.', en: 'The lateral hamstrings assist knee flexion and hip control.' },
  'medial-hamstrings': { pt: 'Os posteriores mediais trabalham na flexora e no stiff.', en: 'The medial hamstrings work in leg curls and hinges.' },
  calves: { pt: 'Elevam o calcanhar e estabilizam o tornozelo na ponta do pé.', en: 'They raise the heel and stabilize the ankle on the toes.' },
  gastrocnemius: { pt: 'O gastrocnêmio trabalha mais com o joelho estendido, como na panturrilha em pé.', en: 'The gastrocnemius works more with a straight knee, as in a standing calf raise.' },
  soleus: { pt: 'O sóleo trabalha mais com o joelho flexionado, como na panturrilha sentado.', en: 'The soleus works more with a bent knee, as in a seated calf raise.' },
  tibialis: { pt: 'Eleva a ponta do pé e controla a descida do tornozelo.', en: 'It lifts the toes and controls the lowering of the ankle.' },
  groin: { pt: 'Aproximam as coxas e estabilizam a pelve nos agachamentos abertos.', en: 'They bring the thighs together and stabilize the pelvis in wide squats.' },
  'inner-thigh': { pt: 'Os adutores da coxa interna fecham as pernas contra a resistência.', en: 'The inner-thigh adductors close the legs against resistance.' },
  hands: { pt: 'Fecham a pegada e sustentam cargas penduradas ou pinçadas.', en: 'They close the grip and hold hanging or pinched loads.' },
  feet: { pt: 'Apoiam o corpo e transmitem força ao chão em cada repetição.', en: 'They support the body and pass force into the floor on every rep.' },
}

export const featuredByMuscle: Record<string, string[]> = {
  abdominals: ['plank', 'dead-bug', 'crunch', 'hanging-knee-raise'],
  obliques: ['side-plank', 'pallof-press', 'russian-twist', 'bicycle-crunch'],
  chest: ['barbell-bench-press', 'push-up', 'dumbbell-bench-press', 'incline-dumbbell-press'],
  shoulders: ['overhead-press', 'lateral-raise', 'face-pull', 'seated-dumbbell-press'],
  biceps: ['barbell-curl', 'dumbbell-curl', 'hammer-curl', 'chin-up'],
  triceps: ['triceps-pushdown', 'close-grip-push-up', 'overhead-triceps-extension', 'bench-dip'],
  forearms: ['farmer-carry', 'wrist-curl', 'reverse-wrist-curl', 'hammer-curl'],
  traps: ['barbell-shrug', 'face-pull', 'dumbbell-shrug', 'barbell-row'],
  lats: ['pull-up', 'barbell-row', 'lat-pulldown', 'dumbbell-row'],
  lowerback: ['romanian-deadlift', 'back-extension', 'superman', 'good-morning'],
  neck: ['cat-cow'],
  glutes: ['hip-thrust', 'glute-bridge', 'barbell-back-squat', 'romanian-deadlift'],
  quads: ['barbell-back-squat', 'goblet-squat', 'walking-lunge', 'leg-press'],
  hamstrings: ['romanian-deadlift', 'lying-leg-curl', 'dumbbell-rdl', 'seated-leg-curl'],
  calves: ['standing-calf-raise', 'seated-calf-raise', 'dumbbell-calf-raise', 'donkey-calf-raise'],
  tibialis: ['tibialis-raise', 'toe-raise-wall'],
  groin: ['hip-adduction', 'side-lying-adduction', 'sumo-deadlift'],
  hands: ['farmer-carry', 'plate-pinch', 'pull-up'],
  feet: ['feet-elevated-calf', 'standing-calf-raise', 'tibialis-raise'],
}

const ladders = [
  ['incline-push-up', 'push-up', 'diamond-push-up'],
  ['incline-push-up', 'push-up', 'chest-dip'],
  ['machine-chest-press', 'dumbbell-bench-press', 'barbell-bench-press'],
  ['bodyweight-squat', 'goblet-squat', 'barbell-back-squat'],
  ['split-squat', 'walking-lunge', 'bulgarian-split-squat'],
  ['inverted-row', 'dumbbell-row', 'barbell-row'],
  ['lat-pulldown', 'chin-up', 'pull-up'],
  ['glute-bridge', 'barbell-glute-bridge', 'hip-thrust'],
  ['bench-dip', 'close-grip-push-up', 'parallel-bar-dip'],
  ['dumbbell-curl', 'ez-bar-curl', 'barbell-curl'],
  ['machine-shoulder-press', 'seated-dumbbell-press', 'overhead-press'],
  ['dumbbell-rdl', 'romanian-deadlift', 'barbell-deadlift'],
  ['crunch', 'sit-up', 'hanging-leg-raise'],
  ['dead-bug', 'plank', 'ab-wheel'],
  ['seated-calf-raise', 'dumbbell-calf-raise', 'standing-calf-raise'],
]

export function muscleFunction(id: string, locale: Locale) {
  const direct = muscleFunctions[id]
  if (direct) return direct[locale]
  const parent = muscles.find((muscle) => muscle.id === id)?.parent
  return parent ? muscleFunctions[parent]?.[locale] ?? '' : ''
}

export function featuredExercises(muscle: string) {
  const preferred = featuredByMuscle[muscle] ?? featuredByMuscle[muscles.find((item) => item.id === muscle)?.parent ?? ''] ?? []
  const picked = preferred.map((slug) => exercises.find((exercise) => exercise.slug === slug)).filter((exercise): exercise is Exercise => Boolean(exercise))
  if (picked.length > 0) return picked.filter((exercise) => muscleMatches([...exercise.primary, ...exercise.secondary, ...exercise.tertiary], muscle)).slice(0, 4)
  return exercises.filter((exercise) => muscleMatches(exercise.primary, muscle)).slice(0, 4)
}

export function progressionFor(slug: string) {
  const easier = new Set<string>()
  const harder = new Set<string>()
  for (const ladder of ladders) {
    const index = ladder.indexOf(slug)
    if (index < 0) continue
    if (ladder[index - 1]) easier.add(ladder[index - 1])
    if (ladder[index + 1]) harder.add(ladder[index + 1])
  }
  const resolve = (ids: Set<string>) => [...ids].map((id) => exercises.find((exercise) => exercise.slug === id)).filter((exercise): exercise is Exercise => Boolean(exercise))
  return { easier: resolve(easier), harder: resolve(harder) }
}

function family(exercise: Exercise) {
  const slug = exercise.slug
  if (slug.includes('squat') || slug === 'leg-press' || slug === 'leg-extension') return 'squat'
  if (slug.includes('deadlift') || slug.includes('rdl') || slug.includes('good-morning') || slug === 'rack-pull' || slug.includes('pull-through')) return 'hinge'
  if (slug.includes('lunge') || slug.includes('split') || slug.includes('step-up')) return 'lunge'
  if (slug.includes('row') || slug.includes('face-pull') || slug.includes('pull-apart')) return 'row'
  if (slug.includes('pulldown') || slug.includes('pull-up') || slug.includes('chin-up')) return 'vertical-pull'
  if (slug.includes('overhead') || slug.includes('shoulder-press') || slug.includes('arnold') || slug.includes('push-press') || slug === 'overhead-press') return 'overhead'
  if (slug.includes('press') || slug.includes('push-up') || slug.includes('dip') || slug.includes('fly') || slug.includes('crossover') || slug.includes('pec-deck')) return 'press'
  if (slug.includes('curl') && !slug.includes('leg-curl') && !slug.includes('nordic')) return 'curl'
  if (slug.includes('triceps') || slug.includes('pushdown') || slug.includes('skull') || slug.includes('kickback')) return 'triceps'
  if (slug.includes('raise') || slug.includes('shrug')) return 'raise'
  if (slug.includes('calf')) return 'calf'
  if (exercise.force === 'static' || slug.includes('plank') || slug.includes('dead-bug') || slug.includes('pallof')) return 'brace'
  if (exercise.primary.some((id) => id.includes('abdominal') || id === 'obliques' || id === 'abdominals')) return 'core'
  if (exercise.equipment === 'stretches' || exercise.equipment === 'yoga' || exercise.equipment === 'recovery') return 'mobility'
  if (slug.includes('carry') || slug.includes('pinch') || slug.includes('farmer')) return 'carry'
  return 'general'
}

const mistakes: Record<string, [Text, Text, Text]> = {
  squat: [
    { pt: 'Deixar os joelhos caírem para dentro na subida.', en: 'Letting the knees cave inward on the way up.' },
    { pt: 'Tirar os calcanhares do chão para completar a repetição.', en: 'Lifting the heels to finish the repetition.' },
    { pt: 'Arredondar a lombar no fundo do movimento.', en: 'Rounding the lower back at the bottom.' },
  ],
  hinge: [
    { pt: 'Dobrar a coluna em vez de levar o quadril para trás.', en: 'Bending the spine instead of sending the hips back.' },
    { pt: 'Afastar a carga do corpo durante a subida.', en: 'Letting the load drift away from the body on the way up.' },
    { pt: 'Travar os joelhos e perder a tensão dos posteriores.', en: 'Locking the knees and losing hamstring tension.' },
  ],
  lunge: [
    { pt: 'Dar um passo curto demais e jogar o joelho muito à frente.', en: 'Taking too short a step and driving the knee far forward.' },
    { pt: 'Inclinar o tronco para o lado ao subir.', en: 'Leaning the torso to one side while standing up.' },
    { pt: 'Bater o joelho de trás no chão sem controle.', en: 'Dropping the back knee to the floor without control.' },
  ],
  row: [
    { pt: 'Encolher os ombros em vez de levar os cotovelos para trás.', en: 'Shrugging the shoulders instead of driving the elbows back.' },
    { pt: 'Usar impulso do tronco para terminar a puxada.', en: 'Using torso momentum to finish the pull.' },
    { pt: 'Soltar as escápulas e arredondar a parte alta das costas.', en: 'Letting the shoulder blades drift and rounding the upper back.' },
  ],
  'vertical-pull': [
    { pt: 'Balançar o corpo para subir ou puxar a barra.', en: 'Swinging the body to rise or pull the bar.' },
    { pt: 'Puxar só com os braços e deixar as escápulas paradas.', en: 'Pulling only with the arms and leaving the shoulder blades still.' },
    { pt: 'Descer sem controlar a volta até o alongamento.', en: 'Dropping back down without controlling the stretch.' },
  ],
  overhead: [
    { pt: 'Arquear a lombar para compensar a falta de mobilidade.', en: 'Overarching the lower back to make up for limited mobility.' },
    { pt: 'Abrir demais os cotovelos e perder a linha do punho.', en: 'Flaring the elbows and losing the wrist line.' },
    { pt: 'Descer a carga atrás da cabeça sem controle.', en: 'Lowering the load behind the head without control.' },
  ],
  press: [
    { pt: 'Deixar os cotovelos abrirem demais para os lados.', en: 'Letting the elbows flare too far out to the sides.' },
    { pt: 'Quicar a carga no peito ou perder a pausa do fundo.', en: 'Bouncing the load off the chest or losing the bottom position.' },
    { pt: 'Elevar o quadril ou perder o apoio das escápulas.', en: 'Lifting the hips or losing shoulder-blade support.' },
  ],
  curl: [
    { pt: 'Balançar o tronco para subir o peso.', en: 'Swinging the torso to lift the weight.' },
    { pt: 'Mover os cotovelos para frente no meio da rosca.', en: 'Letting the elbows drift forward during the curl.' },
    { pt: 'Descer rápido e perder a fase de controle.', en: 'Dropping the weight quickly and losing the lowering phase.' },
  ],
  triceps: [
    { pt: 'Abrir os cotovelos e transformar o movimento em empurrão de ombro.', en: 'Flaring the elbows and turning the move into a shoulder press.' },
    { pt: 'Usar impulso do tronco para estender o braço.', en: 'Using torso momentum to straighten the arm.' },
    { pt: 'Travar o cotovelo com impacto no final.', en: 'Snapping the elbow into lockout.' },
  ],
  raise: [
    { pt: 'Subir acima da linha útil e encolher o pescoço.', en: 'Lifting past a useful line and shrugging the neck.' },
    { pt: 'Balançar o peso com o tronco.', en: 'Swinging the weight with the torso.' },
    { pt: 'Descer sem controle até perder a tensão.', en: 'Lowering without control until tension disappears.' },
  ],
  calf: [
    { pt: 'Fazer repetições curtas, sem subir até a ponta.', en: 'Using short reps instead of rising fully onto the toes.' },
    { pt: 'Quicar no fundo em vez de alongar a panturrilha.', en: 'Bouncing at the bottom instead of stretching the calf.' },
    { pt: 'Dobrar os joelhos quando o exercício pede joelho estável.', en: 'Bending the knees when the drill asks for a steady knee.' },
  ],
  brace: [
    { pt: 'Deixar o quadril cair ou subir demais.', en: 'Letting the hips sag or pike too high.' },
    { pt: 'Prender a respiração durante a sustentação.', en: 'Holding the breath during the hold.' },
    { pt: 'Perder o alinhamento entre cabeça, tronco e quadril.', en: 'Losing the line between head, trunk, and hips.' },
  ],
  core: [
    { pt: 'Puxar o pescoço com as mãos para completar a repetição.', en: 'Pulling the neck with the hands to finish the rep.' },
    { pt: 'Usar impulso em vez de enrolar o tronco.', en: 'Using momentum instead of curling the trunk.' },
    { pt: 'Arquear a lombar quando as pernas descem.', en: 'Arching the lower back as the legs lower.' },
  ],
  mobility: [
    { pt: 'Forçar a amplitude até sentir dor aguda.', en: 'Forcing the range until sharp pain appears.' },
    { pt: 'Prender a respiração durante o alongamento.', en: 'Holding the breath during the stretch.' },
    { pt: 'Fazer o movimento rápido, sem pausa no ponto confortável.', en: 'Moving quickly, without a pause at the comfortable point.' },
  ],
  carry: [
    { pt: 'Inclinar o tronco para um dos lados.', en: 'Leaning the torso to one side.' },
    { pt: 'Dar passos longos e perder a postura alta.', en: 'Taking long steps and losing a tall posture.' },
    { pt: 'Relaxar a pegada antes de terminar o percurso.', en: 'Relaxing the grip before the carry is finished.' },
  ],
  general: [
    { pt: 'Aumentar a carga antes de repetir a mesma técnica.', en: 'Adding load before the same technique can be repeated.' },
    { pt: 'Encurtar a amplitude para terminar a série.', en: 'Shortening the range to finish the set.' },
    { pt: 'Prender a respiração nas repetições mais difíceis.', en: 'Holding the breath on the harder repetitions.' },
  ],
}

export function mistakesFor(exercise: Exercise, locale: Locale) {
  return mistakes[family(exercise)].map((item) => item[locale])
}

export function rootMuscle(id: MuscleId) {
  return muscles.find((muscle) => muscle.id === id)?.parent ?? id
}
