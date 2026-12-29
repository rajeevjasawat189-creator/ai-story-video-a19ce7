import { createFileRoute, Link } from '@tanstack/react-router'
import {
  ArrowRight,
  AudioLines,
  Captions,
  Clapperboard,
  Download,
  FileText,
  Film,
  ImageIcon,
  Music2,
  Scissors,
  Sparkles,
  Wand2,
  Waves,
  Zap,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { useI18n } from '@/lib/i18n'
import { PLANS, VIDEO_STYLES, formatINR, styleImage } from '@/lib/catalog'

export const Route = createFileRoute('/')({
  component: Home,
})

const HERO_IMG = '/.netlify/images?url=/img/hero.jpg&w=1400&fm=webp&q=78'

function Home() {
  return (
    <>
      <Hero />
      <StyleReel />
      <HowItWorks />
      <StylesGallery />
      <Features />
      <VoiceSection />
      <PricingTeaser />
      <Faq />
      <FinalCta />
    </>
  )
}

function Hero() {
  const { t, lang } = useI18n()
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-content items-center gap-12 px-4 pt-14 pb-20 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:pt-20">
        <div className="relative z-10">
          <p className="rise-in inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1.5 text-xs font-semibold text-muted-foreground">
            <span className="size-1.5 rounded-full bg-[var(--brand-cyan)] shadow-[0_0_12px_var(--brand-cyan)]" />
            {t('hero.eyebrow')}
          </p>
          <h1
            className={
              'rise-in mt-6 font-display font-extrabold tracking-tight [animation-delay:80ms] ' +
              (lang === 'hi' ? 'text-5xl leading-[1.15] sm:text-6xl' : 'text-5xl leading-[0.98] sm:text-7xl')
            }
          >
            {t('hero.title.a')} <span className="text-gradient block">{t('hero.title.b')}</span>
          </h1>
          <p className="rise-in mt-4 font-display text-xl font-semibold text-foreground/90 [animation-delay:140ms]">
            “{t('brand.tagline')}”
          </p>
          <p className="rise-in mt-5 max-w-xl text-base leading-relaxed text-muted-foreground [animation-delay:200ms] sm:text-lg">
            {t('hero.body')}
          </p>
          <div className="rise-in mt-9 flex flex-wrap items-center gap-4 [animation-delay:260ms]">
            <Button
              asChild
              size="lg"
              className="bg-brand-gradient glow-ring h-14 rounded-full px-8 text-base font-bold text-white transition-transform hover:scale-[1.03] hover:opacity-95 motion-reduce:transition-none"
            >
              <Link to="/create">
                <Sparkles className="size-5" /> {t('cta.start')} <ArrowRight className="size-5" />
              </Link>
            </Button>
            <Button asChild variant="ghost" size="lg" className="h-14 rounded-full px-6">
              <Link to="/pricing">{t('cta.pricing')}</Link>
            </Button>
          </div>
          <dl className="rise-in mt-10 grid max-w-md grid-cols-3 gap-6 [animation-delay:320ms]">
            {[
              ['10', 'video styles'],
              ['30 min', 'max length'],
              ['2', 'languages'],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd className="font-display text-2xl font-bold">{n}</dd>
                <dd className="text-xs text-muted-foreground">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="rise-in relative isolate [animation-delay:180ms]">
          <div className="absolute -inset-8 -z-10 rounded-[3rem] bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--brand-violet)_45%,transparent),transparent)] blur-2xl" />
          <div className="relative rotate-[1.5deg] overflow-hidden rounded-3xl border border-border bg-black shadow-2xl shadow-black/60">
            <div className="flex items-center justify-between bg-black px-4 py-2">
              <div className="film-perfs w-1/3" />
              <span className="text-[10px] font-semibold tracking-[0.3em] text-white/60 uppercase">Scene 01 · Wide</span>
              <div className="film-perfs w-1/3" />
            </div>
            <img
              src={HERO_IMG}
              alt="A glowing storybook whose pages turn into a ribbon of film frames rising over a castle and a dragon"
              width={1400}
              height={788}
              className="aspect-video w-full object-cover"
              fetchPriority="high"
            />
            <div className="flex items-center justify-between bg-black px-4 py-2">
              <div className="film-perfs w-1/3" />
              <span className="text-[10px] font-semibold tracking-[0.3em] text-white/60 uppercase">KP · 1080p</span>
              <div className="film-perfs w-1/3" />
            </div>
          </div>

          <div className="glass absolute -bottom-8 -left-4 w-64 -rotate-2 rounded-2xl p-4 shadow-xl sm:-left-10">
            <p className="text-[10px] font-semibold tracking-widest text-muted-foreground uppercase">Your story → your movie</p>
            <ol className="mt-3 space-y-2 text-sm">
              {[
                [FileText, 'Story analysed'],
                [Scissors, 'Split into scenes'],
                [ImageIcon, 'Visuals per scene'],
                [AudioLines, 'Hindi / English voice'],
                [Download, 'MP4 export'],
              ].map(([Icon, label], i) => {
                const I = Icon as typeof FileText
                return (
                  <li key={label as string} className="flex items-center gap-2.5">
                    <span className="bg-brand-gradient grid size-6 place-items-center rounded-full text-white">
                      <I className="size-3.5" />
                    </span>
                    <span className="text-foreground/90">{label as string}</span>
                    <span className="ml-auto font-mono text-[10px] text-muted-foreground">0{i + 1}</span>
                  </li>
                )
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

function StyleReel() {
  const reel = [...VIDEO_STYLES, ...VIDEO_STYLES]
  return (
    <section aria-label="Video styles reel" className="relative overflow-hidden border-y border-border/60 bg-black/40 py-5">
      <div className="marquee flex w-max gap-4">
        {reel.map((s, i) => (
          <figure key={`${s.id}-${i}`} className="relative h-28 w-48 shrink-0 overflow-hidden rounded-xl border border-white/10">
            <img src={styleImage(s.id, 400)} alt="" loading="lazy" className="size-full object-cover" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-3 pt-6 pb-2 text-xs font-semibold text-white">
              {s.name}
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent" />
    </section>
  )
}

function SectionHeading({ eyebrow, title, body }: { eyebrow: string; title: string; body?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-semibold tracking-[0.25em] text-[var(--brand-cyan)] uppercase">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl">{title}</h2>
      {body && <p className="mt-4 text-muted-foreground sm:text-lg">{body}</p>}
    </div>
  )
}

function HowItWorks() {
  const steps = [
    { icon: FileText, title: 'Write or upload', body: 'Type, paste, or upload a TXT or DOCX story — in Hindi, English or both.' },
    { icon: Scissors, title: 'Auto scene split', body: 'We read the story, detect characters, moods and settings, and cut it into timed scenes.' },
    { icon: Wand2, title: 'Pick style & voice', body: 'Choose from 10 looks, a length up to 30 minutes, 720p to 4K, and your narrator.' },
    { icon: Clapperboard, title: 'Generate & edit', body: 'AI paints, animates and narrates every scene. Fine-tune it in the editor and export MP4.' },
  ]
  return (
    <section className="mx-auto max-w-content px-4 py-24 sm:px-6">
      <SectionHeading eyebrow="How it works" title="From first line to final cut in four steps" />
      <ol className="mt-14 grid gap-5 md:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.title} className="group relative rounded-2xl border border-border bg-card/60 p-6 transition-colors hover:border-[var(--brand-violet)] motion-reduce:transition-none">
            <span className="font-display text-6xl font-extrabold text-foreground/[0.07]">0{i + 1}</span>
            <s.icon className="mt-2 size-7 text-[var(--brand-cyan)]" aria-hidden="true" />
            <h3 className="mt-4 font-display text-lg font-bold">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

function StylesGallery() {
  return (
    <section className="mx-auto max-w-content px-4 pb-24 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          eyebrow="10 video styles"
          title="One story. Ten ways to see it."
          body="Every scene is painted in the look you choose — from a gritty cinematic thriller to a gentle bedtime watercolour."
        />
        <Button asChild variant="outline" className="rounded-full">
          <Link to="/create">
            Try a style <ArrowRight />
          </Link>
        </Button>
      </div>
      <div className="mt-12 grid auto-rows-[180px] grid-cols-2 gap-4 md:grid-cols-4">
        {VIDEO_STYLES.map((s, i) => (
          <figure
            key={s.id}
            className={
              'group relative overflow-hidden rounded-2xl border border-border ' +
              (i === 0 ? 'col-span-2 row-span-2' : i === 6 ? 'col-span-2' : '')
            }
          >
            <img
              src={styleImage(s.id, i === 0 ? 900 : 520)}
              alt={`${s.name} style example`}
              loading="lazy"
              className="size-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-4 pt-12 text-white">
              <span className="block font-display text-base font-bold">{s.name}</span>
              <span className="block text-xs text-white/70">{s.nameHi}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

function Features() {
  const features = [
    { icon: Film, title: 'Text-to-video', body: 'Each scene becomes a moving clip with camera motion that matches the moment.' },
    { icon: ImageIcon, title: 'Text-to-image', body: 'Consistent key frames per scene, in your chosen style and characters.' },
    { icon: AudioLines, title: 'AI voice-over', body: 'Natural Hindi and English narrators, male or female, at your pace.' },
    { icon: Captions, title: 'Auto subtitles', body: 'Word-timed captions you can edit, in the language of your narration.' },
    { icon: Music2, title: 'Background music', body: 'Mood-matched scores that duck under the narration automatically.' },
    { icon: Waves, title: 'Sound effects', body: 'Rain, footsteps, crowds and thunder placed where your story needs them.' },
    { icon: Sparkles, title: 'Scene transitions', body: 'Fades, cuts and dissolves chosen by the pace and mood of each scene.' },
    { icon: Zap, title: 'Automatic editing', body: 'Narration and visuals synced and assembled into one MP4, ready to post.' },
  ]
  return (
    <section className="relative border-y border-border/60 bg-black/30 py-24">
      <div className="mx-auto max-w-content px-4 sm:px-6">
        <SectionHeading eyebrow="AI production crew" title="A whole film crew, inside one studio" />
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.title} className="bg-background p-6">
              <f.icon className="size-6 text-[var(--brand-violet)]" aria-hidden="true" />
              <h3 className="mt-4 font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function VoiceSection() {
  const bars = Array.from({ length: 48 }, (_, i) => 20 + Math.round(Math.abs(Math.sin(i * 0.7) * 60 + Math.cos(i * 1.9) * 20)))
  return (
    <section className="mx-auto grid max-w-content items-center gap-14 px-4 py-24 sm:px-6 lg:grid-cols-2">
      <div>
        <SectionHeading
          eyebrow="Voices · आवाज़ें"
          title="Narration that sounds like home"
          body="Pick a Hindi or English narrator, male or female, choose a narration style — storyteller, dramatic, calm, energetic or kids — and set the speed from 0.75× to 1.5×."
        />
        <div className="mt-8 flex flex-wrap gap-2">
          {['हिंदी · Female', 'हिंदी · Male', 'English · Female', 'English · Male', 'Dramatic', 'Storyteller', 'Kids'].map((v) => (
            <span key={v} className="rounded-full border border-border bg-card/60 px-3 py-1.5 text-sm">
              {v}
            </span>
          ))}
        </div>
      </div>
      <div className="glass rounded-3xl p-6 sm:p-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">Narrator</p>
            <p className="font-semibold">हिंदी · Female · Storyteller</p>
          </div>
          <span className="rounded-full bg-accent px-3 py-1 font-mono text-xs">1.0×</span>
        </div>
        <div className="mt-6 flex h-24 items-center gap-[3px]" aria-hidden="true">
          {bars.map((h, i) => (
            <span
              key={i}
              className="flex-1 rounded-full"
              style={{
                height: `${h}%`,
                background: `linear-gradient(to top, var(--brand-blue), var(--brand-violet))`,
                opacity: i < 30 ? 1 : 0.35,
              }}
            />
          ))}
        </div>
        <p className="mt-6 rounded-xl bg-black/40 p-4 text-center text-lg leading-relaxed">
          “एक घने जंगल में एक छोटा सा तालाब था…”
        </p>
        <p className="mt-2 text-center text-xs text-muted-foreground">Subtitle preview · auto-timed to the narration</p>
      </div>
    </section>
  )
}

function PricingTeaser() {
  return (
    <section className="mx-auto max-w-content px-4 pb-24 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading eyebrow="Pricing" title="Start free. Upgrade when your channel grows." />
        <Button asChild variant="outline" className="rounded-full">
          <Link to="/pricing">
            Compare plans <ArrowRight />
          </Link>
        </Button>
      </div>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {PLANS.map((p) => (
          <div
            key={p.id}
            className={'rounded-2xl border bg-card/60 p-6 ' + (p.highlight ? 'glow-ring border-transparent' : 'border-border')}
          >
            <p className="font-display text-lg font-bold">{p.name}</p>
            <p className="mt-3 font-display text-4xl font-extrabold">
              {p.monthly === 0 ? '₹0' : formatINR(p.monthly)}
              <span className="text-sm font-medium text-muted-foreground"> /month</span>
            </p>
            <p className="mt-2 text-sm text-muted-foreground">{p.credits} credits · {p.tagline}</p>
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted-foreground">Pay with UPI, cards or netbanking via Razorpay. Extra credit packs from ₹199.</p>
    </section>
  )
}

function Faq() {
  const items = [
    ['Which languages are supported?', 'You can write stories in Hindi, English or a mix of both. Narration and subtitles are available in Hindi and English, and the whole website can be switched to हिंदी from the top bar.'],
    ['What is a credit?', 'One credit renders one minute of 720p video. 1080p uses 1.5 credits per minute and 4K uses 3. Story analysis, scene editing and saving drafts are always free.'],
    ['How long can my video be?', 'Choose 1, 3, 5, 10, 15 or 30 minutes. The studio automatically divides your story into the right number of scenes for the length you pick.'],
    ['Can I edit the video after it is generated?', 'Yes. The editor lets you change individual scenes, swap images or clips, re-record the voice-over, change the music and edit subtitles before downloading the final MP4.'],
    ['Do I own my videos?', 'Your story and the videos you create are yours. Premium includes commercial usage rights for client and monetised channel work.'],
  ]
  return (
    <section className="mx-auto max-w-reading px-4 pb-24 sm:px-6">
      <h2 className="text-center font-display text-3xl font-bold sm:text-4xl">Questions, answered</h2>
      <Accordion type="single" collapsible className="mt-10">
        {items.map(([q, a]) => (
          <AccordionItem key={q} value={q}>
            <AccordionTrigger className="text-left text-base">{q}</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">{a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}

function FinalCta() {
  const { t } = useI18n()
  return (
    <section className="mx-auto max-w-content px-4 pb-24 sm:px-6">
      <div className="relative isolate overflow-hidden rounded-3xl border border-border p-10 text-center text-white sm:p-16">
        <img src={styleImage('mythological', 1200)} alt="" loading="lazy" className="absolute inset-0 -z-10 size-full object-cover opacity-35" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[color-mix(in_oklch,var(--brand-violet)_55%,black)] via-black/70 to-[color-mix(in_oklch,var(--brand-blue)_55%,black)]" />
        <h2 className="font-display text-3xl font-extrabold sm:text-5xl">{t('brand.tagline')}</h2>
        <p className="mx-auto mt-4 max-w-xl text-white/75">Your next story is one click away from the screen.</p>
        <Button asChild size="lg" className="mt-8 h-14 rounded-full bg-white px-8 text-base font-bold text-black hover:bg-white/90">
          <Link to="/create">
            <Sparkles className="size-5" /> {t('cta.start')}
          </Link>
        </Button>
      </div>
    </section>
  )
}
