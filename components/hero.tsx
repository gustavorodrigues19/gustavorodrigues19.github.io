import Image from "next/image"
import Link from "next/link"
import { profile } from "@/content/profile"

const buttonStyle =
  "rounded-xl border-2 px-6 py-3 text-[1.0625rem] font-medium underline-offset-4 hover:underline focus-visible:outline-white"

export function Hero() {
  return (
    <div className="pt-5 pb-[clamp(3.25rem,6.2vw,5.5rem)] text-center">
      <PhotoCircle />
      <div className="gutter mt-7">
        <h1 className="text-[clamp(2.75rem,6.6vw,5.5rem)] leading-[1.02] font-extrabold text-balance">
          {profile.greeting}
        </h1>
        <p className="mt-4 text-[clamp(1.25rem,2.2vw,1.75rem)] leading-tight font-bold text-balance text-ball">
          {profile.role}
        </p>
        <p className="mx-auto mt-4 max-w-[38.75rem]">{profile.introduction}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3.5">
          <Link
            href="/blog/"
            className={`${buttonStyle} border-ball bg-ball text-ink`}
          >
            Read the blog
          </Link>
          <Link href="/#contact" className={`${buttonStyle} border-white`}>
            Contact me
          </Link>
        </div>
      </div>
    </div>
  )
}

/** The photo in the centre circle of a football pitch, on the halfway line. */
function PhotoCircle() {
  return (
    <div className="relative flex justify-center">
      <div className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-line" />
      <div className="relative rounded-full border-[3px] border-line bg-pitch p-[clamp(2.75rem,4.2vw,3.75rem)]">
        <Image
          src="/gustavo.webp"
          alt="Gustavo smiling, wearing round glasses, in front of a red wooden house"
          width={640}
          height={640}
          loading="eager"
          fetchPriority="high"
          className="size-[clamp(9.25rem,14vw,12.5rem)] rounded-full border-[5px] border-ball"
        />
      </div>
    </div>
  )
}
