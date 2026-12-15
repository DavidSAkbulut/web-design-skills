---
name: beacon-assembly-showcase
description: Product sites for mobile apps, on-device AI, local servers and hardware-backed tools as a lighthouse at night — abyss blue-black ground with blurred teal, coral and cyan glows and a faint circuit-board pattern, glass panels with a teal edge, a serif display face with one amber-to-cyan "beam" gradient phrase, mono kickers and pill buttons. Its signature is a scroll-driven assembly: the story scrolls on the left while a sticky Android phone on the right changes layer with each step (the board inside, the real app screens, then HTML-drawn screens with measured numbers), with a progress bar and stage pills. It also ships a real screen-recording demo in a phone frame, a bar chart of measured results with a model toggle, an interactive network diagram that switches between two modes with SVG packets, a copyable API terminal, a dot-map privacy section, a roadmap beside a concept render, a paper/open-data card and a download panel over a film. Use for Android or iOS apps, local LLM or AI servers, edge or IoT devices, self-hosted tools and research projects with measurements, when the user asks for a "scrollytelling" or "scroll-driven phone" showcase, a teal/amber night look, or to restyle a site this way. Produces one HTML page with local CSS, a dependency-free script and self-hosted fonts; no CDN at all.
---

# Beacon assembly showcase

The site is a lighthouse at night: a deep blue-black field, the teal of the beam, the amber of the lamp, a coral band
of the tower. Glass panels float over soft glows and a faint circuit pattern. The hero says one thing in a big serif
with the last phrase lit by the beam gradient. Below it the product **assembles itself**: as the visitor reads, a
phone that stays on screen goes from its board to the real app to the numbers it measured. It suits products whose
truth is *on the device*: apps, local servers, edge hardware. It should feel calm, exact and warm, never like a
crypto launch.

The reference build is `example/index.html`, the real website for **Lighthouse**, an open-source Android app that runs
LLMs on the phone and serves them on the Wi‑Fi, with a phone mesh and a paper. `screenshots/` shows every section at
1440×900 and the phone layout at 390×844. Copy-ready code is in `references/components.md`.

If the user names a reference site, take its *style* only: never its logo, product names, copy or images.

## 1. Before designing

1. Read the product's README, changelog, settings and code. Every feature, port, model name and number on the page
   must come from them. If the product has a paper or benchmark data, numbers come from its tables, with *n* and the
   method in a note under the chart.
2. Find the **five steps** of the assembly: what the device is made of → how it becomes the product → what the user
   does → what it measured → what it does with others. Each step needs one picture for the phone: a hardware photo,
   a real screenshot, or an HTML screen you draw from real numbers.
3. Collect real app screenshots (portrait, 540×1200 WebP is enough) and, if you can, a short **screen recording**
   (§4). Mark anything sped up.
4. Turn every limit into the **choice it led to**, in positive words and still true: not "the GPU is 2–7× slower"
   but "the tuned CPU path is 2–7× faster, so the app picks it for you"; not "a split costs speed" but "a split pools
   memory, so phones together hold a model none could alone". Say plainly what is not released yet.
5. No prices, no invented user counts, no "blazing fast". If the platform is Android, the phone frame is Android
   (punch-hole camera, no notch, no iOS status bar).

## 2. Visual DNA

