/**
 * On-device story analysis. Runs entirely in the browser so writers get an
 * instant scene breakdown before any paid AI call is made. Later milestones
 * send these scenes to the AI scene director for richer shot lists.
 */

export type Mood = 'tense' | 'joyful' | 'sad' | 'calm' | 'mystic' | 'action'

export type Scene = {
  id: string
  title: string
  text: string
  /** Seconds of the final video this scene occupies. */
  durationSec: number
  mood: Mood
  setting: string | null
  /** Narration / subtitle text — starts as the scene text, editable by the writer. */
  narration: string
}

export type StoryAnalysis = {
  language: 'hi' | 'en' | 'mixed'
  words: number
  sentences: number
  paragraphs: number
  /** How long the story takes to narrate at a natural pace. */
  narrationMinutes: number
  characters: string[]
  dominantMood: Mood
}

const MOOD_WORDS: Record<Mood, string[]> = {
  tense: ['fear', 'dark', 'scream', 'shadow', 'ghost', 'blood', 'danger', 'afraid', 'storm', 'डर', 'अंधेरा', 'भूत', 'चीख', 'खतरा', 'तूफ़ान', 'तूफान'],
  joyful: ['laugh', 'happy', 'smile', 'joy', 'celebrate', 'festival', 'dance', 'wedding', 'खुश', 'हँस', 'हंस', 'मुस्कान', 'त्योहार', 'नाच', 'शादी'],
  sad: ['cry', 'tears', 'alone', 'lost', 'died', 'grief', 'sorrow', 'goodbye', 'रो', 'आँसू', 'आंसू', 'अकेला', 'दुख', 'मृत्यु'],
  calm: ['quiet', 'gentle', 'river', 'breeze', 'morning', 'peace', 'soft', 'sleep', 'शांत', 'नदी', 'सुबह', 'हवा', 'नींद'],
  mystic: ['magic', 'god', 'goddess', 'divine', 'temple', 'spirit', 'dragon', 'curse', 'blessing', 'जादू', 'भगवान', 'देवी', 'मंदिर', 'आशीर्वाद', 'श्राप'],
  action: ['run', 'fight', 'battle', 'chase', 'sword', 'attack', 'escape', 'jump', 'war', 'भाग', 'लड़', 'युद्ध', 'तलवार', 'हमला'],
}

const SETTINGS = [
  ['forest', 'jungle', 'जंगल', 'वन'],
  ['village', 'गाँव', 'गांव'],
  ['city', 'street', 'शहर', 'सड़क'],
  ['river', 'lake', 'sea', 'ocean', 'नदी', 'समुद्र', 'झील'],
  ['palace', 'castle', 'fort', 'महल', 'किला'],
  ['temple', 'मंदिर'],
  ['school', 'classroom', 'स्कूल', 'विद्यालय'],
  ['house', 'home', 'room', 'kitchen', 'घर', 'कमरा', 'रसोई'],
  ['mountain', 'hill', 'पहाड़', 'पर्वत'],
  ['space', 'planet', 'moon', 'stars', 'अंतरिक्ष', 'चाँद', 'तारे'],
  ['desert', 'रेगिस्तान'],
  ['night', 'रात'],
]

const STOP_NAMES = new Set([
  'The', 'A', 'An', 'And', 'But', 'Or', 'So', 'Then', 'When', 'While', 'After', 'Before', 'He', 'She', 'They', 'It',
  'His', 'Her', 'Their', 'We', 'I', 'You', 'One', 'Once', 'There', 'This', 'That', 'In', 'On', 'At', 'As', 'If',
  'Every', 'Suddenly', 'Finally', 'Next', 'Later', 'Soon', 'Now', 'With', 'For', 'From', 'What', 'Why', 'How',
  'Yes', 'No', 'Oh', 'My', 'Our', 'All', 'Not', 'Its', 'Of', 'To', 'By', 'Long', 'Far', 'Many', 'Some',
])

const DEVANAGARI = /[ऀ-ॿ]/g
const LATIN = /[A-Za-z]/g

export function normalizeStory(raw: string) {
  return raw.replace(/\r\n?/g, '\n').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim()
}

function splitSentences(paragraph: string) {
  return paragraph
    .split(/(?<=[.!?।॥])\s+/u)
    .map((s) => s.trim())
    .filter(Boolean)
}

function countWords(text: string) {
  return text.split(/\s+/).filter(Boolean).length
}

function detectMood(text: string): Mood {
  const lower = text.toLowerCase()
  let best: Mood = 'calm'
  let bestScore = 0
  for (const [mood, words] of Object.entries(MOOD_WORDS) as [Mood, string[]][]) {
    const score = words.reduce((n, w) => n + (lower.includes(w) ? 1 : 0), 0)
    if (score > bestScore) {
      best = mood
      bestScore = score
    }
  }
  return best
}

