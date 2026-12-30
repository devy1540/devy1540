import { defineConfig } from "@playwright/test"

const origin = "http://127.0.0.1:46138"
export default defineConfig({
  testDir: "tests",
  use: { baseURL: origin, viewport: { width: 1280, height: 860 } },
  expect: { timeout: 15000 },
  webServer: {
    command: "pnpm exec vite preview --outDir storybook-static --host 127.0.0.1 --port 46138 --strictPort",
    url: origin,
  },
})
