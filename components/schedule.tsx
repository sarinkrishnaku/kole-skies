import { SectionHeading } from './section-heading'

const items = [
  { time: '8:00', title: 'Welcome and sky basics', text: 'Meet the club and learn how to read the night sky.' },
  { time: '8:30', title: 'Telescope session', text: 'Take turns at the eyepiece with a guide.' },
  { time: '9:45', title: 'Constellation walk', text: 'A gentle stroll to spot star patterns by eye.' },
  { time: '11:00', title: 'Questions and hot tea', text: 'Warm up, ask anything, and share what you saw.' },
]

export function Schedule() {
  return (
    <section aria-labelledby="schedule-title" id="schedule" className="bg-card/40 px-5 py-20 md:py-28">
      <div className="mx-auto flex max-w-5xl flex-col gap-10">
        <SectionHeading id="schedule-title" eyebrow="Schedule" title="How the night unfolds" />
        <ol className="flex flex-col">
          {items.map((item, index) => (
            <li key={item.time} className="relative flex gap-5 pb-10 last:pb-0 md:gap-8">
              {index < items.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute top-4 left-[4.75rem] h-full w-px bg-border md:left-[6.25rem]"
                />
              )}
              <time className="w-14 shrink-0 pt-0.5 text-right font-heading text-lg font-semibold tabular-nums text-primary md:w-20 md:text-xl">
                {item.time}
                <span className="sr-only"> PM</span>
              </time>
              <span
                aria-hidden="true"
                className="relative z-10 mt-2 size-3 shrink-0 rounded-full bg-primary ring-4 ring-background"
              />
              <div className="flex flex-col gap-1">
                <h3 className="font-heading text-lg font-semibold md:text-xl">{item.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
