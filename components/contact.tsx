import { Section } from "@/components/section"
import { contact } from "@/content/profile"

const buttonStyle =
  "rounded-xl bg-ball px-6 py-4 text-[clamp(1rem,1.6vw,1.25rem)] font-bold text-ink underline-offset-4 wrap-anywhere hover:underline focus-visible:outline-white"

export function Contact() {
  return (
    <footer className="bg-pitch text-white">
      <Section id="contact" title="Say hello">
        <p className="mt-4 max-w-[42.5rem]">{contact.text}</p>
        <div className="mt-7 flex flex-wrap gap-3.5">
          <a href={`mailto:${contact.email}`} className={buttonStyle}>
            {contact.email}
          </a>
          <a href={contact.linkedin} className={buttonStyle}>
            Connect on LinkedIn
          </a>
        </div>
      </Section>
    </footer>
  )
}
