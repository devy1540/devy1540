import { addons } from "storybook/manager-api"
import { create } from "storybook/theming"

addons.setConfig({
  theme: create({
    base: "light",
    brandTitle: "Circular Geometric",
    brandUrl: "https://devy-archive.gitbook.io/design-system",
    colorSecondary: "#333333",
  }),
})
