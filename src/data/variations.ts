import type { Difficulty, EquipmentId, Exercise, Force, Mechanic, MuscleId } from '../types'

function variation(
  slug: string,
  pt: string,
  en: string,
  primary: MuscleId[],
  secondary: MuscleId[],
  equipment: EquipmentId,
  difficulty: Difficulty,
  force: Force,
  mechanic: Mechanic,
  grip: [string, string],
  steps: [[string, string, string], [string, string, string]],
  tip: [string, string],
): Exercise {
  return {
    slug,
    name: { pt, en },
    primary,
    secondary,
    tertiary: [],
    equipment,
    difficulty,
    force,
    mechanic,
    grips: { pt: grip[0], en: grip[1] },
    steps: { pt: [...steps[0]], en: [...steps[1]] },
    tips: { pt: tip[0], en: tip[1] },
  }
}

const press: [[string, string, string], [string, string, string]] = [
  ['Ajuste a base e mantenha as escápulas firmes.', 'Empurre a carga até os braços ficarem quase estendidos.', 'Desça com controle até o alongamento confortável.'],
  ['Set your base and keep the shoulder blades steady.', 'Press the load until the arms are nearly straight.', 'Lower with control to a comfortable stretch.'],
]
const pull: [[string, string, string], [string, string, string]] = [
  ['Comece com os braços alongados e o tronco estável.', 'Puxe levando os cotovelos para trás ou para baixo.', 'Volte devagar até sentir o alongamento.'],
  ['Start with the arms long and the torso steady.', 'Pull by driving the elbows back or down.', 'Return slowly until you feel the stretch.'],
]
const hinge: [[string, string, string], [string, string, string]] = [
  ['Mantenha a coluna neutra e os joelhos levemente flexionados.', 'Leve o quadril para trás até alongar os posteriores.', 'Suba estendendo o quadril, sem arquear a lombar.'],
  ['Keep a neutral spine and a soft bend in the knees.', 'Send the hips back until the hamstrings stretch.', 'Stand by extending the hips without arching the lower back.'],
]
const squat: [[string, string, string], [string, string, string]] = [
  ['Afaste os pés e mantenha o peito aberto.', 'Desça com o quadril até a profundidade controlada.', 'Suba empurrando o chão, com os joelhos na direção dos pés.'],
  ['Set the feet and keep the chest tall.', 'Sit the hips down to a controlled depth.', 'Stand by pushing the floor, knees tracking over the feet.'],
]
const curl: [[string, string, string], [string, string, string]] = [
  ['Mantenha os cotovelos junto ao corpo.', 'Flexione sem balançar o tronco.', 'Desça até quase estender os braços.'],
  ['Keep the elbows close to the body.', 'Curl without swinging the torso.', 'Lower until the arms are nearly straight.'],
]
const core: [[string, string, string], [string, string, string]] = [
  ['Apoie a lombar e encaixe as costelas.', 'Mova só até onde o abdômen controla o tronco.', 'Volte sem soltar a tensão de uma vez.'],
  ['Support the lower back and keep the ribs down.', 'Move only as far as the abs can control the torso.', 'Return without releasing the tension all at once.'],
]
const raise: [[string, string, string], [string, string, string]] = [
  ['Fique alto, com os ombros longe das orelhas.', 'Eleve os braços até a linha dos ombros.', 'Desça devagar, sem usar impulso.'],
  ['Stand tall with the shoulders away from the ears.', 'Raise the arms to about shoulder height.', 'Lower slowly without using momentum.'],
]

const hold: [string, string] = ['Pare se a articulação perder o alinhamento ou se surgir dor aguda.', 'Stop if a joint loses alignment or sharp pain appears.']

