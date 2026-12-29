/**
 * Product catalog for KP Story to Video AI.
 *
 * Every option the studio and pricing pages offer lives here so the backend
 * milestones (see PLAN.md) can reuse the same ids for validation, credit
 * accounting and provider prompts.
 */

export type StyleId =
  | 'realistic'
  | '3d'
  | 'cartoon'
  | 'anime'
  | 'horror'
  | 'comedy'
  | 'mythological'
  | 'educational'
  | 'documentary'
  | 'kids'

export type VideoStyle = {
  id: StyleId
  name: string
  nameHi: string
  blurb: string
  /** Visual direction appended to every scene prompt for this style. */
  promptHint: string
}

export const VIDEO_STYLES: VideoStyle[] = [
  {
    id: 'realistic',
    name: 'Realistic Cinematic',
    nameHi: 'रियलिस्टिक सिनेमैटिक',
    blurb: 'Film-grade lighting, lenses and colour grading.',
    promptHint: 'photorealistic cinematic film still, anamorphic lens, dramatic lighting',
  },
  {
    id: '3d',
    name: '3D Animation',
    nameHi: '3D एनिमेशन',
    blurb: 'Soft, expressive feature-animation renders.',
    promptHint: 'high-end 3D animated feature film render, soft global illumination',
  },
  {
    id: 'cartoon',
    name: 'Cartoon',
    nameHi: 'कार्टून',
    blurb: 'Bold outlines, bright flat colour, big personality.',
    promptHint: 'bold 2D cartoon, thick outlines, flat vibrant colours',
  },
  {
    id: 'anime',
    name: 'Anime',
    nameHi: 'एनीमे',
    blurb: 'Cel-shaded heroes and dramatic skies.',
    promptHint: 'anime key visual, cel shading, dramatic sky',
  },
  {
    id: 'horror',
    name: 'Horror',
    nameHi: 'हॉरर',
    blurb: 'Low light, fog and slow-building dread.',
    promptHint: 'horror film still, low key lighting, fog, desaturated',
  },
  {
    id: 'comedy',
    name: 'Comedy',
    nameHi: 'कॉमेडी',
    blurb: 'Warm, bright and full of expressive chaos.',
    promptHint: 'bright comedy film still, warm lighting, exaggerated expressions',
  },
  {
    id: 'mythological',
    name: 'Mythological',
    nameHi: 'पौराणिक',
    blurb: 'Divine auras, epic skies and temple gold.',
    promptHint: 'Indian mythological epic, divine glow, painterly cinematic, gold and deep blue',
  },
  {
    id: 'educational',
    name: 'Educational',
    nameHi: 'शैक्षिक',
    blurb: 'Clean explainer visuals that make ideas clear.',
    promptHint: 'clean educational explainer visual, infographic style, clear composition',
  },
  {
    id: 'documentary',
    name: 'Documentary',
    nameHi: 'डॉक्यूमेंट्री',
    blurb: 'Natural colour and honest, observational framing.',
    promptHint: 'documentary photograph, natural colour grade, telephoto lens',
  },
  {
    id: 'kids',
    name: 'Kids Stories',
    nameHi: 'बच्चों की कहानियाँ',
    blurb: 'Gentle watercolour storybook warmth.',
    promptHint: 'soft watercolour storybook illustration for children, pastel palette',
  },
]

export function styleImage(id: StyleId, width = 640) {
  return `/.netlify/images?url=/img/style-${id}.jpg&w=${width}&fm=webp&q=72`
}

export const DURATIONS = [
  { minutes: 1, label: '1 min', scenes: 6 },
  { minutes: 3, label: '3 min', scenes: 14 },
  { minutes: 5, label: '5 min', scenes: 22 },
  { minutes: 10, label: '10 min', scenes: 40 },
  { minutes: 15, label: '15 min', scenes: 56 },
  { minutes: 30, label: '30 min', scenes: 100 },
] as const

export type DurationMinutes = (typeof DURATIONS)[number]['minutes']

export const QUALITIES = [
  { id: '720p', label: '720p HD', note: 'Fast renders, great for social' },
  { id: '1080p', label: '1080p Full HD', note: 'Recommended for YouTube' },
  { id: '4k', label: '4K Ultra HD', note: 'Only where the video provider supports it' },
] as const

export type QualityId = (typeof QUALITIES)[number]['id']

export const VOICE_LANGUAGES = [
  { id: 'hi', label: 'Hindi', native: 'हिंदी' },
  { id: 'en', label: 'English', native: 'English' },
] as const

