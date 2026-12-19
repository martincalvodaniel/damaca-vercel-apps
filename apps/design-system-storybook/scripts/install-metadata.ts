export {}

const name =
  process.env.VERCEL_GIT_COMMIT_REF === "int"
    ? "design-system-storybook-int"
    : "design-system-storybook"

const manifest = {
  id: "/",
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
