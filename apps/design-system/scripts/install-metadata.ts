export {}

const name =
  process.env.VERCEL_GIT_COMMIT_REF === "int"
    ? "design-system-int"
    : "design-system"

const manifest = {
  id: "/",
  lang: "es",
  name,
  short_name: name,
  start_url: "/",
  scope: "/",
  display: "standalone",
  background_color: "#f5f7f5",
  theme_color: "#f5f7f5",
  icons: [192, 512].map((size) => ({
    src: `/icons/icon-${size}.png`,
    sizes: `${size}x${size}`,
    type: "image/png",
  })),
}

const index = await Bun.file("out/index.html").text()
const metadata = [
  '<link rel="manifest" href="/manifest.webmanifest">',
  '<link rel="apple-touch-icon" href="/icons/icon-192.png">',
  `<meta name="application-name" content="${name}">`,
  `<meta name="apple-mobile-web-app-title" content="${name}">`,
].join("\n")

await Bun.write("out/manifest.webmanifest", JSON.stringify(manifest, null, 2))
await Bun.write(
  "out/index.html",
  index.replace("</head>", `${metadata}\n</head>`)
)

const routes = {
  "components/button": "components-button--docs",
  "components/checkbox": "components-checkbox--docs",
  "components/code-block": "components-codeblock--docs",
  "components/collapsible": "components-collapsible--docs",
  "components/combo-box": "components-combobox--docs",
  "components/icon-button": "components-iconbutton--docs",
  "components/text-field": "components-textfield--docs",
  "examples/subscription": "examples-subscription--english",
}

for (const [route, storyId] of Object.entries(routes)) {
  const target = `/?path=/docs/${storyId}`.replace(
    "/docs/examples-",
    "/story/examples-"
  )
  const redirect =
    route === "components/button"
      ? 'location.replace(location.hash === "#icon-button" ? "/?path=/docs/components-iconbutton--docs" : ' +
        JSON.stringify(target) +
        ")"
      : `location.replace(${JSON.stringify(target)})`
  await Bun.write(
    `out/${route}/index.html`,
    `<!doctype html><html lang="es"><meta charset="utf-8"><title>Design System</title><script>${redirect}</script><a href="${target}">Abrir en Storybook</a></html>`
  )
}