| Element | Rule |
|---|---|
| Ground | `#060b10`, panels `#0c131c`; fixed backdrop with three blurred circles (teal top-left, coral right, cyan bottom, 9–12% alpha, `blur(130px)`) and an SVG circuit `pattern` at 14% opacity. Dark only. |
| Beam | `--gradient-beam: linear-gradient(100deg, #f6c978, #99f6e4 55%, #22d3ee)`: the hero phrase (`background-clip:text`), primary buttons, progress fill. Nowhere else. |
| Accents | Teal `#2dd4bf` = instrument (kickers, links, bars, active pills, focus). Amber `#f6c978` = "now" and highlights. Coral `#fb923c` = warm marks (the mesh step, small icons). Cyan `#22d3ee` = secondary. App green only inside drawn app screens. |
| Text | `#f1f5f9` headings, `#cbd5e1` body, `#8b9bb0` muted. |
| Display | A characterful serif (reference: **Gloock** 400) at `clamp(3rem, 5.8vw + .75rem, 6.75rem)`, tight tracking `-0.015em`. Body a grotesk (**Hanken Grotesk** variable). Mono (**JetBrains Mono**) for kickers, numbers in tables, code. All self-hosted `woff2` with metric-matched fallbacks. |
| Glass | `linear-gradient(160deg, rgba(20,31,44,.86), rgba(9,15,22,.94))`, `backdrop-filter: blur(16px)`, 1px border `rgba(45,212,191,.2)`, radius 22px, inset top sheen. Active/glow variant: border 45% teal + soft teal outer glow. |
| Kickers | Mono 13px uppercase, `letter-spacing:.08em`, teal (amber/coral/cyan variants per step): `03 · CHAT ON THE PHONE ITSELF`. |
| Buttons | Pills, 48px (56px large). Primary = beam gradient with dark ink `#06100f` and teal glow; secondary = dark glass with a slate border. |
| Phone | Android frame from CSS: `aspect-ratio: 9/19.2`, radius 14% of width, 3% bezel, two-ring outline (`#2b3442`, `#10151c`), teal glow, punch-hole camera, power + volume keys on the right. |
| Films | Looping muted films (hero, download) upscaled to the display size, `saturate(1.15) contrast(1.05)`; a radial veil only behind the text so the film stays vivid at the edges. |

## 3. Section patterns

1. **Top bar** – sticky, 78% ground with blur, hairline bottom. Emblem (36px, 10px radius) + serif wordmark with a
   small grotesk tagline; text links; one outlined teal "Download" chip. Links hide below 64rem.
2. **Hero** – full height, centred. Film + veil; a pill badge with a pinging teal dot (`OpenAI-compatible · port 8080
   · no cloud`); two-line serif headline whose second phrase is the beam; one-sentence lede; primary + glass button
   (with the GitHub mark); a glass strip of three measured facts; a floating "Scroll: the phone builds itself" cue.
3. **Assembly** (§4) – two columns: steps left, sticky phone right.
4. **Demo** – copy + three bordered steps on the left; the screen recording in a rounded phone-shaped video on the
   right with a caption that says what is sped up.
5. **Measured** – kicker, serif headline, lede; a glass chart card (segmented model toggle, horizontal bars with
   device name + hardware, values in mono, method note) beside a 2×2 tile grid of big serif numbers, each a strength
   with its source.
6. **Network** – kicker, headline; a glass SVG diagram with a two-mode segmented control (e.g. queue sharing / layer
   split) whose packets and labels change, a caption rewritten per mode; beside it a "what we measured" `dl`. Below:
   three cards with icons (security, planning, release status).
7. **API** – a terminal card (three dots, title, Copy button, `pre` with the real request, endpoint chips) beside the
   web UI screenshot; three short cards.
8. **Privacy atlas** – dot-map canvas of the region with labelled capitals, tilting toward the pointer.
9. **Roadmap** – concept render in a glass frame (captioned "concept") beside numbered stage rows; the current stage
   in amber with "built, measured".
10. **Paper** – one big glass card: kicker, serif title, lede, three buttons (PDF, web, data), and a figure on white.
11. **Download** – film + veil, centred glass panel, large primary button, file name, size and "all releases".
12. **Footer** – emblem + wordmark, links, credits (fonts, films, "this page loads nothing from other servers").

## 4. Signature interactions

