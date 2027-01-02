import Link from "next/link"
import { profile } from "@/content/profile"

const links = [
  { label: "Experience", href: "/#experience" },
  { label: "Blog", href: "/blog/" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
]

const linkStyle =
  "inline-flex min-h-11 items-center underline-offset-4 hover:underline"

export function SiteNav() {
  return (
    <nav
      aria-label="Main"
      className="gutter flex flex-wrap items-center justify-between gap-x-6 pt-4"
    >
      <Link href="/" className={`${linkStyle} text-[1.375rem] font-bold`}>
        {profile.name}
      </Link>
      <ul className="flex gap-x-[clamp(1.125rem,2.4vw,2.125rem)] text-[1.0625rem] font-medium">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className={linkStyle}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
