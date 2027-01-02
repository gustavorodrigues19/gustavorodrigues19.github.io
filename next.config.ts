import createMDX from "@next/mdx"
import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // GitHub Pages only serves files, so the build writes plain HTML to out/.
  output: "export",
  // Writes blog/index.html, which GitHub Pages serves reliably at /blog/.
  trailingSlash: true,
  images: { unoptimized: true },
}

// Plugins are named as text because Turbopack cannot receive functions.
const withMDX = createMDX({
  options: {
    rehypePlugins: [
      ["rehype-pretty-code", { theme: "github-dark-high-contrast" }],
    ],
  },
})

export default withMDX(nextConfig)