* **Scroll-driven assembly** – each `article[data-step]` has a matching `div[data-layer]` inside the phone screen.
  On scroll (rAF-throttled) the step nearest a reading line (55% of the viewport) becomes `.is-active` (full opacity,
  teal border) and its layer `.is-on` (fade + 24px rise + scale .97→1). A glass track above the steps shows
  `Stage 03 / 05 · Chat`, a percentage and a beam-filled bar; five pills jump to a step. Layers: hardware photo with
  two amber/teal tag notes → real screenshots → HTML screens drawn in the app's own look (black, Android green) with
  bars that grow when the layer turns on.
* **Narrow screens** – the phone moves above the steps (`order:-1`), sticky under the bar at
  `min(36vw, 14svh, 170px)` on a fading ground; the active step is the last one whose top passed a line just below the
  phone; pills scroll the step's top to just under it.
* **Measured toggle** – bars read `data-v15` / `data-v3` (any two models), scale to the maximum, and update the mono
  values; `aria-pressed` on the buttons.
* **Network modes** – `data-mode` on the card hides `.only-queue` or `.only-split` SVG parts; packets are SVG
  `<animateMotion>` along the link paths (one-way for queue sharing, there-and-back `keyPoints` for layer split).
* **Screen recording** – record on a real device (`adb shell screenrecord --size 720x1600`), drive it with
  `adb shell input` taps, cut the idle waits and speed them with labelled chips ("4× speed"), cover anything private
  (a QR code, an address) with a card drawn in the app's own style, then export a 360×800 MP4 for the page, a 300px
  GIF for the README and a 4:5 social video.
* **Copy** – `navigator.clipboard.writeText` from the `pre`'s `innerText`, "Copied" for 1.8 s, a fallback message.
* **Reveals and films** – `[data-reveal]` fade/rise once via IntersectionObserver; every film pauses off screen;
  with reduced motion nothing moves and films do not autoplay.

## 5. Build rules

* Files: `index.html`, `site.css` (imports `tokens.css` + `base.css`), `site.js`, `atlas.js`, `fonts/`, `media/`. No
  framework, no CDN, no Google Fonts: the page must make zero third-party requests.
* All colours, sizes and fonts are custom properties in `tokens.css`.
* Accessibility: skip link; one `h1`; the phone figure has an `aria-label`, decorative layers `aria-hidden`; pills
  and toggles are `button`s with `aria-current` / `aria-pressed`; SVG diagram `role="img"` with a `<title>`; focus ring
  2px teal; text over films gets a text-shadow (not on the gradient phrase: use `drop-shadow` there).
* Responsive: ≥64rem multi-column; <64rem single column, nav links hidden; <56rem phone above the steps; <40rem tiles
  one column, bar labels above the bars. No horizontal scroll at 360px.
* Media: films ≤ 7 MB, poster JPEG for each, `preload="none"` below the fold; screenshots WebP; demo MP4 ≈ 0.5 MB.

## 6. Writing the copy

* Short, checkable sentences: "Four phones sharing one queue served 25.7 tokens/s against 7.9 for one."
* Each step heading states a fact ("Answer speed is memory speed"), the paragraph gives the number and its source.
* Name devices by their hardware, not brand ("Snapdragon 865 · 6 GB").
* Say what is not released yet ("ships with the next APK"). Frame trade-offs by the choice they led to, never as a
  bare weakness ("the CPU path is 2–7× faster, so the app picks it").
* No prices, no "revolutionary", no "military-grade", no invented testimonials.

## 7. Finish checklist

- [ ] Every number traces to the product's data; chart note gives model, method and *n*.
- [ ] The phone frame matches the platform; screenshots are real; drawn screens use real numbers only.
- [ ] Assembly: pills, progress bar and layer stay in sync both ways; works with keyboard; narrow layout keeps the
      active heading visible.
- [ ] Demo recording: sped-up parts labelled; nothing private on screen.
- [ ] Zero third-party requests (check the network panel); fonts self-hosted with licences in `fonts/`.
- [ ] Reduced motion: no animation, films paused, content fully visible.
- [ ] No horizontal scroll at 360/390px; text over films readable.
