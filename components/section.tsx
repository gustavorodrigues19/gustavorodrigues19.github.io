import type { ReactNode } from "react"

type SectionProps = {
  id: string
  title: string
  className?: string
  children: ReactNode
}

export function Section({ id, title, className = "", children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`gutter py-[clamp(3.25rem,7.2vw,6.5rem)] ${className}`}
    >
      <h2
        id={`${id}-title`}
        className="text-[clamp(1.875rem,3.6vw,2.75rem)] leading-[1.08] font-extrabold text-balance"
      >
        {title}
      </h2>
      {children}
    </section>
  )
}
