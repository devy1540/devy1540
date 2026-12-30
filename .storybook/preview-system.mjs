// 실제 배포 산출물은 건드리지 않고 GitHub Pages의 세 경로를 한 호스트에서 재현한다.
import { execFileSync } from "node:child_process"
import { cpSync, mkdtempSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { join, resolve } from "node:path"
import { preview } from "vite"
import { corePath } from "../assets/design-system/catalog.ts"

const blog = resolve(process.argv[2] ?? "../devy1540.github.io")
const host = "127.0.0.1"
const port = 46142
const root = mkdtempSync(join(tmpdir(), "devy-design-"))
process.on("exit", () => rmSync(root, { recursive: true, force: true }))
for (const path of ["design-system", "storybook"]) {
  cpSync(join(blog, "dist", path), join(root, path), { recursive: true })
}
const origin = "http://" + host + ":" + port
execFileSync("pnpm", ["exec", "storybook", "build", "--disable-telemetry", "--quiet", "-o", join(root, corePath)], {
  stdio: "inherit",
  env: { ...process.env, BLOG_STORYBOOK_URL: origin + "/storybook" },
})
const server = await preview({
  configFile: false,
  publicDir: false,
  build: { outDir: root },
  preview: { host, port, strictPort: true },
})
console.log(origin + "/design-system/")
console.log(origin + corePath)
for (const signal of ["SIGINT", "SIGTERM"]) {
  process.once(signal, async () => { await server.close(); process.exit(0) })
}
