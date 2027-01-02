import { defineConfig } from "@playwright/test"

const port = 4173

export default defineConfig({
  testDir: "tests",
  forbidOnly: Boolean(process.env.CI),
  use: { baseURL: `http://127.0.0.1:${port}` },
  // Serves the built files, the same way GitHub Pages does.
  webServer: {
    command: `python3 -m http.server ${port} --bind 127.0.0.1 --directory out`,
    port,
    stderr: "ignore",
    reuseExistingServer: !process.env.CI,
  },
})
