import { cn } from '@/lib/utils'

/** KP Story to Video AI mark: an open book whose pages become a play button. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={cn('size-9', className)}>
      <defs>
        <linearGradient id="kp-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="oklch(0.8 0.13 215)" />
          <stop offset="0.45" stopColor="oklch(0.62 0.2 258)" />
          <stop offset="1" stopColor="oklch(0.62 0.26 300)" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="38" height="38" rx="11" fill="url(#kp-g)" />
      <path d="M8 13.5c3.6-1.6 7.4-1.4 11 .8v15c-3.6-2.2-7.4-2.4-11-.8z" fill="white" fillOpacity="0.92" />
      <path d="M21 14.3c3.6-2.2 7.4-2.4 11-.8v15c-3.6-1.6-7.4-1.4-11 .8z" fill="white" fillOpacity="0.55" />
      <path d="M24.5 18.2v7.6l6-3.8z" fill="oklch(0.25 0.08 285)" />
    </svg>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('flex items-center gap-2.5', className)}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[15px] font-extrabold tracking-tight">
          KP Story<span className="text-gradient"> to Video</span>
        </span>
        <span className="mt-0.5 text-[10px] font-semibold tracking-[0.28em] text-muted-foreground uppercase">
          AI Studio
        </span>
      </span>
    </span>
  )
}