export const variations: Exercise[] = [
  variation('dumbbell-bench-press', 'Supino reto com halteres', 'Dumbbell Bench Press', ['chest', 'mid-lower-pectoralis'], ['triceps', 'front-shoulders'], 'dumbbells', 'beginner', 'push', 'compound', ['Pronada', 'Overhand'], press, hold),
  variation('incline-barbell-bench-press', 'Supino inclinado com barra', 'Incline Barbell Bench Press', ['upper-pectoralis', 'chest'], ['front-shoulders', 'triceps'], 'barbell', 'intermediate', 'push', 'compound', ['Pronada', 'Overhand'], press, hold),
  variation('decline-barbell-bench-press', 'Supino declinado com barra', 'Decline Barbell Bench Press', ['mid-lower-pectoralis', 'chest'], ['triceps'], 'barbell', 'intermediate', 'push', 'compound', ['Pronada', 'Overhand'], press, hold),
  variation('decline-dumbbell-press', 'Supino declinado com halteres', 'Decline Dumbbell Press', ['mid-lower-pectoralis', 'chest'], ['triceps'], 'dumbbells', 'beginner', 'push', 'compound', ['Pronada', 'Overhand'], press, hold),
  variation('dumbbell-fly', 'Crucifixo com halteres', 'Dumbbell Fly', ['chest', 'mid-lower-pectoralis'], ['front-shoulders'], 'dumbbells', 'beginner', 'push', 'isolation', ['Neutra', 'Neutral'], [
    ['Deite com os halteres acima do peito e cotovelos levemente flexionados.', 'Abra os braços em arco até o peito alongar.', 'Feche o arco sem bater os halteres.'],
    ['Lie with the dumbbells above the chest and a soft elbow bend.', 'Open the arms in an arc until the chest stretches.', 'Close the arc without banging the dumbbells.'],
  ], hold),
  variation('incline-dumbbell-fly', 'Crucifixo inclinado', 'Incline Dumbbell Fly', ['upper-pectoralis', 'chest'], ['front-shoulders'], 'dumbbells', 'beginner', 'push', 'isolation', ['Neutra', 'Neutral'], [
    ['Ajuste o banco entre 30 e 45 graus.', 'Abra os braços até alongar a parte alta do peito.', 'Volte fechando o arco com controle.'],
    ['Set the bench between 30 and 45 degrees.', 'Open the arms until the upper chest stretches.', 'Close the arc with control.'],
  ], hold),
  variation('cable-crossover', 'Crossover no cabo', 'Cable Crossover', ['chest', 'mid-lower-pectoralis'], ['front-shoulders'], 'cables', 'beginner', 'push', 'isolation', ['Pronada', 'Overhand'], [
    ['Dê um passo à frente com um pé e incline levemente o tronco.', 'Traga as mãos à frente do peito em arco.', 'Abra os braços até o alongamento, sem perder a postura.'],
    ['Step forward and lean the torso slightly.', 'Bring the hands together in front of the chest.', 'Open the arms to a stretch without losing posture.'],
  ], hold),
  variation('pec-deck', 'Voador peitoral', 'Pec Deck Fly', ['chest'], ['front-shoulders'], 'machine', 'novice', 'push', 'isolation', ['Apoio', 'Handles'], [
    ['Ajuste o banco para as mãos ficarem na linha do peito.', 'Junte os braços à frente sem encolher os ombros.', 'Volte até o peito alongar.'],
    ['Set the seat so the hands meet at chest height.', 'Bring the arms together without shrugging.', 'Return until the chest stretches.'],
  ], hold),
  variation('machine-chest-press', 'Supino na máquina', 'Machine Chest Press', ['chest', 'mid-lower-pectoralis'], ['triceps', 'front-shoulders'], 'machine', 'novice', 'push', 'compound', ['Pronada', 'Overhand'], press, hold),
  variation('smith-bench-press', 'Supino no Smith', 'Smith Machine Bench Press', ['chest', 'mid-lower-pectoralis'], ['triceps', 'front-shoulders'], 'smith-machine', 'beginner', 'push', 'compound', ['Pronada', 'Overhand'], press, hold),
  variation('wide-push-up', 'Flexão aberta', 'Wide Push-up', ['chest'], ['triceps', 'front-shoulders'], 'bodyweight', 'beginner', 'push', 'compound', ['Pronada', 'Overhand'], [
    ['Apoie as mãos bem mais abertas que os ombros.', 'Desça o peito mantendo o corpo alinhado.', 'Empurre o chão até voltar ao início.'],
    ['Place the hands much wider than the shoulders.', 'Lower the chest while keeping the body straight.', 'Press the floor away to return to the start.'],
  ], hold),
  variation('incline-push-up', 'Flexão inclinada', 'Incline Push-up', ['chest', 'mid-lower-pectoralis'], ['triceps'], 'bodyweight', 'novice', 'push', 'compound', ['Pronada', 'Overhand'], [
    ['Apoie as mãos em um banco, um pouco mais abertas que os ombros.', 'Desça o peito em direção ao apoio.', 'Empurre até estender os braços.'],
    ['Place the hands on a bench, slightly wider than the shoulders.', 'Lower the chest toward the support.', 'Press until the arms straighten.'],
  ], hold),
  variation('chest-dip', 'Mergulho para peito', 'Chest Dip', ['chest', 'mid-lower-pectoralis'], ['triceps', 'front-shoulders'], 'bodyweight', 'intermediate', 'push', 'compound', ['Neutra', 'Neutral'], [
    ['Segure as paralelas e incline o tronco um pouco à frente.', 'Desça até os ombros ficarem na linha dos cotovelos.', 'Suba sem travar os cotovelos com força.'],
    ['Hold the bars and lean the torso slightly forward.', 'Lower until the shoulders are about level with the elbows.', 'Press up without slamming the elbows straight.'],
  ], hold),

  variation('lat-pulldown', 'Puxada aberta', 'Wide-grip Lat Pulldown', ['lats'], ['biceps', 'rear-shoulders'], 'cables', 'beginner', 'pull', 'compound', ['Pronada', 'Overhand'], pull, hold),
  variation('close-grip-pulldown', 'Puxada fechada', 'Close-grip Lat Pulldown', ['lats'], ['biceps', 'traps-middle'], 'cables', 'beginner', 'pull', 'compound', ['Neutra', 'Neutral'], pull, hold),
  variation('underhand-pulldown', 'Puxada supinada', 'Underhand Lat Pulldown', ['lats', 'biceps'], ['forearms'], 'cables', 'beginner', 'pull', 'compound', ['Supinada', 'Underhand'], pull, hold),
  variation('seated-cable-row', 'Remada sentada no cabo', 'Seated Cable Row', ['lats', 'traps-middle'], ['biceps', 'rear-shoulders'], 'cables', 'beginner', 'pull', 'compound', ['Neutra', 'Neutral'], pull, hold),
  variation('t-bar-row', 'Remada cavalinho', 'T-bar Row', ['lats', 'traps-middle'], ['biceps', 'lowerback'], 'barbell', 'intermediate', 'pull', 'compound', ['Neutra', 'Neutral'], pull, hold),
  variation('inverted-row', 'Remada invertida', 'Inverted Row', ['lats', 'traps-middle'], ['biceps', 'rear-shoulders'], 'bodyweight', 'beginner', 'pull', 'compound', ['Pronada', 'Overhand'], pull, hold),
  variation('straight-arm-pulldown', 'Pulldown com braços retos', 'Straight-arm Pulldown', ['lats'], ['triceps', 'abdominals'], 'cables', 'beginner', 'pull', 'isolation', ['Pronada', 'Overhand'], [
    ['Segure a barra com os braços quase retos.', 'Leve a barra até as coxas sem dobrar os cotovelos.', 'Volte até os braços passarem da linha da cabeça.'],
    ['Hold the bar with the arms nearly straight.', 'Drive the bar to the thighs without bending the elbows.', 'Return until the arms pass the line of the head.'],
  ], hold),
  variation('dumbbell-pullover', 'Pullover com halter', 'Dumbbell Pullover', ['lats', 'chest'], ['triceps'], 'dumbbells', 'intermediate', 'pull', 'compound', ['Neutra', 'Neutral'], [
    ['Deite no banco e segure o halter acima do peito.', 'Leve o peso para trás da cabeça com cotovelos macios.', 'Volte o halter sobre o peito.'],
    ['Lie on the bench and hold the dumbbell above the chest.', 'Lower the weight behind the head with soft elbows.', 'Bring the dumbbell back over the chest.'],
  ], hold),
  variation('machine-row', 'Remada na máquina', 'Machine Row', ['lats', 'traps-middle'], ['biceps', 'rear-shoulders'], 'machine', 'novice', 'pull', 'compound', ['Neutra', 'Neutral'], pull, hold),
  variation('reverse-grip-row', 'Remada curvada supinada', 'Reverse-grip Barbell Row', ['lats'], ['biceps', 'lowerback'], 'barbell', 'intermediate', 'pull', 'compound', ['Supinada', 'Underhand'], pull, hold),

  variation('seated-dumbbell-press', 'Desenvolvimento sentado com halteres', 'Seated Dumbbell Shoulder Press', ['front-shoulders', 'shoulders'], ['triceps', 'lateral-deltoid'], 'dumbbells', 'beginner', 'push', 'compound', ['Pronada', 'Overhand'], press, hold),
  variation('standing-dumbbell-press', 'Desenvolvimento em pé com halteres', 'Standing Dumbbell Shoulder Press', ['front-shoulders', 'shoulders'], ['triceps', 'abdominals'], 'dumbbells', 'intermediate', 'push', 'compound', ['Pronada', 'Overhand'], press, hold),
  variation('arnold-press', 'Desenvolvimento Arnold', 'Arnold Press', ['front-shoulders', 'lateral-deltoid'], ['triceps'], 'dumbbells', 'intermediate', 'push', 'compound', ['Supinada', 'Underhand'], [
    ['Comece com as palmas voltadas para você, na altura do queixo.', 'Gire as palmas para frente enquanto empurra para cima.', 'Desça invertendo o giro com controle.'],
    ['Start with the palms facing you at chin height.', 'Rotate the palms forward as you press up.', 'Lower while reversing the rotation with control.'],
  ], hold),
  variation('smith-shoulder-press', 'Desenvolvimento no Smith', 'Smith Machine Shoulder Press', ['front-shoulders', 'shoulders'], ['triceps'], 'smith-machine', 'beginner', 'push', 'compound', ['Pronada', 'Overhand'], press, hold),
  variation('machine-shoulder-press', 'Desenvolvimento na máquina', 'Machine Shoulder Press', ['front-shoulders', 'shoulders'], ['triceps'], 'machine', 'novice', 'push', 'compound', ['Pronada', 'Overhand'], press, hold),
  variation('dumbbell-front-raise', 'Elevação frontal com halteres', 'Dumbbell Front Raise', ['front-shoulders', 'anterior-deltoid'], ['chest'], 'dumbbells', 'beginner', 'push', 'isolation', ['Pronada', 'Overhand'], raise, hold),
  variation('cable-lateral-raise', 'Elevação lateral no cabo', 'Cable Lateral Raise', ['lateral-deltoid', 'shoulders'], ['traps'], 'cables', 'beginner', 'push', 'isolation', ['Neutra', 'Neutral'], raise, hold),
  variation('seated-lateral-raise', 'Elevação lateral sentado', 'Seated Lateral Raise', ['lateral-deltoid', 'shoulders'], ['traps'], 'dumbbells', 'beginner', 'push', 'isolation', ['Neutra', 'Neutral'], raise, hold),
  variation('reverse-fly', 'Crucifixo inverso', 'Reverse Fly', ['rear-shoulders', 'posterior-deltoid'], ['traps-middle'], 'dumbbells', 'beginner', 'pull', 'isolation', ['Neutra', 'Neutral'], [
    ['Incline o tronco e deixe os halteres pendendo.', 'Abra os braços até a linha dos ombros.', 'Volte sem balançar o tronco.'],
    ['Hinge forward and let the dumbbells hang.', 'Open the arms out to shoulder height.', 'Return without swinging the torso.'],
  ], hold),
  variation('upright-row', 'Remada alta', 'Upright Row', ['lateral-deltoid', 'traps'], ['biceps'], 'barbell', 'intermediate', 'pull', 'compound', ['Pronada', 'Overhand'], [
    ['Segure a barra na frente das coxas.', 'Puxe os cotovelos para cima até a linha do peito.', 'Desça a barra com controle.'],
    ['Hold the bar in front of the thighs.', 'Pull the elbows up to about chest height.', 'Lower the bar with control.'],
  ], ['Pare antes se o ombro pinçar no topo.', 'Stop sooner if the shoulder pinches at the top.']),
  variation('push-press', 'Push press', 'Push Press', ['front-shoulders', 'shoulders'], ['triceps', 'quads'], 'barbell', 'intermediate', 'push', 'compound', ['Pronada', 'Overhand'], [
    ['Apoie a barra nos ombros e flexione um pouco os joelhos.', 'Estenda as pernas e empurre a barra acima da cabeça.', 'Desça a barra de volta aos ombros.'],
    ['Rest the bar on the shoulders and bend the knees slightly.', 'Drive through the legs and press the bar overhead.', 'Lower the bar back to the shoulders.'],
  ], hold),

  variation('dumbbell-curl', 'Rosca com halteres', 'Dumbbell Curl', ['biceps'], ['forearms'], 'dumbbells', 'novice', 'pull', 'isolation', ['Supinada', 'Underhand'], curl, hold),
  variation('hammer-curl', 'Rosca martelo', 'Hammer Curl', ['biceps', 'forearms'], ['long-head-bicep'], 'dumbbells', 'beginner', 'pull', 'isolation', ['Neutra', 'Neutral'], curl, hold),
  variation('preacher-curl', 'Rosca scott', 'Preacher Curl', ['short-head-bicep', 'biceps'], ['forearms'], 'barbell', 'beginner', 'pull', 'isolation', ['Supinada', 'Underhand'], curl, hold),
  variation('concentration-curl', 'Rosca concentrada', 'Concentration Curl', ['short-head-bicep', 'biceps'], ['forearms'], 'dumbbells', 'beginner', 'pull', 'isolation', ['Supinada', 'Underhand'], curl, hold),
  variation('cable-curl', 'Rosca no cabo', 'Cable Curl', ['biceps'], ['forearms'], 'cables', 'beginner', 'pull', 'isolation', ['Supinada', 'Underhand'], curl, hold),
  variation('ez-bar-curl', 'Rosca com barra W', 'EZ-bar Curl', ['biceps'], ['forearms'], 'barbell', 'beginner', 'pull', 'isolation', ['Supinada', 'Underhand'], curl, hold),
  variation('reverse-curl', 'Rosca inversa', 'Reverse Curl', ['forearms', 'biceps'], ['wrist-extensors'], 'barbell', 'beginner', 'pull', 'isolation', ['Pronada', 'Overhand'], curl, hold),
  variation('zottman-curl', 'Rosca Zottman', 'Zottman Curl', ['biceps', 'forearms'], ['wrist-extensors'], 'dumbbells', 'intermediate', 'pull', 'isolation', ['Supinada', 'Underhand'], [
    ['Suba os halteres com as palmas para cima.', 'No topo, gire as palmas para baixo.', 'Desça com essa pegada e gire de volta embaixo.'],
    ['Curl the dumbbells with the palms up.', 'At the top, rotate the palms down.', 'Lower in that grip and rotate back at the bottom.'],
  ], hold),
  variation('seated-dumbbell-curl', 'Rosca sentada', 'Seated Dumbbell Curl', ['biceps', 'long-head-bicep'], ['forearms'], 'dumbbells', 'beginner', 'pull', 'isolation', ['Supinada', 'Underhand'], curl, hold),

  variation('skull-crusher', 'Tríceps testa', 'Skull Crusher', ['triceps', 'long-head-triceps'], ['forearms'], 'barbell', 'intermediate', 'push', 'isolation', ['Pronada', 'Overhand'], [
    ['Deite e segure a barra acima do peito.', 'Dobre os cotovelos e leve a barra em direção à testa.', 'Estenda os cotovelos sem abrir demais os braços.'],
    ['Lie down and hold the bar above the chest.', 'Bend the elbows and lower the bar toward the forehead.', 'Extend the elbows without flaring the arms wide.'],
  ], hold),
  variation('overhead-triceps-extension', 'Tríceps francês', 'Overhead Triceps Extension', ['triceps', 'long-head-triceps'], ['forearms'], 'dumbbells', 'beginner', 'push', 'isolation', ['Neutra', 'Neutral'], [
    ['Segure o halter acima da cabeça com os braços estendidos.', 'Desça o peso atrás da cabeça, cotovelos apontando para cima.', 'Estenda os braços sem arquear a lombar.'],
    ['Hold the dumbbell overhead with the arms straight.', 'Lower the weight behind the head, elbows pointing up.', 'Straighten the arms without arching the lower back.'],
  ], hold),
  variation('triceps-kickback', 'Tríceps coice', 'Triceps Kickback', ['triceps', 'lateral-head-triceps'], ['rear-shoulders'], 'dumbbells', 'beginner', 'push', 'isolation', ['Neutra', 'Neutral'], [
    ['Incline o tronco e mantenha o braço junto ao corpo.', 'Estenda o cotovelo até o braço ficar reto.', 'Volte só o antebraço, sem balançar o ombro.'],
    ['Hinge forward and keep the upper arm close to the body.', 'Extend the elbow until the arm is straight.', 'Return only the forearm, without swinging the shoulder.'],
  ], hold),
  variation('rope-pushdown', 'Tríceps corda', 'Rope Pushdown', ['triceps', 'lateral-head-triceps'], ['forearms'], 'cables', 'beginner', 'push', 'isolation', ['Neutra', 'Neutral'], [
    ['Mantenha os cotovelos parados ao lado do corpo.', 'Empurre a corda para baixo e afaste as pontas no final.', 'Volte até os antebraços passarem da linha paralela.'],
    ['Keep the elbows still beside the body.', 'Press the rope down and spread the ends at the bottom.', 'Return until the forearms pass parallel.'],
  ], hold),
  variation('bench-dip', 'Mergulho no banco', 'Bench Dip', ['triceps', 'medial-head-triceps'], ['chest', 'front-shoulders'], 'bodyweight', 'beginner', 'push', 'compound', ['Apoio', 'Support'], [
    ['Apoie as mãos no banco atrás do corpo.', 'Desça flexionando os cotovelos para trás.', 'Suba até os braços ficarem quase retos.'],
    ['Place the hands on a bench behind the body.', 'Lower by bending the elbows back.', 'Press up until the arms are nearly straight.'],
  ], ['Reduza a profundidade se o ombro incomodar.', 'Shorten the depth if the shoulder feels uncomfortable.']),
  variation('parallel-bar-dip', 'Mergulho nas paralelas', 'Parallel Bar Dip', ['triceps', 'chest'], ['front-shoulders'], 'bodyweight', 'intermediate', 'push', 'compound', ['Neutra', 'Neutral'], [
    ['Segure as paralelas com o tronco mais vertical.', 'Desça até os cotovelos formarem cerca de 90 graus.', 'Suba sem balançar as pernas.'],
    ['Hold the bars with the torso more upright.', 'Lower until the elbows are about 90 degrees.', 'Press up without swinging the legs.'],
  ], hold),
  variation('machine-triceps-extension', 'Tríceps na máquina', 'Machine Triceps Extension', ['triceps'], ['forearms'], 'machine', 'novice', 'push', 'isolation', ['Pronada', 'Overhand'], [
    ['Ajuste o banco e apoie os braços.', 'Estenda os cotovelos até o fim do movimento.', 'Volte com controle.'],
    ['Set the seat and rest the arms.', 'Extend the elbows through the full motion.', 'Return with control.'],
  ], hold),
  variation('close-grip-push-up', 'Flexão fechada', 'Close-grip Push-up', ['triceps', 'chest'], ['front-shoulders'], 'bodyweight', 'beginner', 'push', 'compound', ['Pronada', 'Overhand'], [
    ['Apoie as mãos na largura dos ombros.', 'Desça com os cotovelos perto do corpo.', 'Empurre até estender os braços.'],
    ['Place the hands at shoulder width.', 'Lower with the elbows close to the body.', 'Press until the arms straighten.'],
  ], hold),

  variation('front-squat', 'Agachamento frontal', 'Front Squat', ['quads', 'glutes'], ['abdominals', 'traps'], 'barbell', 'intermediate', 'push', 'compound', ['Apoio', 'Front rack'], squat, hold),
  variation('hack-squat', 'Agachamento hack', 'Hack Squat', ['quads', 'glutes'], ['hamstrings'], 'machine', 'beginner', 'push', 'compound', ['Apoio', 'Handles'], squat, hold),
  variation('leg-extension', 'Cadeira extensora', 'Leg Extension', ['quads', 'rectus-femoris'], [], 'machine', 'novice', 'push', 'isolation', ['Apoio', 'Handles'], [
    ['Ajuste o encosto para o joelho alinhar com o eixo da máquina.', 'Estenda os joelhos até quase travar.', 'Desça o peso com controle.'],
    ['Set the pad so the knees line up with the machine pivot.', 'Extend the knees until they are nearly straight.', 'Lower the weight with control.'],
  ], hold),
  variation('dumbbell-squat', 'Agachamento com halteres', 'Dumbbell Squat', ['quads', 'glutes'], ['hamstrings'], 'dumbbells', 'beginner', 'push', 'compound', ['Neutra', 'Neutral'], squat, hold),
  variation('box-squat', 'Agachamento na caixa', 'Box Squat', ['quads', 'glutes'], ['hamstrings', 'lowerback'], 'barbell', 'intermediate', 'push', 'compound', ['Pronada', 'Overhand'], squat, hold),
  variation('jump-squat', 'Agachamento com salto', 'Jump Squat', ['quads', 'glutes'], ['calves'], 'bodyweight', 'intermediate', 'push', 'compound', ['Sem carga', 'None'], [
    ['Agache até uma profundidade confortável.', 'Salte estendendo quadril, joelhos e tornozelos.', 'Aterrisse macio e volte a agachar.'],
    ['Squat to a comfortable depth.', 'Jump by extending the hips, knees, and ankles.', 'Land softly and sink into the next squat.'],
  ], hold),
  variation('reverse-lunge', 'Afundo reverso', 'Reverse Lunge', ['quads', 'glutes'], ['hamstrings'], 'dumbbells', 'beginner', 'push', 'compound', ['Neutra', 'Neutral'], [
    ['Dê um passo para trás e desça o joelho de trás.', 'Mantenha o tronco alto e o joelho da frente alinhado.', 'Empurre o pé da frente para voltar.'],
    ['Step back and lower the rear knee.', 'Keep the torso tall and the front knee aligned.', 'Drive through the front foot to return.'],
  ], hold),
  variation('dumbbell-step-up', 'Subida no banco', 'Dumbbell Step-up', ['quads', 'glutes'], ['calves'], 'dumbbells', 'beginner', 'push', 'compound', ['Neutra', 'Neutral'], [
    ['Apoie o pé inteiro no banco.', 'Suba empurrando o calcanhar, sem impulso da perna de baixo.', 'Desça com controle e troque o lado.'],
    ['Place the whole foot on the bench.', 'Stand by driving through the heel, without pushing off the lower leg.', 'Lower with control and switch sides.'],
  ], hold),
  variation('split-squat', 'Agachamento afundo', 'Split Squat', ['quads', 'glutes'], ['hamstrings'], 'bodyweight', 'beginner', 'push', 'compound', ['Sem carga', 'None'], squat, hold),
  variation('overhead-squat', 'Agachamento overhead', 'Overhead Squat', ['quads', 'glutes'], ['shoulders', 'abdominals'], 'barbell', 'advanced', 'push', 'compound', ['Pronada', 'Overhand'], squat, ['Mantenha a barra acima da cabeça o tempo todo.', 'Keep the bar overhead for the whole repetition.']),

  variation('barbell-deadlift', 'Levantamento terra', 'Barbell Deadlift', ['hamstrings', 'glutes', 'lowerback'], ['quads', 'traps', 'forearms'], 'barbell', 'intermediate', 'pull', 'compound', ['Pronada', 'Overhand'], hinge, hold),
  variation('stiff-leg-deadlift', 'Stiff com barra', 'Stiff-leg Deadlift', ['hamstrings', 'glutes'], ['lowerback'], 'barbell', 'intermediate', 'pull', 'compound', ['Pronada', 'Overhand'], hinge, hold),
  variation('dumbbell-rdl', 'Stiff com halteres', 'Dumbbell Romanian Deadlift', ['hamstrings', 'glutes'], ['lowerback'], 'dumbbells', 'beginner', 'pull', 'compound', ['Pronada', 'Overhand'], hinge, hold),
  variation('seated-leg-curl', 'Cadeira flexora', 'Seated Leg Curl', ['hamstrings', 'medial-hamstrings'], ['calves'], 'machine', 'novice', 'pull', 'isolation', ['Apoio', 'Handles'], [
    ['Ajuste o encosto e o rolo acima dos calcanhares.', 'Flexione os joelhos até o fim do movimento.', 'Volte com controle, sem soltar o peso.'],
    ['Set the pad and place the roller above the heels.', 'Curl the knees through the full range.', 'Return with control without dropping the weight.'],
  ], hold),
  variation('good-morning', 'Bom dia', 'Good Morning', ['hamstrings', 'lowerback'], ['glutes'], 'barbell', 'intermediate', 'pull', 'compound', ['Pronada', 'Overhand'], hinge, hold),
  variation('nordic-curl', 'Flexão nórdica', 'Nordic Hamstring Curl', ['hamstrings', 'lateral-hamstrings'], ['glutes'], 'bodyweight', 'advanced', 'pull', 'isolation', ['Apoio', 'Support'], [
    ['Ajoelhe com os tornozelos presos.', 'Desça o tronco devagar, freando com os posteriores.', 'Use as mãos se não conseguir voltar.'],
    ['Kneel with the ankles secured.', 'Lower the torso slowly, braking with the hamstrings.', 'Use the hands if you cannot pull yourself back.'],
  ], hold),
  variation('single-leg-rdl', 'Stiff unilateral', 'Single-leg Romanian Deadlift', ['hamstrings', 'glutes'], ['lowerback'], 'dumbbells', 'intermediate', 'pull', 'compound', ['Neutra', 'Neutral'], hinge, hold),

  variation('glute-bridge', 'Ponte de glúteo', 'Glute Bridge', ['glutes', 'gluteus-maximus'], ['hamstrings'], 'bodyweight', 'novice', 'push', 'compound', ['Sem carga', 'None'], [
    ['Deite com os joelhos flexionados e os pés no chão.', 'Eleve o quadril até o tronco alinhar com as coxas.', 'Desça sem relaxar por completo entre as repetições.'],
    ['Lie down with the knees bent and the feet on the floor.', 'Drive the hips up until the torso lines up with the thighs.', 'Lower without fully relaxing between reps.'],
  ], hold),
  variation('cable-kickback', 'Coice no cabo', 'Cable Glute Kickback', ['glutes', 'gluteus-maximus'], ['hamstrings'], 'cables', 'beginner', 'push', 'isolation', ['Apoio', 'Support'], [
    ['Prenda a caneleira e incline levemente o tronco.', 'Leve a perna para trás sem arquear a lombar.', 'Volte com controle.'],
    ['Attach the cuff and lean the torso slightly.', 'Drive the leg back without arching the lower back.', 'Return with control.'],
  ], hold),
  variation('hip-abduction', 'Cadeira abdutora', 'Hip Abduction Machine', ['glutes', 'gluteus-medius'], [], 'machine', 'novice', 'push', 'isolation', ['Apoio', 'Handles'], [
    ['Sente com as costas apoiadas.', 'Afaste os joelhos contra a resistência.', 'Volte devagar até o início.'],
    ['Sit with the back supported.', 'Press the knees outward against the pads.', 'Return slowly to the start.'],
  ], hold),
  variation('sumo-deadlift', 'Levantamento terra sumô', 'Sumo Deadlift', ['glutes', 'quads', 'hamstrings'], ['groin', 'lowerback'], 'barbell', 'intermediate', 'pull', 'compound', ['Pronada', 'Overhand'], hinge, hold),
  variation('cable-pull-through', 'Pull through', 'Cable Pull-through', ['glutes', 'hamstrings'], ['lowerback'], 'cables', 'beginner', 'pull', 'compound', ['Neutra', 'Neutral'], hinge, hold),
  variation('barbell-glute-bridge', 'Ponte com barra', 'Barbell Glute Bridge', ['glutes', 'gluteus-maximus'], ['hamstrings'], 'barbell', 'beginner', 'push', 'compound', ['Pronada', 'Overhand'], [
    ['Apoie a barra sobre o quadril.', 'Eleve o quadril contraindo os glúteos.', 'Desça com controle.'],
    ['Rest the bar across the hips.', 'Drive the hips up by squeezing the glutes.', 'Lower with control.'],
  ], hold),

  variation('seated-calf-raise', 'Panturrilha sentado', 'Seated Calf Raise', ['calves', 'soleus'], ['feet'], 'machine', 'novice', 'push', 'isolation', ['Apoio', 'Handles'], [
    ['Apoie a ponta dos pés e o apoio sobre as coxas.', 'Suba o máximo na ponta dos pés.', 'Desça até alongar a panturrilha.'],
    ['Place the balls of the feet down and the pad on the thighs.', 'Rise as high as possible onto the toes.', 'Lower until the calves stretch.'],
  ], hold),
  variation('dumbbell-calf-raise', 'Panturrilha com halteres', 'Dumbbell Calf Raise', ['calves', 'gastrocnemius'], ['feet'], 'dumbbells', 'beginner', 'push', 'isolation', ['Neutra', 'Neutral'], [
    ['Segure os halteres ao lado do corpo.', 'Suba na ponta dos pés.', 'Desça com controle.'],
    ['Hold the dumbbells at the sides.', 'Rise onto the toes.', 'Lower with control.'],
  ], hold),
  variation('leg-press-calf-raise', 'Panturrilha no leg press', 'Leg Press Calf Raise', ['calves', 'gastrocnemius'], ['feet'], 'machine', 'beginner', 'push', 'isolation', ['Apoio', 'Handles'], [
    ['Apoie só a ponta dos pés na plataforma.', 'Empurre a plataforma estendendo os tornozelos.', 'Volte até alongar, sem dobrar os joelhos.'],
    ['Place only the balls of the feet on the platform.', 'Press the platform by pointing the toes.', 'Return to a stretch without bending the knees.'],
  ], hold),
  variation('donkey-calf-raise', 'Panturrilha donkey', 'Donkey Calf Raise', ['calves', 'gastrocnemius'], ['feet'], 'bodyweight', 'beginner', 'push', 'isolation', ['Apoio', 'Support'], [
    ['Incline o tronco e apoie as mãos.', 'Suba na ponta dos pés.', 'Desça até alongar.'],
    ['Hinge forward and support the hands.', 'Rise onto the toes.', 'Lower into a stretch.'],
  ], hold),

  variation('crunch', 'Abdominal crunch', 'Crunch', ['abdominals', 'upper-abdominals'], ['obliques'], 'bodyweight', 'novice', 'pull', 'isolation', ['Sem carga', 'None'], core, hold),
  variation('reverse-crunch', 'Abdominal infra', 'Reverse Crunch', ['lower-abdominals', 'abdominals'], ['quads'], 'bodyweight', 'beginner', 'pull', 'isolation', ['Sem carga', 'None'], core, hold),
  variation('bicycle-crunch', 'Abdominal bicicleta', 'Bicycle Crunch', ['abdominals', 'obliques'], [], 'bodyweight', 'beginner', 'pull', 'isolation', ['Sem carga', 'None'], core, hold),
  variation('sit-up', 'Abdominal completo', 'Sit-up', ['abdominals'], ['lower-abdominals'], 'bodyweight', 'beginner', 'pull', 'compound', ['Sem carga', 'None'], core, hold),
  variation('hanging-leg-raise', 'Elevação de pernas na barra', 'Hanging Leg Raise', ['lower-abdominals', 'abdominals'], ['forearms'], 'bodyweight', 'intermediate', 'pull', 'isolation', ['Pronada', 'Overhand'], core, hold),
  variation('cable-crunch', 'Abdominal no cabo', 'Cable Crunch', ['abdominals', 'upper-abdominals'], ['obliques'], 'cables', 'beginner', 'pull', 'isolation', ['Neutra', 'Neutral'], core, hold),
  variation('ab-wheel', 'Roda abdominal', 'Ab Wheel Rollout', ['abdominals'], ['lats', 'front-shoulders'], 'bodyweight', 'intermediate', 'pull', 'compound', ['Pronada', 'Overhand'], [
    ['Ajoelhe e segure a roda abaixo dos ombros.', 'Role para frente sem deixar a lombar cair.', 'Volte puxando a roda com o abdômen.'],
    ['Kneel and hold the wheel under the shoulders.', 'Roll forward without letting the lower back sag.', 'Pull the wheel back with the abs.'],
  ], hold),
  variation('dead-bug', 'Dead bug', 'Dead Bug', ['abdominals'], ['lower-abdominals'], 'bodyweight', 'novice', 'static', 'isolation', ['Sem carga', 'None'], core, hold),
  variation('russian-twist', 'Rotação russa', 'Russian Twist', ['obliques', 'abdominals'], [], 'bodyweight', 'beginner', 'pull', 'isolation', ['Sem carga', 'None'], core, hold),
  variation('mountain-climber', 'Escalador', 'Mountain Climber', ['abdominals', 'quads'], ['front-shoulders'], 'bodyweight', 'beginner', 'push', 'compound', ['Apoio', 'Support'], [
    ['Fique em prancha alta.', 'Traga um joelho em direção ao peito.', 'Alterne as pernas em ritmo controlado.'],
    ['Start in a high plank.', 'Drive one knee toward the chest.', 'Alternate legs at a controlled pace.'],
  ], hold),
  variation('pallof-press', 'Pallof press', 'Pallof Press', ['obliques', 'abdominals'], ['front-shoulders'], 'cables', 'beginner', 'static', 'isolation', ['Neutra', 'Neutral'], [
    ['Fique de lado para o cabo e segure a alça no peito.', 'Estenda os braços sem deixar o tronco girar.', 'Volte a alça ao peito.'],
    ['Stand side-on to the cable and hold the handle at the chest.', 'Press the arms out without letting the torso rotate.', 'Return the handle to the chest.'],
  ], hold),
  variation('dumbbell-side-bend', 'Flexão lateral', 'Dumbbell Side Bend', ['obliques'], ['lowerback'], 'dumbbells', 'beginner', 'pull', 'isolation', ['Neutra', 'Neutral'], [
    ['Segure um halter ao lado do corpo.', 'Incline o tronco para o lado oposto.', 'Volte contraindo o oblíquo.'],
    ['Hold one dumbbell at the side.', 'Bend the torso toward the opposite side.', 'Return by contracting the oblique.'],
  ], hold),
  variation('heel-touch', 'Toque no calcanhar', 'Heel Touch', ['obliques'], ['abdominals'], 'bodyweight', 'novice', 'pull', 'isolation', ['Sem carga', 'None'], core, hold),

  variation('back-extension', 'Extensão lombar', 'Back Extension', ['lowerback', 'glutes'], ['hamstrings'], 'machine', 'beginner', 'pull', 'isolation', ['Apoio', 'Support'], [
    ['Apoie o quadril no banco e cruze os braços.', 'Desça o tronco com a coluna neutra.', 'Suba até o corpo alinhar, sem hiperestender.'],
    ['Set the hips on the pad and cross the arms.', 'Lower the torso with a neutral spine.', 'Rise until the body is straight, without overextending.'],
  ], hold),
  variation('superman', 'Superman', 'Superman', ['lowerback', 'glutes'], ['rear-shoulders'], 'bodyweight', 'novice', 'pull', 'isolation', ['Sem carga', 'None'], [
    ['Deite de bruços com os braços à frente.', 'Eleve peito, braços e pernas ao mesmo tempo.', 'Desça com controle.'],
    ['Lie face down with the arms forward.', 'Lift the chest, arms, and legs together.', 'Lower with control.'],
  ], hold),
  variation('rack-pull', 'Rack pull', 'Rack Pull', ['lowerback', 'traps', 'glutes'], ['hamstrings', 'forearms'], 'barbell', 'intermediate', 'pull', 'compound', ['Pronada', 'Overhand'], hinge, hold),

  variation('barbell-shrug', 'Encolhimento com barra', 'Barbell Shrug', ['traps', 'upper-trapezius'], ['forearms'], 'barbell', 'beginner', 'pull', 'isolation', ['Pronada', 'Overhand'], [
    ['Segure a barra na frente das coxas.', 'Eleve os ombros em direção às orelhas.', 'Desça os ombros com controle.'],
    ['Hold the bar in front of the thighs.', 'Lift the shoulders toward the ears.', 'Lower the shoulders with control.'],
  ], hold),
  variation('dumbbell-shrug', 'Encolhimento com halteres', 'Dumbbell Shrug', ['traps', 'upper-trapezius'], ['forearms'], 'dumbbells', 'novice', 'pull', 'isolation', ['Neutra', 'Neutral'], [
    ['Segure os halteres ao lado do corpo.', 'Encolha os ombros para cima.', 'Desça sem girar os ombros.'],
    ['Hold the dumbbells at the sides.', 'Shrug the shoulders straight up.', 'Lower without rolling the shoulders.'],
  ], hold),
  variation('face-pull-band', 'Face pull com elástico', 'Band Face Pull', ['rear-shoulders', 'traps-middle'], ['posterior-deltoid'], 'band', 'novice', 'pull', 'isolation', ['Neutra', 'Neutral'], pull, hold),
  variation('prone-y-raise', 'Elevação em Y', 'Prone Y Raise', ['lower-trapezius', 'traps'], ['rear-shoulders'], 'bodyweight', 'beginner', 'pull', 'isolation', ['Sem carga', 'None'], [
    ['Deite de bruços com os braços em Y.', 'Eleve os braços sem encolher o pescoço.', 'Desça com controle.'],
    ['Lie face down with the arms in a Y.', 'Lift the arms without shrugging the neck.', 'Lower with control.'],
  ], hold),

  variation('hip-adduction', 'Cadeira adutora', 'Hip Adduction Machine', ['groin', 'inner-thigh'], [], 'machine', 'novice', 'push', 'isolation', ['Apoio', 'Handles'], [
    ['Sente com as pernas afastadas nos apoios.', 'Junte os joelhos contra a resistência.', 'Volte devagar.'],
    ['Sit with the legs apart against the pads.', 'Squeeze the knees together against the resistance.', 'Return slowly.'],
  ], hold),
  variation('side-lying-adduction', 'Adução deitado', 'Side-lying Adduction', ['inner-thigh', 'groin'], [], 'bodyweight', 'novice', 'push', 'isolation', ['Sem carga', 'None'], [
    ['Deite de lado e cruze a perna de cima à frente.', 'Eleve a perna de baixo.', 'Desça com controle.'],
    ['Lie on your side and cross the top leg forward.', 'Lift the bottom leg.', 'Lower with control.'],
  ], hold),

  variation('plate-pinch', 'Pinça com anilha', 'Plate Pinch', ['hands', 'forearms'], [], 'plate', 'beginner', 'static', 'isolation', ['Pinça', 'Pinch'], [
    ['Segure a anilha só com os dedos e o polegar.', 'Mantenha o braço estável pelo tempo planejado.', 'Solte a anilha com controle.'],
    ['Hold the plate with only the fingers and thumb.', 'Keep the arm steady for the planned time.', 'Set the plate down with control.'],
  ], hold),
  variation('wrist-roller', 'Rolo de punho', 'Wrist Roller', ['forearms', 'wrist-flexors'], ['hands'], 'bodyweight', 'beginner', 'pull', 'isolation', ['Pronada', 'Overhand'], [
    ['Segure o rolo com os braços à frente.', 'Enrole a corda girando só os punhos.', 'Desenrole com controle.'],
    ['Hold the roller with the arms in front.', 'Wind the cord by moving only the wrists.', 'Unwind with control.'],
  ], hold),

  variation('toe-raise-wall', 'Elevação de ponta na parede', 'Wall Toe Raise', ['tibialis'], ['feet'], 'bodyweight', 'novice', 'pull', 'isolation', ['Sem carga', 'None'], [
    ['Encoste as costas na parede e afaste os pés.', 'Eleve a ponta dos pés o máximo possível.', 'Desça sem tirar o calcanhar do chão.'],
    ['Lean the back on a wall and step the feet forward.', 'Lift the toes as high as possible.', 'Lower without lifting the heels.'],
  ], hold),
]
