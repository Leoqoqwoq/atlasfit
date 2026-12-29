import { createWriteStream, existsSync, mkdirSync, statSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { pipeline } from 'node:stream/promises'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = join(root, 'public', 'videos')
mkdirSync(outDir, { recursive: true })

const threeD = {
  'dumbbell-bench-press': 'dumbbell-bench-press',
  'incline-barbell-bench-press': 'incline-barbell-bench-press',
  'decline-barbell-bench-press': 'decline-barbell-bench-press',
  'decline-dumbbell-press': 'decline-dumbbell-bench-press',
  'dumbbell-fly': 'dumbbell-fly',
  'incline-dumbbell-fly': 'incline-dumbbell-fly',
  'cable-crossover': 'cable-crossover',
  'pec-deck': 'pec-deck-fly',
  'machine-chest-press': 'machine-chest-press',
  'smith-bench-press': 'smith-machine-bench-press',
  'wide-push-up': 'wide-push-up',
  'incline-push-up': 'incline-push-up',
  'chest-dip': 'chest-dip',
  'lat-pulldown': 'wide-grip-lat-pulldown',
  'close-grip-pulldown': 'close-grip-lat-pulldown',
  'underhand-pulldown': 'underhand-lat-pulldown',
  'seated-cable-row': 'seated-cable-row',
  't-bar-row': 't-bar-row',
  'inverted-row': 'inverted-row',
  'straight-arm-pulldown': 'straight-arm-pulldown',
  'dumbbell-pullover': 'dumbbell-pullover',
  'machine-row': 'lever-seated-row',
  'reverse-grip-row': 'reverse-grip-barbell-row',
  'seated-dumbbell-press': 'seated-dumbbell-shoulder-press',
  'standing-dumbbell-press': 'standing-dumbbell-shoulder-press',
  'arnold-press': 'arnold-dumbbell-press',
  'smith-shoulder-press': 'smith-machine-shoulder-press',
  'machine-shoulder-press': 'lever-shoulder-press',
  'dumbbell-front-raise': 'dumbbell-front-raise',
  'cable-lateral-raise': 'cable-lateral-raise',
  'seated-lateral-raise': 'seated-dumbbell-lateral-raise',
  'upright-row': 'barbell-upright-row',
  'push-press': 'push-press',
  'dumbbell-curl': 'dumbbell-biceps-curl',
  'hammer-curl': 'hammer-curl',
  'preacher-curl': 'preacher-curl',
  'concentration-curl': 'concentration-curl',
  'cable-curl': 'cable-curl',
  'ez-bar-curl': 'ez-bar-curl',
  'reverse-curl': 'reverse-barbell-curl',
  'zottman-curl': 'zottman-curl',
  'seated-dumbbell-curl': 'seated-dumbbell-curl',
  'skull-crusher': 'skull-crusher',
  'overhead-triceps-extension': 'standing-dumbbell-triceps-extension',
  'triceps-kickback': 'dumbbell-triceps-kickback',
  'rope-pushdown': 'rope-triceps-pushdown',
  'bench-dip': 'bench-dip',
  'parallel-bar-dip': 'triceps-dip',
  'machine-triceps-extension': 'machine-triceps-extension',
  'close-grip-push-up': 'close-grip-push-up',
  'front-squat': 'barbell-front-squat',
  'hack-squat': 'hack-squat',
  'leg-extension': 'leg-extension',
  'dumbbell-squat': 'dumbbell-squat',
  'box-squat': 'barbell-box-squat',
  'jump-squat': 'jump-squat',
  'reverse-lunge': 'dumbbell-reverse-lunge',
  'dumbbell-step-up': 'dumbbell-step-up',
  'overhead-squat': 'overhead-squat',
  'barbell-deadlift': 'barbell-deadlift',
  'stiff-leg-deadlift': 'barbell-stiff-leg-deadlift',
  'dumbbell-rdl': 'dumbbell-stiff-leg-deadlift',
  'seated-leg-curl': 'seated-leg-curl',
  'good-morning': 'good-morning',
  'single-leg-rdl': 'single-leg-dumbbell-deadlift',
  'glute-bridge': 'glute-bridge',
  'hip-abduction': 'hip-abduction-machine',
  'sumo-deadlift': 'sumo-deadlift',
  'cable-pull-through': 'cable-pull-through',
  'barbell-glute-bridge': 'barbell-glute-bridge',
  'seated-calf-raise': 'seated-calf-raise',
  'dumbbell-calf-raise': 'standing-dumbbell-calf-raise',
  'leg-press-calf-raise': 'leg-press-calf-raise',
  crunch: 'crunch',
  'reverse-crunch': 'reverse-crunch',
  'bicycle-crunch': 'bicycle-crunch',
  'sit-up': 'sit-up',
  'hanging-leg-raise': 'hanging-leg-raise',
  'cable-crunch': 'kneeling-cable-crunch',
  'ab-wheel': 'ab-wheel-rollout',
  'dead-bug': 'dead-bug',
  'russian-twist': 'russian-twist',
  'mountain-climber': 'mountain-climber',
  'pallof-press': 'pallof-press',
  'dumbbell-side-bend': 'dumbbell-side-bend',
  'heel-touch': 'alternating-heel-touch',
  'back-extension': 'back-extension',
  superman: 'superman',
  'rack-pull': 'rack-pull',
  'barbell-shrug': 'barbell-shrug',
  'dumbbell-shrug': 'dumbbell-shrug',
  'hip-adduction': 'hip-adduction-machine',
}

const workout = {
  'reverse-fly': 'bent-over-dumbbell-reverse-fly',
  'nordic-curl': 'nordic-hamstring-curl',
  'cable-kickback': 'cable-glute-kickback',
  'donkey-calf-raise': 'donkey-calf-raise',
  'wrist-curl': 'dumbbell-wrist-curl',
  'reverse-wrist-curl': 'reverse-barbell-wrist-curl',
}

async function download(url, dest) {
  if (existsSync(dest) && statSync(dest).size > 1000) return 'skip'
  const response = await fetch(url)
  if (!response.ok || !response.body) throw new Error(`${response.status} ${url}`)
  await pipeline(response.body, createWriteStream(dest))
  return 'ok'
}

const jobs = []
for (const [slug, id] of Object.entries(threeD)) {
  jobs.push({
    slug,
    files: [
      [`https://raw.githubusercontent.com/webmatehq/free-exercise-3d/main/out/${id}-540.mp4`, join(outDir, `${slug}.mp4`)],
      [`https://raw.githubusercontent.com/webmatehq/free-exercise-3d/main/out/${id}.webp`, join(outDir, `${slug}.webp`)],
    ],
  })
}
for (const [slug, id] of Object.entries(workout)) {
  jobs.push({
    slug,
    files: [
      [`https://cdn.jsdelivr.net/gh/namnq/workout-free-videos@v2.2.0/media/video/${id}.mp4`, join(outDir, `${slug}.mp4`)],
    ],
  })
}

let index = 0
const failed = []
async function worker() {
  while (index < jobs.length) {
    const job = jobs[index++]
    try {
      for (const [url, dest] of job.files) await download(url, dest)
      console.log('ok', job.slug)
    } catch (error) {
      failed.push(`${job.slug}: ${error.message}`)
      console.error('fail', job.slug, error.message)
    }
  }
}

await Promise.all(Array.from({ length: 6 }, () => worker()))
if (failed.length) {
  console.error('FAILED', failed.length)
  for (const line of failed) console.error(line)
  process.exit(1)
}
console.log('done', jobs.length)
