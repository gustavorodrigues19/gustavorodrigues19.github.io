import { Section } from "@/components/section"
import { skills } from "@/content/profile"

export function Skills() {
  return (
    <Section id="skills" title="What I do">
      <ul className="mt-7 grid gap-4 md:grid-cols-2 md:gap-6">
        {skills.map((skill) => (
          <li
            key={skill.title}
            className="rounded-2xl border border-rule p-6 md:last:odd:col-span-2"
          >
            <h3 className="text-[1.375rem] leading-tight font-bold">
              {skill.title}
            </h3>
            <p className="mt-2.5 text-muted">{skill.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
