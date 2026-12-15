# beacon-assembly-showcase

> Part of the [web-design-skills](../../README.md) library.

An AI skill (Claude Code / Agent Skills) for product sites of mobile apps, on-device AI, local servers and hardware
tools, styled as **a lighthouse at night**: abyss blue-black with teal, coral and cyan glows, a faint circuit pattern,
glass panels, a serif headline lit by an amber-to-cyan beam. Its signature is a **scroll-driven assembly**: the story
scrolls while a sticky Android phone goes from the board inside it, to the real app, to the numbers it measured.

The reference build is the real website for **[Lighthouse](https://github.com/DavidSAkbulut/Mobile-llm-server-lighthouse)**,
an open-source Android app that runs LLMs on the phone, serves them through an OpenAI-compatible API on the Wi‑Fi and
joins phones into a mesh. Every number comes from the project's paper and its open data; devices are named by their
hardware. The demo is a real screen recording, with the sped-up parts labelled.

![Hero](screenshots/01-hero.png)

| Assembly: server | Assembly: speed | Assembly: mesh |
|---|---|---|
| ![](screenshots/03-assembly-server.png) | ![](screenshots/04-assembly-speed.png) | ![](screenshots/05-assembly-mesh.png) |
| **Demo recording** | **Measured** | **Mesh, layer split** |
| ![](screenshots/06-demo.png) | ![](screenshots/07-measured.png) | ![](screenshots/10-mesh-split.png) |
| **Privacy atlas** | **Mobile hero** | **Mobile assembly** |
| ![](screenshots/12-atlas.png) | ![](screenshots/17-mobile-hero.png) | ![](screenshots/18-mobile-assembly.png) |

More in [`screenshots/`](screenshots) (desktop 1440×900, phone 390×844, reduced motion).

## What's inside

```
beacon-assembly-showcase/
├── SKILL.md                    # visual DNA, section patterns, signature interactions, copy rules, checklist
├── references/components.md    # copy-ready code: tokens, backdrop, glass, phone, assembly, bars, mesh diagram, demo
├── example/index.html          # Lighthouse website
├── example/site.css            # imports tokens.css and base.css
├── example/site.js             # assembly, bars, mesh modes, copy, reveals, films (no dependencies)
├── example/atlas.js            # dot map of Europe with capitals (data in media/europe.js)
├── example/fonts/              # Gloock, Hanken Grotesk, JetBrains Mono (SIL OFL), self-hosted
├── example/media/              # app screenshots, demo recording, films, renders
├── screenshots/*.png
└── scripts/screenshots.mjs     # re-create the screenshots (headless Chrome, no dependencies)
```

## Features of the example page

- Hero film, upscaled and saturated, with a veil only behind the text; a beam-gradient phrase; a strip of measured facts.
- Scroll-driven assembly: five steps, a sticky Android phone with five layers, a progress bar and stage pills.
- A real screen recording of the app in a phone frame, private parts replaced by a card in the app's own style.
- A bar chart of answer speed on four phones with a model toggle, and tiles of strengths (prompt reading, kept chat, tokens per watt, the faster CPU path).
- A mesh diagram that switches between queue sharing and layer split, with SVG packets and a measured `dl`.
- API terminal with copy, endpoint chips, the web UI screenshot; a dot-map privacy section; roadmap; paper card; download.
- Zero third-party requests; `prefers-reduced-motion` respected; no horizontal scroll at 360px.

## Install

```bash
/plugin marketplace add DavidSAkbulut/web-design-skills
/plugin install beacon-assembly-showcase@web-design-skills
```

Or copy this folder to `~/.claude/skills/beacon-assembly-showcase/`.

Then ask, for example:

> Build the website for our on-device speech app with the beacon-assembly-showcase skill.

## Credits

Films from [Pexels](https://www.pexels.com/) under the Pexels License. Fonts under the SIL Open Font License (texts in
`example/fonts/`). Rack image is a concept render. Code under the repository's licence.
