import * as React from 'react'
import { cn } from '@/lib/utils'

export function StudioSection({
  step,
  title,
  description,
  action,
  children,
  id,
}: {
  step: number
  title: string
  description?: string
  action?: React.ReactNode
  children: React.ReactNode
  id?: string
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24 rounded-3xl border border-border bg-card/50 p-5 sm:p-7">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <span className="bg-brand-gradient grid size-8 shrink-0 place-items-center rounded-full font-display text-sm font-bold text-white">
            {step}
          </span>
          <div>
            <h2 id={`${id}-title`} className="font-display text-xl font-bold">
              {title}
            </h2>
            {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
          </div>
        </div>
        {action}
      </div>
      {children}
    </section>
  )
}

export function Segmented<T extends string | number>({
  label,
  value,
  onChange,
  options,
  className,
}: {
  label: string
  value: T
  onChange: (v: T) => void
  options: { value: T; label: React.ReactNode; hint?: string; disabled?: boolean }[]
  className?: string
}) {
  return (
    <div role="radiogroup" aria-label={label} className={cn('flex flex-wrap gap-2', className)}>
      {options.map((o) => {
        const active = o.value === value
        return (
          <button
            key={String(o.value)}
            type="button"
            role="radio"
            aria-checked={active}
            disabled={o.disabled}
            title={o.hint}
            onClick={() => onChange(o.value)}
            className={cn(
              'rounded-xl border px-3.5 py-2 text-sm font-medium transition-colors motion-reduce:transition-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none disabled:opacity-40',
              active
                ? 'border-transparent bg-brand-gradient text-white shadow-lg shadow-[color-mix(in_oklch,var(--brand-violet)_30%,transparent)]'
                : 'border-border bg-background/60 text-muted-foreground hover:border-[var(--brand-violet)] hover:text-foreground',
            )}
          >
            {o.label}
          </button>
        )
      })}
    </div>
  )
}

export function FieldLabel({ children, hint }: { children: React.ReactNode; hint?: React.ReactNode }) {
  return (
    <div className="mb-2.5 flex items-baseline justify-between gap-3">
      <span className="text-sm font-semibold">{children}</span>
      {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
    </div>
  )
}
