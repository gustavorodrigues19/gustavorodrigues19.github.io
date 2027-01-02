import Image from "next/image"
import { Section } from "@/components/section"
import { interests } from "@/content/profile"

export function Interests() {
  return (
    <Section id="about" title="Away from the keyboard" className="bg-ball">
      <p className="mt-3 max-w-[42.5rem]">{interests.text}</p>
      <ul className="mt-9 grid grid-cols-2 gap-x-4 gap-y-5 md:grid-cols-4 md:gap-x-6">
        {interests.items.map((item) => (
          <li key={item.name}>
            <Image
              src={item.image}
              alt=""
              width={300}
              height={210}
              className="h-auto w-full rounded-2xl"
            />
            <h3 className="mt-2.5 text-[1.375rem] leading-tight font-bold">
              {item.name}
            </h3>
          </li>
        ))}
      </ul>
    </Section>
  )
}
