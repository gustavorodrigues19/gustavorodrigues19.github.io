import { companies } from "@/content/profile"

export function Companies() {
  return (
    <section
      aria-labelledby="companies"
      className="gutter flex flex-wrap items-baseline justify-center gap-x-7 gap-y-1.5 bg-ball py-6"
    >
      <h2 id="companies">Companies I've worked with:</h2>
      <ul className="flex flex-wrap justify-center gap-x-7 gap-y-1 text-[1.3125rem] font-bold">
        {companies.map((company) => (
          <li key={company}>{company}</li>
        ))}
      </ul>
    </section>
  )
}
