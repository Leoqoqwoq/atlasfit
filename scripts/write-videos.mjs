import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'

const exercises = readFileSync('src/data/exercises.ts', 'utf8')
const variations = readFileSync('src/data/variations.ts', 'utf8')
const slugs = [
  ...exercises.matchAll(/slug: '([^']+)'/g),
  ...variations.matchAll(/variation\('([^']+)'/g),
].map((match) => match[1])

const workout = new Set([
  'reverse-fly',
  'nordic-curl',
  'cable-kickback',
  'donkey-calf-raise',
  'wrist-curl',
  'reverse-wrist-curl',
])

const extra = {
  'hanging-knee-raise': {
    source: 'pixabay',
    credit: {
      pt: 'Vídeo: jullianworkout · Pixabay',
      en: 'Video: jullianworkout · Pixabay',
      href: 'https://pixabay.com/videos/man-gym-pull-up-bar-394778/',
    },
  },
  'jumping-jack': {
    source: 'pixabay',
    credit: {
      pt: 'Vídeo: DEZYNE_3D · Pixabay',
      en: 'Video: DEZYNE_3D · Pixabay',
      href: 'https://pixabay.com/videos/jumping-jack-exercise-fitness-292741/',
    },
  },
  'kettlebell-swing': {
    source: 'ymove',
    credit: {
      pt: 'Exercise video by Your Move',
      en: 'Exercise video by Your Move',
      href: 'https://ymove.app/exercise-api',
    },
  },
  'cat-cow': {
    source: 'pexels',
    credit: {
      pt: 'Vídeo: Anastasia Shuraeva · Pexels',
      en: 'Video: Anastasia Shuraeva · Pexels',
      href: 'https://www.pexels.com/video/a-woman-doing-yoga-cat-cow-pose-7662722/',
    },
  },
  'medicine-ball-slam': {
    source: 'dvids',
    credit: {
      pt: 'Vídeo: DVIDS · domínio público nos EUA',
      en: 'Video: DVIDS · U.S. public domain',
      href: 'https://www.dvidshub.net/video/638228/med-ball-slam',
    },
  },
  'trx-row': {
    source: 'dvids',
    credit: {
      pt: 'Vídeo: DVIDS · domínio público nos EUA',
      en: 'Video: DVIDS · U.S. public domain',
      href: 'https://www.dvidshub.net/video/694415/trx-mid-row',
    },
  },
  'foam-roll-quads': {
    source: 'dvids',
    credit: {
      pt: 'Vídeo: DVIDS · domínio público nos EUA',
      en: 'Video: DVIDS · U.S. public domain',
      href: 'https://www.dvidshub.net/video/638442/roll-quad',
    },
  },
  'feet-elevated-calf': {
    source: 'dvids',
    credit: {
      pt: 'Vídeo: DVIDS · domínio público nos EUA',
      en: 'Video: DVIDS · U.S. public domain',
      href: 'https://www.dvidshub.net/video/638173/forward-lunge-ankle',
    },
  },
  'side-lying-adduction': {
    source: 'dvids',
    credit: {
      pt: 'Vídeo: DVIDS · domínio público nos EUA',
      en: 'Video: DVIDS · U.S. public domain',
      href: 'https://www.dvidshub.net/video/551395/hip-adduction',
    },
  },
  'worlds-greatest-stretch': {
    source: 'dvids',
    credit: {
      pt: 'Vídeo: DVIDS · domínio público nos EUA',
      en: 'Video: DVIDS · U.S. public domain',
      href: 'https://www.dvidshub.net/video/754741/warrior-stretch',
    },
  },
  'face-pull-band': {
    source: 'wger',
    credit: {
      pt: 'Vídeo: Goulart · CC BY-SA 4.0 · wger',
      en: 'Video: Goulart · CC BY-SA 4.0 · wger',
      href: 'https://wger.de/media/exercise-video/222/8cce1853-e034-4953-8c41-0ba52b4442e7.mp4',
    },
  },
  'tibialis-raise': {
    source: 'vinys',
    embed: 'https://vinys.app/embed/tibialis-raise-wall',
    credit: {
      pt: 'Exercise video: Tibialis Raise: Wall by Vinys',
      en: 'Exercise video: Tibialis Raise: Wall by Vinys',
      href: 'https://vinys.app/exercise/tibialis-raise-wall',
    },
  },
  'toe-raise-wall': {
    source: 'vinys',
    embed: 'https://vinys.app/embed/tibialis-raise-wall',
    credit: {
      pt: 'Exercise video: Tibialis Raise: Wall by Vinys',
      en: 'Exercise video: Tibialis Raise: Wall by Vinys',
      href: 'https://vinys.app/exercise/tibialis-raise-wall',
    },
  },
  'prone-y-raise': {
    source: 'vinys',
    embed: 'https://vinys.app/embed/prone-y-raise',
    credit: {
      pt: 'Exercise video: Prone Y Raise by Vinys',
      en: 'Exercise video: Prone Y Raise by Vinys',
      href: 'https://vinys.app/exercise/prone-y-raise',
    },
  },
  'diamond-push-up': {
    source: 'crossfitos',
    credit: {
      pt: 'Animação 3D: CrossFitOS · CC BY-SA 4.0. Anatomia: Z-Anatomy (CC BY-SA 4.0), BodyParts3D (CC BY 4.0); corpo: MakeHuman (CC0)',
      en: '3D exercise animation by CrossFitOS, CC BY-SA 4.0. 3D anatomy: Z-Anatomy (CC BY-SA 4.0), based on BodyParts3D (CC BY 4.0); body: MakeHuman (CC0)',
      href: 'https://crossfitos.com/exercises/diamond-push-ups',
    },
  },
  'split-squat': {
    source: 'crossfitos',
    credit: {
      pt: 'Animação 3D: CrossFitOS · CC BY-SA 4.0. Anatomia: Z-Anatomy (CC BY-SA 4.0), BodyParts3D (CC BY 4.0); corpo: MakeHuman (CC0)',
      en: '3D exercise animation by CrossFitOS, CC BY-SA 4.0. 3D anatomy: Z-Anatomy (CC BY-SA 4.0), based on BodyParts3D (CC BY 4.0); body: MakeHuman (CC0)',
      href: 'https://crossfitos.com/exercises/split-squat',
    },
  },
  'plate-pinch': {
    source: 'crossfitos',
    credit: {
      pt: 'Animação 3D: CrossFitOS · CC BY-SA 4.0. Anatomia: Z-Anatomy (CC BY-SA 4.0), BodyParts3D (CC BY 4.0); corpo: MakeHuman (CC0)',
      en: '3D exercise animation by CrossFitOS, CC BY-SA 4.0. 3D anatomy: Z-Anatomy (CC BY-SA 4.0), based on BodyParts3D (CC BY 4.0); body: MakeHuman (CC0)',
      href: 'https://crossfitos.com/exercises/plate-pinch',
    },
  },
  'wrist-roller': {
    source: 'crossfitos',
    credit: {
      pt: 'Animação 3D: CrossFitOS · CC BY-SA 4.0. Anatomia: Z-Anatomy (CC BY-SA 4.0), BodyParts3D (CC BY 4.0); corpo: MakeHuman (CC0)',
      en: '3D exercise animation by CrossFitOS, CC BY-SA 4.0. 3D anatomy: Z-Anatomy (CC BY-SA 4.0), based on BodyParts3D (CC BY 4.0); body: MakeHuman (CC0)',
      href: 'https://crossfitos.com/exercises/wrist-roller',
    },
  },
}