export const VOICE_GENDERS = [
  { id: 'female', label: 'Female' },
  { id: 'male', label: 'Male' },
] as const

export const NARRATION_STYLES = [
  { id: 'storyteller', label: 'Storyteller', note: 'Warm and steady, like a bedtime tale' },
  { id: 'dramatic', label: 'Dramatic', note: 'Big pauses and cinematic weight' },
  { id: 'calm', label: 'Calm', note: 'Soft, soothing, documentary-like' },
  { id: 'energetic', label: 'Energetic', note: 'Upbeat and quick for shorts' },
  { id: 'kids', label: 'Kids', note: 'Playful, expressive and bright' },
] as const

export type VoiceLanguage = (typeof VOICE_LANGUAGES)[number]['id']
export type VoiceGender = (typeof VOICE_GENDERS)[number]['id']
export type NarrationStyle = (typeof NARRATION_STYLES)[number]['id']

/** One credit = one minute of 720p video. Higher resolutions cost more. */
export function creditCost(minutes: number, quality: QualityId) {
  const multiplier = quality === '4k' ? 3 : quality === '1080p' ? 1.5 : 1
  return Math.ceil(minutes * multiplier)
}

/**
 * The AI services the render pipeline depends on. `status` reflects what is
 * connected in this release: nothing is faked — the studio shows these as
 * setup steps until each is wired up in its milestone.
 */
export const AI_SERVICES = [
  {
    id: 'analysis',
    name: 'Story analysis & scene split',
    provider: 'Built in (on-device)',
    status: 'ready' as const,
    detail: 'Word count, language detection, characters and scene splitting run in your browser right now.',
  },
  {
    id: 'scene-ai',
    name: 'AI scene direction',
    provider: 'Netlify AI Gateway (Claude / Gemini)',
    status: 'pending' as const,
    detail: 'Rewrites each scene into a shot list, camera direction and narration script.',
  },
  {
    id: 'image',
    name: 'Text-to-image',
    provider: 'Netlify AI Gateway (Gemini image)',
    status: 'pending' as const,
    detail: 'Paints a key frame for every scene in your chosen style.',
  },
  {
    id: 'video',
    name: 'Text/Image-to-video',
    provider: 'Video model provider (e.g. fal, Higgsfield)',
    status: 'needs-key' as const,
    detail: 'Animates key frames into motion clips. Requires a video provider API key on the server.',
  },
  {
    id: 'voice',
    name: 'AI voice-over (Hindi & English)',
    provider: 'Voice provider (e.g. ElevenLabs)',
    status: 'needs-key' as const,
    detail: 'Male and female narrators, narration styles and speed control.',
  },
  {
    id: 'render',
    name: 'Subtitles, music, SFX & FFmpeg render',
    provider: 'Netlify background functions + FFmpeg',
    status: 'pending' as const,
    detail: 'Syncs narration to clips, burns subtitles, mixes music and exports MP4 to cloud storage.',
  },
]

export type ServiceStatus = (typeof AI_SERVICES)[number]['status']

export type PlanId = 'free' | 'basic' | 'premium'

export const PLANS: {
  id: PlanId
  name: string
  monthly: number
  yearly: number
  credits: number
  tagline: string
  features: string[]
  highlight?: boolean
}[] = [
  {
    id: 'free',
    name: 'Free',
    monthly: 0,
    yearly: 0,
    credits: 3,
    tagline: 'Try the studio with your first short stories.',
    features: [
      '3 video credits every month',
      'Up to 1-minute videos',
      '720p HD export',
      'Hindi & English narration',
      'Auto subtitles',
      'Small KP watermark',
    ],
  },
  {
    id: 'basic',
    name: 'Basic',
    monthly: 499,
    yearly: 4990,
    credits: 30,
    tagline: 'For creators publishing every week.',
    highlight: true,
    features: [
      '30 video credits every month',
      'Up to 10-minute videos',
      '1080p Full HD export',
      'All 10 video styles',
      'Music library & sound effects',
      'No watermark',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    monthly: 1499,
    yearly: 14990,
    credits: 120,
    tagline: 'For studios, educators and long-form channels.',
    features: [
      '120 video credits every month',
      'Up to 30-minute videos',
      '4K export where supported',
      'Priority render queue',
      'Advanced scene editor',
      'Commercial usage rights',
    ],
  },
]

export const CREDIT_PACKS = [
  { credits: 10, price: 199 },
  { credits: 50, price: 899, badge: 'Popular' },
  { credits: 150, price: 2399, badge: 'Best value' },
]

export function formatINR(amount: number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}
