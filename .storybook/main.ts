import type { StorybookConfig } from "@storybook/react-vite"

const config: StorybookConfig = {
  framework: "@storybook/react-vite",
  stories: ["../assets/design-system/stories/*.stories.tsx"],
  refs: {
    blog: {
      title: "Devy Blog",
      url: process.env.BLOG_STORYBOOK_URL || "https://dev.devy.dev/storybook",
    },
  },
  core: { disableTelemetry: true },
  typescript: { reactDocgen: false },
  viteFinal: config => ({ ...config, publicDir: false, envDir: false }),
}

export default config
