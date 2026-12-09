import { ArrowUp } from 'lucide-react'

export function SiteFooter() {
  return (
    <footer className="border-t px-5 py-10">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <p className="font-heading text-base font-semibold text-foreground">Thrissur Night Sky Club</p>
          <p>Made for a learning project</p>
        </div>
        <a
          href="#top"
          className="inline-flex items-center gap-2 rounded-sm text-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          Back to top
          <ArrowUp className="size-4" aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}
