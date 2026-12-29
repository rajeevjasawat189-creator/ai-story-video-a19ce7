import { Link } from '@tanstack/react-router'
import { useI18n } from '@/lib/i18n'
import { Logo } from './logo'

export function SiteFooter() {
  const { t } = useI18n()
  return (
    <footer className="border-t border-border/60 bg-background/60">
      <div className="mx-auto grid max-w-content gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="space-y-3">
          <Logo />
          <p className="max-w-xs text-sm text-muted-foreground">{t('brand.tagline')}</p>
          <p className="text-xs text-muted-foreground">Made in India for storytellers everywhere · हिंदी & English</p>
        </div>
        <FooterCol
          title="Product"
          links={[
            { to: '/create', label: t('nav.create') },
            { to: '/projects', label: t('nav.projects') },
            { to: '/pricing', label: t('nav.pricing') },
          ]}
        />
        <FooterCol
          title="Account"
          links={[
            { to: '/login', label: t('nav.login') },
            { to: '/pricing', label: 'Buy credits' },
          ]}
        />
        <div>
          <h2 className="mb-3 text-xs font-semibold tracking-widest text-muted-foreground uppercase">Payments</h2>
          <p className="text-sm text-muted-foreground">Razorpay · UPI · Cards · Netbanking</p>
        </div>
      </div>
      <div className="border-t border-border/60 py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} KP Story to Video AI. All rights reserved.
      </div>
    </footer>
  )
}

function FooterCol({ title, links }: { title: string; links: { to: '/create' | '/projects' | '/pricing' | '/login'; label: string }[] }) {
  return (
    <div>
      <h2 className="mb-3 text-xs font-semibold tracking-widest text-muted-foreground uppercase">{title}</h2>
      <ul className="space-y-2 text-sm">
        {links.map((l) => (
          <li key={l.label}>
            <Link to={l.to} className="text-foreground/80 hover:text-foreground">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
