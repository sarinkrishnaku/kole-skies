import { Check } from 'lucide-react'
import { SectionHeading } from './section-heading'

const items = [
  { title: 'A warm layer', text: 'January nights by the water get chilly.' },
  { title: 'A water bottle', text: 'Stay hydrated through the evening.' },
  { title: 'A torch with a red cover', text: 'Red light keeps everyone’s eyes dark-adjusted.' },
  { title: 'Mosquito repellent', text: 'The wetlands are lively after sunset.' },
]

export function BringList() {
  return (
    <section aria-labelledby="bring-title" id="bring" className="px-5 py-20 md:py-28">
      <div className="mx-auto flex max-w-5xl flex-col gap-10">
        <SectionHeading id="bring-title" eyebrow="What to bring" title="Pack light, dress warm" />
        <ul className="grid gap-4 sm:grid-cols-2">
          {items.map((item) => (
            <li key={item.title} className="flex items-start gap-4 rounded-xl border p-5">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Check className="size-4" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-1">
                <p className="font-semibold">{item.title}</p>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
