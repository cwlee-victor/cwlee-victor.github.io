# cwlee-victor.github.io

Personal portfolio & minimalist resume for **Victor Lee (Chun Wing Lee)** — live at **https://cwlee-victor.github.io/**.

## Architecture
- Zero-framework, zero-CDN static HTML/CSS/JS (`index.html`), bilingual (`EN / 繁中`), Light/Dark theme, print-ready.
- Project sub-sites hosted by other GitHub repositories with Pages enabled mount automatically under `https://cwlee-victor.github.io/<repo>/` (e.g., [`/any2score/`](https://cwlee-victor.github.io/any2score/)).

## Adding a Future Project
Append an entry to `PROJECTS` inside `index.html`:

```js
{
  id: "my-project",
  title: "my-project",
  status: "live", // "live" | "wip"
  kind: { en: "Web App", zh: "網頁應用" },
  domains: ["web", "tools"], // auto-updates domain filter pills & counts
  desc: { en: "...", zh: "..." },
  tags: ["TypeScript", "Vite"],
  links: [
    { label: { en: "Live Demo →", zh: "線上示範 →" }, href: "/my-project/", primary: true },
    { label: "GitHub ↗", href: "https://github.com/cwlee-victor/my-project" }
  ],
  meta: { en: "Short highlight", zh: "重點指標" }
}
```
