import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Page not found",
}

export default function NotFound() {
  return (
    <div className="gutter py-[clamp(3.25rem,7.2vw,6.5rem)]">
      <h1 className="text-[clamp(2.125rem,5vw,3.25rem)] leading-[1.05] font-extrabold">
        Out of bounds
      </h1>
      <p className="mt-4">This page doesn't exist, or it has moved.</p>
      <p className="mt-4">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center font-bold underline underline-offset-4"
        >
          Back to the home page
        </Link>
      </p>
    </div>
  )
}
