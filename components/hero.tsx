import Image from 'next/image'
import { CalendarDays, MapPin } from 'lucide-react'
import { Countdown } from '@/components/countdown'

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[88svh] items-end overflow-hidden"
    >
      <Image
        src="/images/kole-night-sky.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-background/70 to-background/10"
      />
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-5 pt-32 pb-16 md:pb-24">
        <p className="text-sm font-medium uppercase tracking-widest text-primary">
          Thrissur Night Sky Club presents
        </p>
        <h1
          id="hero-title"
          className="font-heading text-6xl font-bold leading-none tracking-tight text-balance sm:text-7xl md:text-8xl"
        >
          Kole Skies
        </h1>
        <p className="max-w-xl text-xl leading-relaxed text-pretty md:text-2xl">
          One night. One telescope. A whole universe.
        </p>
        <dl className="flex flex-col gap-3 text-muted-foreground sm:flex-row sm:gap-8">
          <div className="flex items-center gap-2">
            <dt>
              <CalendarDays className="size-5 text-primary" aria-hidden="true" />
              <span className="sr-only">Date and time</span>
            </dt>
            <dd>Saturday, 17 January 2026 · 7:00 PM to 10:00 PM</dd>
          </div>
          <div className="flex items-center gap-2">
            <dt>
              <MapPin className="size-5 text-primary" aria-hidden="true" />
              <span className="sr-only">Location</span>
            </dt>
            <dd>Kole Wetlands, Thrissur</dd>
          </div>
        </dl>
        <Countdown />
        <div>
          <a
            href="#reserve"
            className="inline-flex items-center rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Reserve a spot
          </a>
        </div>
      </div>
    </section>
  )
}
