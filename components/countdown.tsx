'use client'

import { useEffect, useState } from 'react'

const EVENT_START = new Date('2026-01-17T19:00:00+05:30').getTime()
const EVENT_END = new Date('2026-01-17T22:00:00+05:30').getTime()

type Phase = 'upcoming' | 'live' | 'ended'

function getRemaining(now: number) {
  const diff = Math.max(0, EVENT_START - now)
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

function getPhase(now: number): Phase {
  if (now < EVENT_START) return 'upcoming'
  if (now < EVENT_END) return 'live'
  return 'ended'
}

export function Countdown() {
  const [now, setNow] = useState<number | null>(null)

  useEffect(() => {
    setNow(Date.now())
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])

  if (now === null) {
    return <div className="h-20" aria-hidden="true" />
  }

  const phase = getPhase(now)

  if (phase === 'live') {
    return (
      <p className="flex h-20 items-center gap-3 font-heading text-2xl font-semibold text-primary">
        <span className="size-2.5 animate-pulse rounded-full bg-primary" aria-hidden="true" />
        Happening now. Look up.
      </p>
    )
  }

  if (phase === 'ended') {
    return (
      <p className="flex h-20 items-center text-lg leading-relaxed text-muted-foreground">
        {"This night under the stars has passed. Thanks to everyone who joined us."}
      </p>
    )
  }

  const { days, hours, minutes, seconds } = getRemaining(now)
  const units = [
    { label: 'Days', value: days },
    { label: 'Hours', value: hours },
    { label: 'Minutes', value: minutes },
    { label: 'Seconds', value: seconds },
  ]

  return (
    <div role="timer" aria-label="Time until the event begins">
      <p className="sr-only" aria-live="off">
        {`${days} days, ${hours} hours and ${minutes} minutes until the event`}
      </p>
      <ol className="flex items-end gap-4 sm:gap-6" aria-hidden="true">
        {units.map((unit, i) => (
          <li key={unit.label} className="flex items-end gap-4 sm:gap-6">
            <div className="flex flex-col gap-1">
              <span className="font-heading text-4xl font-bold leading-none tabular-nums sm:text-5xl">
                {String(unit.value).padStart(2, '0')}
              </span>
              <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                {unit.label}
              </span>
            </div>
            {i < units.length - 1 && (
              <span className="pb-6 font-heading text-3xl text-primary/60 sm:text-4xl">:</span>
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}
