import type { StyleId, QualityId, VoiceLanguage, VoiceGender, NarrationStyle, DurationMinutes } from './catalog'
import type { Scene } from './story-analysis'

/**
 * Drafts are kept in this browser's localStorage until accounts and the
 * Netlify Database milestone land (see PLAN.md). The shape mirrors the
 * future `projects` table so migration is a straight copy.
 */
export type ProjectSettings = {
  style: StyleId
  minutes: DurationMinutes
  quality: QualityId
  voiceLanguage: VoiceLanguage
  voiceGender: VoiceGender
  narration: NarrationStyle
  speed: number
  subtitles: boolean
  music: boolean
  sfx: boolean
  transitions: boolean
}

export type Draft = {
  id: string
  title: string
  story: string
  scenes: Scene[]
  settings: ProjectSettings
  createdAt: string
  updatedAt: string
}

export const DEFAULT_SETTINGS: ProjectSettings = {
  style: 'realistic',
  minutes: 1,
  quality: '1080p',
  voiceLanguage: 'hi',
  voiceGender: 'female',
  narration: 'storyteller',
  speed: 1,
  subtitles: true,
  music: true,
  sfx: true,
  transitions: true,
}

const KEY = 'kp-drafts-v1'

export function loadDrafts(): Draft[] {
  try {
    const raw = window.localStorage.getItem(KEY)
    const list = raw ? (JSON.parse(raw) as Draft[]) : []
    return Array.isArray(list) ? list.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)) : []
  } catch {
    return []
  }
}

export function getDraft(id: string) {
  return loadDrafts().find((d) => d.id === id) ?? null
}

export function saveDraft(draft: Omit<Draft, 'createdAt' | 'updatedAt'> & { createdAt?: string }): Draft {
  const now = new Date().toISOString()
  const list = loadDrafts().filter((d) => d.id !== draft.id)
  const saved: Draft = { ...draft, createdAt: draft.createdAt ?? now, updatedAt: now }
  window.localStorage.setItem(KEY, JSON.stringify([saved, ...list]))
  return saved
}

export function deleteDraft(id: string) {
  window.localStorage.setItem(KEY, JSON.stringify(loadDrafts().filter((d) => d.id !== id)))
}

export function newDraftId() {
  return `draft_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`
}
