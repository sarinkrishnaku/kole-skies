import { Telescope } from 'lucide-react'

const links = [
  { href: '#about', label: 'About' },
  { href: '#schedule', label: 'Schedule' },
  { href: '#bring', label: 'What to bring' },
  { href: '#faq', label: 'FAQ' },
]

export function SiteNav() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/85 backdrop-blur-md">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3"
      >
        <a
          href="#top"
          className="flex items-center gap-2 font-heading text-lg font-semibold rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          <Telescope className="size-5 text-primary" aria-hidden="true" />
          Kole Skies
        </a>
        <ul className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-sm transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#reserve"
          className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          Reserve
        </a>
      </nav>
    </header>
  )
}
