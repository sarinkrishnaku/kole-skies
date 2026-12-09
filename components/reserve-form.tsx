'use client'

import { useState, type FormEvent } from 'react'
import { Star } from 'lucide-react'
import { SectionHeading } from './section-heading'

const fieldClass =
  'w-full rounded-lg border border-input bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'

export function ReserveForm() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <section aria-labelledby="reserve-title" id="reserve" className="bg-card/40 px-5 py-20 md:py-28">
      <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2 md:gap-16">
        <div className="flex flex-col gap-4">
          <SectionHeading id="reserve-title" eyebrow="Reserve a spot" title="Save your place under the stars" />
          <p className="leading-relaxed text-muted-foreground text-pretty">
            Entry is free. Reserving helps us plan telescopes and tea for everyone.
          </p>
        </div>

        <div className="rounded-2xl border bg-card p-6 md:p-8" aria-live="polite">
          {submitted ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 py-10 text-center">
              <Star className="size-10 fill-primary text-primary" aria-hidden="true" />
              <p className="font-heading text-2xl font-semibold text-balance">
                Thanks, see you under the stars
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm font-medium">
                  Name
                </label>
                <input id="name" name="name" type="text" required autoComplete="name" placeholder="Your name" className={fieldClass} />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-medium">
                  Email
                </label>
                <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={fieldClass} />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="guests" className="text-sm font-medium">
                  Number of guests
                </label>
                <input id="guests" name="guests" type="number" required min={1} max={10} defaultValue={1} inputMode="numeric" className={fieldClass} />
              </div>
              <button
                type="submit"
                className="mt-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                Reserve my spot
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