function detectSetting(text: string) {
  const lower = text.toLowerCase()
  for (const group of SETTINGS) {
    if (group.some((w) => lower.includes(w))) return group[0]
  }
  return null
}

function detectCharacters(text: string) {
  const counts = new Map<string, number>()
  for (const sentence of splitSentences(text.replace(/\n+/g, ' '))) {
    const words = sentence.split(/\s+/)
    words.forEach((word, i) => {
      const clean = word.replace(/[^A-Za-z'-]/g, '')
      if (i === 0 || clean.length < 3 || !/^[A-Z][a-z]/.test(clean) || STOP_NAMES.has(clean)) return
      counts.set(clean, (counts.get(clean) ?? 0) + 1)
    })
  }
  return [...counts.entries()]
    .filter(([, n]) => n >= 2)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name]) => name)
}

function titleFor(text: string) {
  const words = text.replace(/["“”'‘’]/g, '').split(/\s+/).slice(0, 6).join(' ')
  return words.replace(/[,.;:!?।]+$/u, '') + (countWords(text) > 6 ? '…' : '')
}

export function analyzeStory(raw: string): StoryAnalysis {
  const text = normalizeStory(raw)
  const deva = (text.match(DEVANAGARI) ?? []).length
  const latin = (text.match(LATIN) ?? []).length
  const total = deva + latin || 1
  const language = deva / total > 0.6 ? 'hi' : latin / total > 0.85 ? 'en' : 'mixed'
  const words = countWords(text)
  const paragraphs = text ? text.split(/\n\s*\n/).filter((p) => p.trim()).length : 0
  const sentences = text ? splitSentences(text.replace(/\n+/g, ' ')).length : 0
  // Natural narration pace: ~150 wpm English, ~125 wpm Hindi.
  const wpm = language === 'hi' ? 125 : language === 'mixed' ? 135 : 150
  return {
    language,
    words,
    sentences,
    paragraphs,
    narrationMinutes: words / wpm,
    characters: language === 'hi' ? [] : detectCharacters(text),
    dominantMood: detectMood(text),
  }
}

/**
 * Divide a story into roughly `target` scenes. Paragraph breaks are respected
 * first; long paragraphs are split at sentence boundaries and tiny neighbours
 * are merged until the count fits the chosen video length.
 */
export function splitIntoScenes(raw: string, target: number, totalSeconds: number): Scene[] {
  const text = normalizeStory(raw)
  if (!text) return []

  let units: string[][] = text
    .split(/\n\s*\n/)
    .map((p) => splitSentences(p.replace(/\n/g, ' ')))
    .filter((s) => s.length)

  // Split the longest multi-sentence unit until we reach the target.
  while (units.length < target) {
    let idx = -1
    let longest = 0
    units.forEach((u, i) => {
      const w = countWords(u.join(' '))
      if (u.length > 1 && w > longest) {
        longest = w
        idx = i
      }
    })
    if (idx === -1) break
    const u = units[idx]
    const mid = Math.ceil(u.length / 2)
    units = [...units.slice(0, idx), u.slice(0, mid), u.slice(mid), ...units.slice(idx + 1)]
  }

  // Merge the smallest adjacent pair until we are at or below the target.
  while (units.length > target && units.length > 1) {
    let idx = 0
    let smallest = Infinity
    for (let i = 0; i < units.length - 1; i++) {
      const w = countWords(units[i].join(' ')) + countWords(units[i + 1].join(' '))
      if (w < smallest) {
        smallest = w
        idx = i
      }
    }
    units = [...units.slice(0, idx), [...units[idx], ...units[idx + 1]], ...units.slice(idx + 2)]
  }

  const texts = units.map((u) => u.join(' '))
  const totalWords = texts.reduce((n, t) => n + countWords(t), 0) || 1

  return texts.map((t, i) => ({
    id: `scene-${i + 1}-${Math.random().toString(36).slice(2, 7)}`,
    title: titleFor(t),
    text: t,
    narration: t,
    durationSec: Math.max(3, Math.round((countWords(t) / totalWords) * totalSeconds)),
    mood: detectMood(t),
    setting: detectSetting(t),
  }))
}

export function rebalanceDurations(scenes: Scene[], totalSeconds: number): Scene[] {
  const totalWords = scenes.reduce((n, s) => n + countWords(s.narration), 0) || 1
  return scenes.map((s) => ({
    ...s,
    durationSec: Math.max(3, Math.round((countWords(s.narration) / totalWords) * totalSeconds)),
  }))
}

export function formatSeconds(sec: number) {
  const m = Math.floor(sec / 60)
  const s = Math.round(sec % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}

export const MOOD_LABEL: Record<Mood, string> = {
  tense: 'Tense',
  joyful: 'Joyful',
  sad: 'Emotional',
  calm: 'Calm',
  mystic: 'Mystical',
  action: 'Action',
}
