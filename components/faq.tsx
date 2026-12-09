import { ChevronDown } from 'lucide-react'
import { SectionHeading } from './section-heading'

const faqs = [
  { q: 'How much does it cost?', a: 'Nothing at all. The evening is free, including telescope time and tea.' },
  { q: 'What if the weather is bad?', a: 'If rain or heavy cloud is expected, we will email everyone who reserved by 4:00 PM on the day with a new date.' },
  { q: 'Is there an age limit?', a: 'No. All ages are welcome. Children under 12 should stay with an adult.' },
  { q: 'Is there parking?', a: 'Yes, there is free parking near the meeting point. Directions will be shared after you reserve.' },
]

export function Faq() {
  return (
    <section aria-labelledby="faq-title" id="faq" className="px-5 py-20 md:py-28">
      <div className="mx-auto flex max-w-3xl flex-col gap-10">
        <SectionHeading id="faq-title" eyebrow="FAQ" title="Good questions" />
        <div className="flex flex-col divide-y rounded-xl border">
          {faqs.map((item) => (
            <details key={item.q} className="group px-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
                {item.q}
                <ChevronDown
                  className="size-5 shrink-0 text-primary transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="pb-5 leading-relaxed text-muted-foreground">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
