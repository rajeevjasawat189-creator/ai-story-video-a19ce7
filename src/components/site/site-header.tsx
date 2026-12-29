import { Link } from '@tanstack/react-router'
import { Languages, Menu, Sparkles } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger, SheetClose } from '@/components/ui/sheet'
import { useI18n, type DictKey } from '@/lib/i18n'
import { Logo } from './logo'

const NAV: { to: '/' | '/create' | '/projects' | '/pricing'; key: DictKey }[] = [
  { to: '/', key: 'nav.home' },
  { to: '/create', key: 'nav.create' },
  { to: '/projects', key: 'nav.projects' },
  { to: '/pricing', key: 'nav.pricing' },
]

function LangToggle() {
  const { lang, setLang } = useI18n()
  return (
    <div role="group" aria-label="Language" className="flex items-center rounded-full border border-border bg-card/60 p-0.5 text-xs font-semibold">
      <Languages className="mx-1.5 size-3.5 text-muted-foreground" aria-hidden="true" />
      {(['en', 'hi'] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={
            'rounded-full px-2.5 py-1 transition-colors motion-reduce:transition-none ' +
            (lang === l ? 'bg-brand-gradient text-white' : 'text-muted-foreground hover:text-foreground')
          }
        >
          {l === 'en' ? 'EN' : 'हिं'}
        </button>
      ))}
    </div>
  )
}

export function SiteHeader() {
  const { t } = useI18n()
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-content items-center gap-6 px-4 sm:px-6">
        <Link to="/" aria-label="KP Story to Video AI home">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden flex-1 items-center justify-center gap-1 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === '/' }}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground data-[status=active]:bg-accent data-[status=active]:text-foreground motion-reduce:transition-none"
            >
              {t(item.key)}
            </Link>
          ))}
        </nav>

        <div className="ml-auto hidden items-center gap-3 md:flex">
          <LangToggle />
          <Button asChild variant="ghost" size="sm">
            <Link to="/login">{t('nav.login')}</Link>
          </Button>
          <Button asChild size="sm" className="bg-brand-gradient rounded-full text-white hover:opacity-90">
            <Link to="/create">
              <Sparkles /> {t('cta.start')}
            </Link>
          </Button>
        </div>

        <div className="ml-auto flex items-center gap-2 md:hidden">
          <LangToggle />
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open menu">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[82%] max-w-xs">
              <SheetHeader>
                <SheetTitle>
                  <Logo />
                </SheetTitle>
                <SheetDescription>{t('brand.tagline')}</SheetDescription>
              </SheetHeader>
              <nav aria-label="Mobile" className="flex flex-col gap-1 px-4">
                {[...NAV, { to: '/login' as const, key: 'nav.login' as DictKey }].map((item) => (
                  <SheetClose asChild key={item.to}>
                    <Link
                      to={item.to}
                      activeOptions={{ exact: item.to === '/' }}
                      className="rounded-lg px-3 py-3 text-base font-medium text-muted-foreground data-[status=active]:bg-accent data-[status=active]:text-foreground"
                    >
                      {t(item.key)}
                    </Link>
                  </SheetClose>
                ))}
                <SheetClose asChild>
                  <Button asChild className="bg-brand-gradient mt-4 rounded-full text-white">
                    <Link to="/create">
                      <Sparkles /> {t('cta.start')}
                    </Link>
                  </Button>
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
