export function SectionHeading({
  id,
  eyebrow,
  title,
}: {
  id: string
  eyebrow: string
  title: string
}) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm font-medium uppercase tracking-widest text-primary">{eyebrow}</p>
      <h2
        id={id}
        className="font-heading text-3xl font-bold tracking-tight text-balance md:text-5xl"
      >
        {title}
      </h2>
    </div>
  )
}
