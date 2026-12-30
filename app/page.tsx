import { Companies } from "@/components/companies"
import { Hero } from "@/components/hero"
import { SiteNav } from "@/components/site-nav"

export default function HomePage() {
  return (
    <>
      <header className="bg-pitch text-white">
        <SiteNav />
      </header>
      <main>
        <div className="bg-pitch text-white">
          <Hero />
        </div>
        <Companies />
      </main>
    </>
  )
}