const filmed = slugs.filter((slug) => existsSync(`public/videos/${slug}.mp4`) || extra[slug]?.embed)
const missing = slugs.filter((slug) => !filmed.includes(slug))
const lines = filmed.map((slug) => {
  const poster = existsSync(`public/videos/${slug}.webp`)
  const mapped = extra[slug]
  const source = mapped?.source ?? (workout.has(slug) ? 'workout' : 'three-d')
  const credit = mapped?.credit ?? (source === 'workout'
    ? {
        pt: 'Vídeo: workout-free-videos · CC0',
        en: 'Video: workout-free-videos · CC0',
        href: 'https://github.com/namnq/workout-free-videos',
      }
    : {
        pt: 'Animação 3D: free-exercise-3d · CC0',
        en: '3D animation: free-exercise-3d · CC0',
        href: 'https://github.com/webmatehq/free-exercise-3d',
      })
  const embed = mapped?.embed ? `, embed: ${JSON.stringify(mapped.embed)}` : ''
  return `  '${slug}': { source: '${source}', poster: ${poster}${embed}, credit: { pt: ${JSON.stringify(credit.pt)}, en: ${JSON.stringify(credit.en)}, href: ${JSON.stringify(credit.href)} } },`
})

writeFileSync('src/data/videos.ts', `export type VideoSource = 'three-d' | 'workout' | 'pixabay' | 'pexels' | 'ymove' | 'dvids' | 'wger' | 'vinys' | 'crossfitos'

const clips: Record<string, { source: VideoSource; poster: boolean; embed?: string; credit: { pt: string; en: string; href: string } }> = {
${lines.join('\n')}
}

export function exerciseVideo(slug: string) {
  const clip = clips[slug]
  if (!clip) return null
  return {
    src: clip.embed ? undefined : \`/videos/\${slug}.mp4\`,
    embed: clip.embed,
    poster: clip.poster ? \`/videos/\${slug}.webp\` : undefined,
    source: clip.source,
    credit: clip.credit,
  }
}
`)

console.log('catalog', slugs.length)
console.log('filmed', filmed.length)
console.log('missing', missing.length)
console.log(missing.join('\n'))
console.log('videos on disk', readdirSync('public/videos').filter((name) => name.endsWith('.mp4')).length)
