import * as React from 'react'
import { BookOpenText, FileUp, Languages, Loader2, Timer, Users, Wand2, X } from 'lucide-react'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { useI18n } from '@/lib/i18n'
import { readStoryFile } from '@/lib/story-files'
import { SAMPLE_STORIES } from '@/lib/sample-stories'
import { MOOD_LABEL, type StoryAnalysis } from '@/lib/story-analysis'
import { cn } from '@/lib/utils'
import { StudioSection } from './primitives'

const MAX_CHARS = 60000

export function StoryEditor({
  story,
  onStoryChange,
  onTitleSuggestion,
  analysis,
  targetMinutes,
}: {
  story: string
  onStoryChange: (s: string) => void
  onTitleSuggestion: (t: string) => void
  analysis: StoryAnalysis
  targetMinutes: number
}) {
  const { t } = useI18n()
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [loadingFile, setLoadingFile] = React.useState(false)
  const [dragging, setDragging] = React.useState(false)
  const [fileError, setFileError] = React.useState<string | null>(null)

  async function handleFile(file: File | undefined) {
    if (!file) return
    setFileError(null)
    setLoadingFile(true)
    try {
      const text = await readStoryFile(file)
      onStoryChange(text.slice(0, MAX_CHARS))
      onTitleSuggestion(file.name.replace(/\.(txt|docx)$/i, ''))
      toast.success(`Loaded “${file.name}”`, { description: `${text.split(/\s+/).filter(Boolean).length} words imported.` })
    } catch (e) {
      setFileError(e instanceof Error ? e.message : 'That file could not be read.')
    } finally {
      setLoadingFile(false)
      if (inputRef.current) inputRef.current.value = ''
    }
  }

  const overLength = analysis.narrationMinutes > targetMinutes * 1.25
  const underLength = analysis.words > 0 && analysis.narrationMinutes < targetMinutes * 0.35

  return (
    <StudioSection
      id="story"
      step={1}
      title={t('studio.step.story')}
      description="Type, paste or upload. Leave a blank line between paragraphs to guide scene breaks."
      action={
        <div className="flex flex-wrap gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="rounded-full">
                <BookOpenText /> {t('studio.sample')}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {SAMPLE_STORIES.map((s) => (
                <DropdownMenuItem
                  key={s.id}
                  onSelect={() => {
                    onStoryChange(s.text)
                    onTitleSuggestion(s.title)
                  }}
                >
                  {s.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <Button size="sm" variant="outline" className="rounded-full" onClick={() => inputRef.current?.click()} disabled={loadingFile}>
            {loadingFile ? <Loader2 className="animate-spin" /> : <FileUp />} {t('studio.upload')}
          </Button>
          <input
            ref={inputRef}
            type="file"
            accept=".txt,.docx,text/plain,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            className="sr-only"
            aria-label="Upload a TXT or DOCX story file"
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
        </div>
      }
    >
      <div
        onDragOver={(e) => {
          e.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragging(false)
          handleFile(e.dataTransfer.files?.[0])
        }}
        className={cn(
          'relative rounded-2xl border bg-background/70 transition-colors motion-reduce:transition-none',
          dragging ? 'border-[var(--brand-violet)] ring-4 ring-[color-mix(in_oklch,var(--brand-violet)_25%,transparent)]' : 'border-border',
        )}
      >
        <label htmlFor="story-input" className="sr-only">
          Your story
        </label>
        <textarea
          id="story-input"
          value={story}
          maxLength={MAX_CHARS}
          onChange={(e) => onStoryChange(e.target.value)}
          placeholder={t('studio.placeholder')}
          className="min-h-[320px] w-full resize-y rounded-2xl bg-transparent p-5 text-base leading-relaxed outline-none placeholder:text-muted-foreground/60 sm:min-h-[380px] sm:text-[17px]"
        />
        {dragging && (
          <div className="pointer-events-none absolute inset-0 grid place-items-center rounded-2xl bg-background/80 font-semibold">
            Drop your .txt or .docx file
          </div>
        )}
        <div className="flex items-center justify-between gap-3 border-t border-border px-4 py-2.5 text-xs text-muted-foreground">
          <span>
            {analysis.words.toLocaleString('en-IN')} words · {story.length.toLocaleString('en-IN')}/{MAX_CHARS.toLocaleString('en-IN')} characters
          </span>
          {story && (
            <button type="button" onClick={() => onStoryChange('')} className="inline-flex items-center gap-1 hover:text-foreground">
              <X className="size-3.5" /> Clear
            </button>
          )}
        </div>
      </div>

      {fileError && (
        <p role="alert" className="mt-3 rounded-xl border border-destructive/50 bg-destructive/10 px-4 py-3 text-sm">
          {fileError}
        </p>
      )}

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4" aria-live="polite">
        <Stat icon={Languages} label="Language" value={analysis.words ? { hi: 'Hindi', en: 'English', mixed: 'Hindi + English' }[analysis.language] : '—'} />
        <Stat icon={Timer} label="Narration time" value={analysis.words ? `~${analysis.narrationMinutes.toFixed(1)} min` : '—'} />
        <Stat icon={Wand2} label="Overall mood" value={analysis.words ? MOOD_LABEL[analysis.dominantMood] : '—'} />
        <Stat icon={Users} label="Characters" value={analysis.characters.length ? analysis.characters.slice(0, 3).join(', ') : '—'} />
      </div>

      {overLength && (
        <p className="mt-3 rounded-xl border border-[color-mix(in_oklch,var(--chart-4)_50%,transparent)] bg-[color-mix(in_oklch,var(--chart-4)_10%,transparent)] px-4 py-3 text-sm">
          Your story needs about {analysis.narrationMinutes.toFixed(1)} minutes to narrate, but the video is set to {targetMinutes} min.
          Pick a longer duration in step 3, or the narration will be condensed to fit.
        </p>
      )}
      {underLength && !overLength && (
        <p className="mt-3 rounded-xl border border-border bg-accent/40 px-4 py-3 text-sm text-muted-foreground">
          This story is short for a {targetMinutes}-minute video. Scenes will hold longer on screen — or choose a shorter duration.
        </p>
      )}
    </StudioSection>
  )
}

function Stat({ icon: Icon, label, value }: { icon: typeof Timer; label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-background/50 p-3">
      <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <Icon className="size-3.5" aria-hidden="true" /> {label}
      </p>
      <p className="mt-1 truncate font-semibold" title={value}>
        {value}
      </p>
    </div>
  )
}
