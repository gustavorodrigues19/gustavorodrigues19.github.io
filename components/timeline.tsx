import { Section } from "@/components/section"
import { timeline } from "@/content/profile"

export function Timeline() {
  return (
    <Section id="experience" title="How I got here" className="pt-0!">
      <ol className="mt-8">
        {timeline.map((entry) => (
          <li
            key={entry.place}
            className="grid gap-x-10 gap-y-1 border-t-2 border-rule py-5.5 md:grid-cols-[10.625rem_1fr]"
          >
            <p className="text-muted">{entry.years}</p>
            <div>
              <h3 className="text-[1.375rem] leading-tight font-bold">
                {entry.place}
              </h3>
              <p className="mt-1 max-w-[47.5rem] text-muted">{entry.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
