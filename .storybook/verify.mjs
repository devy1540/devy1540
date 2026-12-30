import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { corePath, coreStories } from "../assets/design-system/catalog.ts"

const read = path => readFileSync(path, "utf8")
const { entries } = JSON.parse(read("storybook-static/index.json"))
assert.deepEqual(Object.keys(entries).sort(), Object.values(coreStories).sort())
for (const [slug, id] of Object.entries(coreStories)) {
  const page = read("assets/design-system/" + slug + ".md")
  assert.equal(page.match(/^```devystory\r?\n([^\r\n]+)\r?\n```$/m)?.[1], id, slug)
  assert(page.includes("https://dev.devy.dev" + corePath + "?path=/story/" + id + ")"), slug)
}
console.log("Verified", Object.keys(entries).length, "Circular Geometric stories and GitBook links")
