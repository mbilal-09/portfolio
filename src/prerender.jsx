// Build step: writes the rendered page into dist/index.html so crawlers that skip JavaScript
// (Bing, AI bots, link previews) see the full content; main.jsx then hydrates it.
import { readFileSync, writeFileSync } from "node:fs"
import { renderToString } from "react-dom/server"
import App from "./App"

const file = "dist/index.html"
const html = readFileSync(file, "utf8")
const root = '<div id="root"></div>'
if (!html.includes(root)) throw new Error(`prerender: ${root} not found in ${file}`)
writeFileSync(file, html.replace(root, `<div id="root">${renderToString(<App />)}</div>`))
