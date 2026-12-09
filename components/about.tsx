import { Sparkles, Telescope, Users } from 'lucide-react'
import { SectionHeading } from './section-heading'

const features = [
  {
    icon: Sparkles,
    title: 'Beginner friendly',
    text: 'No experience needed. We start with the basics.',
  },
  {
    icon: Telescope,
    title: 'Free telescopes to try',
    text: 'Look through our club telescopes with a guide beside you.',
  },
  {
    icon: Users,
    title: 'Family welcome',
    text: 'Bring the kids, grandparents and curious friends.',
  },
]

export function About() {
  return (
    <section aria-labelledby="about-title" id="about" className="px-5 py-20 md:py-28">
      <div className="mx-auto flex max-w-5xl flex-col gap-10">
        <SectionHeading id="about-title" eyebrow="About the evening" title="Your first look up, together" />
        <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">
          Far from city lights, the open Kole Wetlands give us wide, dark skies. Join a relaxed
          evening where friendly volunteers help you find the Moon, planets and bright stars, and
          show you how a telescope works. Just come curious.
        </p>
        <ul className="grid gap-4 sm:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex flex-col gap-3 rounded-xl border bg-card p-6">
              <Icon className="size-6 text-primary" aria-hidden="true" />
              <h3 className="font-heading text-lg font-semibold">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
