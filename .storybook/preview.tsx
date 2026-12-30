import type { Preview } from "@storybook/react-vite"
import { useLayoutEffect } from "react"
import "../assets/design-system/core.css"
import "./preview.css"

function Mode({ dark }: { dark: boolean }) {
  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", dark)
    document.documentElement.lang = "ko"
  }, [dark])
  return null
}

const preview: Preview = {
  globalTypes: {
    mode: { toolbar: { icon: "moon", items: ["light", "dark"], dynamicTitle: true } },
  },
  initialGlobals: { mode: "light" },
  parameters: {
    layout: "fullscreen",
    backgrounds: { disable: true },
    options: { storySort: { order: ["Identity", "Foundations", ["Color", "Typography", "Spacing"]] } },
  },
  decorators: [(Story, { globals }) => (
    <main className="cg">
      <Mode dark={globals.mode === "dark"} />
      <div className="brand">Circular Geometric <span>공통 규칙 · v3</span></div>
      <Story />
    </main>
  )],
}
export default preview
