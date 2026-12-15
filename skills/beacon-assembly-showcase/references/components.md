# beacon-assembly-showcase — components

Copy-ready code for the style. The full working build is `../example/` (`index.html`, `site.css`, `tokens.css`,
`base.css`, `site.js`, `atlas.js`). Everything below is taken from it.

## 1. Tokens (colour part of `tokens.css`)

```css
  /* abyss blue-black, teal of the beacon, amber of its lamp, coral of the tower's band */
  --color-paper: #060b10; --color-paper-2: #0c131c; --color-paper-3: #142030;
  --color-ink: #f1f5f9; --color-ink-2: #cbd5e1; --color-muted: #8b9bb0; --color-ink-black: #03060a;
  --color-rule: rgba(148, 197, 214, 0.16);
  --color-teal: #2dd4bf; --color-cyan: #22d3ee; --color-amber: #f6c978; --color-coral: #fb923c; --color-app: #3ddc84;
  --color-accent: #f6c978; --color-accent-ink: #06100f; --color-focus: #2dd4bf;
  --color-glass: rgba(16, 27, 39, 0.72); --color-glass-strong: rgba(8, 14, 21, 0.9); --color-glass-edge: rgba(45, 212, 191, 0.2);
  --color-sheen: rgba(255, 255, 255, 0.07);
  --color-veil: rgba(3, 6, 10, 0.5); --color-veil-deep: rgba(3, 6, 10, 0.9); --color-veil-mid: rgba(3, 6, 10, 0.66); --color-clear: rgba(3, 6, 10, 0);
  --color-shadow: rgba(0, 0, 0, 0.75);
  --gradient-beam: linear-gradient(100deg, #f6c978 0%, #99f6e4 55%, #22d3ee 100%);
```

## 2. Backdrop, glass, kickers, buttons

```css
/* ---------- backdrop: radial glows and a faint circuit pattern, fixed behind everything ---------- */
.backdrop { position: fixed; inset: 0; z-index: 0; pointer-events: none; overflow: hidden; }
.backdrop__glow { position: absolute; border-radius: 50%; filter: blur(130px); }
.backdrop__glow--teal { width: 34rem; height: 34rem; top: -12rem; left: -10rem; background: rgba(45, 212, 191, 0.12); }
.backdrop__glow--coral { width: 34rem; height: 34rem; top: 35%; right: -12rem; background: rgba(251, 146, 60, 0.09); }
.backdrop__glow--cyan { width: 30rem; height: 30rem; bottom: -10rem; left: 25%; background: rgba(34, 211, 238, 0.08); }
.backdrop__circuit { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.14; }
main, .footer, .dock { position: relative; z-index: 1; }

/* ---------- shared pieces ---------- */
.skip { position: absolute; left: var(--space-md); top: -100px; z-index: var(--z-modal); padding: var(--space-xs) var(--space-md); border-radius: var(--radius-pill); background: var(--color-accent); color: var(--color-accent-ink); }
.skip:focus { top: var(--space-md); }
.glass {
  background: linear-gradient(160deg, rgba(20, 31, 44, 0.86), rgba(9, 15, 22, 0.94));
  -webkit-backdrop-filter: blur(16px); backdrop-filter: blur(16px);
  border: 1px solid var(--color-glass-edge); border-radius: var(--radius-card); box-shadow: var(--shadow-card), inset 0 1px 0 var(--color-sheen);
}
.glass--glow { border-color: rgba(45, 212, 191, 0.4); box-shadow: 0 0 34px -8px rgba(45, 212, 191, 0.28), inset 0 1px 0 var(--color-sheen); }
.eyebrow { font-family: var(--font-mono); font-size: var(--text-xs); letter-spacing: 0.08em; text-transform: uppercase; color: var(--color-teal); }
.section-head { font-size: var(--text-section); line-height: 1.06; letter-spacing: var(--tracking-display); font-weight: 400; }
.section-lede { font-size: var(--text-lead); color: var(--color-ink-2); max-width: 46ch; }
.section-intro { display: grid; gap: var(--space-md); margin-bottom: var(--space-2xl); max-width: 52rem; }
.section { padding-block: var(--section-gap-s); }
.mono { font-family: var(--font-mono); font-size: 0.92em; }
.text-link { color: var(--color-teal); text-decoration: underline; text-underline-offset: 0.2em; }
.text-link:hover { color: var(--color-amber); }
.beam-text { background: var(--gradient-beam); -webkit-background-clip: text; background-clip: text; color: transparent; }

.button {
  display: inline-flex; align-items: center; justify-content: center; gap: var(--space-xs); min-height: 48px; padding: 0 var(--space-lg);
  border-radius: var(--radius-pill); font-weight: 700; font-size: var(--text-sm); text-decoration: none; cursor: pointer; border: 1px solid transparent;
  transition: transform var(--dur-micro) var(--ease-out), filter var(--dur-short) var(--ease-out), background-color var(--dur-short) var(--ease-out);
}
.button:active { transform: scale(0.97); }
.button--primary { background: var(--gradient-beam); color: var(--color-accent-ink); box-shadow: 0 0 30px -6px rgba(45, 212, 191, 0.45); }
.button--primary:hover { filter: brightness(1.08); }
.button--glass { background: rgba(17, 27, 38, 0.8); color: var(--color-ink); border-color: rgba(148, 163, 184, 0.3); }
.button--glass:hover { background: rgba(24, 38, 53, 0.95); }
.button--large { min-height: 56px; padding: 0 var(--space-xl); font-size: var(--text-md); }
.button svg { width: 18px; height: 18px; }
```

```html
<div class="backdrop" aria-hidden="true">
    <div class="backdrop__glow backdrop__glow--teal"></div>
    <div class="backdrop__glow backdrop__glow--coral"></div>
    <div class="backdrop__glow backdrop__glow--cyan"></div>
    <svg class="backdrop__circuit">
      <defs>
        <pattern id="circuit" width="320" height="320" patternUnits="userSpaceOnUse">
          <path d="M20 0V80L60 120V220" fill="none" stroke="#2dd4bf" />
          <circle cx="60" cy="220" r="3" fill="#2dd4bf" />
          <path d="M180 320V240L230 190V90L270 50" fill="none" stroke="#fb923c" />
          <circle cx="270" cy="50" r="3" fill="#fb923c" />
          <path d="M0 160H90L120 130H160" fill="none" stroke="#22d3ee" stroke-width="0.8" />
          <circle cx="160" cy="130" r="2.5" fill="#f6c978" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#circuit)" />
    </svg>
  </div>
```

## 3. Hero

```css
/* ---------- hero ---------- */
.hero { position: relative; min-height: calc(100svh - 64px); display: grid; place-items: center; text-align: center; overflow: hidden; isolation: isolate; }
.hero__film { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: -2; opacity: 1; filter: saturate(1.15) contrast(1.05); }
.hero__veil { position: absolute; inset: 0; z-index: -1; background: radial-gradient(ellipse 60% 55% at 50% 48%, rgba(6, 11, 16, 0.72), rgba(6, 11, 16, 0.25) 75%), linear-gradient(180deg, rgba(6, 11, 16, 0.35), rgba(6, 11, 16, 0) 18%, rgba(6, 11, 16, 0) 72%, var(--color-paper)); }
.hero__inner { display: grid; justify-items: center; gap: var(--space-lg); padding: var(--space-3xl) var(--gutter); max-width: 62rem; }
.badge { display: inline-flex; align-items: center; gap: var(--space-xs); padding: 6px 14px; border-radius: var(--radius-pill); font-size: var(--text-xs); font-weight: 600; color: #99f6e4; background: rgba(16, 28, 39, 0.9); border: 1px solid rgba(45, 212, 191, 0.32); }
.badge__dot { width: 8px; height: 8px; border-radius: 50%; background: var(--color-teal); box-shadow: 0 0 0 0 rgba(45, 212, 191, 0.6); animation: ping 2s var(--ease-out) infinite; }
@keyframes ping { 70% { box-shadow: 0 0 0 9px rgba(45, 212, 191, 0); } 100% { box-shadow: 0 0 0 0 rgba(45, 212, 191, 0); } }
.hero__head { font-size: var(--text-display); line-height: 1.02; letter-spacing: var(--tracking-display); font-weight: 400; }
.hero__lede { font-size: var(--text-lead); color: var(--color-ink-2); max-width: 40ch; }
.hero__actions { display: flex; flex-wrap: wrap; justify-content: center; gap: var(--space-sm); }
.hero__facts { display: flex; flex-wrap: wrap; justify-content: center; gap: var(--space-xs) var(--space-lg); margin: 0; padding: 0; list-style: none; font-size: var(--text-sm); color: var(--color-muted); }
.hero__facts strong { color: var(--color-ink); font-variant-numeric: tabular-nums; }
.cue { display: grid; justify-items: center; gap: var(--space-2xs); margin-top: var(--space-md); font-family: var(--font-mono); font-size: 0.6875rem; letter-spacing: 0.12em; text-transform: uppercase; color: rgba(153, 246, 228, 0.8); text-decoration: none; animation: float 3.5s ease-in-out infinite; }
.cue svg { width: 20px; height: 20px; color: var(--color-teal); }
@keyframes float { 50% { transform: translateY(-6px); } }
```

## 4. Assembly: steps, track, Android phone, layers, drawn app screens

```css
/* ---------- assembly: the narrative scrolls on the left, the phone stays and builds itself on the right ---------- */
.assembly { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: var(--space-2xl); align-items: start; padding-block: var(--space-2xl) var(--section-gap-s); }
.assembly__track { position: sticky; top: 76px; z-index: 2; padding: var(--space-sm) var(--space-md); margin-bottom: var(--space-lg); }
.track__row { display: flex; justify-content: space-between; font-family: var(--font-mono); font-size: 0.6875rem; color: var(--color-muted); margin-bottom: var(--space-xs); }
.track__row b { color: var(--color-teal); font-weight: 400; }
.track__bar { height: 6px; border-radius: 6px; background: rgba(30, 41, 59, 0.9); overflow: hidden; margin-bottom: var(--space-sm); }
.track__fill { height: 100%; width: 20%; background: var(--gradient-beam); border-radius: 6px; transition: width var(--dur-long) var(--ease-out); }
.track__pills { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; }
.pill { padding: 6px 2px; border-radius: 9px; font-size: 0.6875rem; font-weight: 600; color: var(--color-muted); background: rgba(15, 23, 32, 0.8); border: 1px solid rgba(51, 65, 85, 0.8); cursor: pointer; transition: all var(--dur-short) var(--ease-out); }
.pill:hover { color: var(--color-ink); }
.pill[aria-current="step"] { color: #99f6e4; background: rgba(45, 212, 191, 0.16); border-color: rgba(45, 212, 191, 0.5); }
.steps { display: grid; gap: 34vh; padding-bottom: 30vh; }
.step { padding: var(--space-xl); opacity: 0.35; transform: translateY(10px); transition: opacity var(--dur-long) var(--ease-out), transform var(--dur-long) var(--ease-out), border-color var(--dur-long); }
.step.is-active { opacity: 1; transform: none; border-color: rgba(45, 212, 191, 0.45); }
.step h2 { font-size: var(--text-2xl); line-height: 1.12; font-weight: 400; margin: var(--space-xs) 0 var(--space-sm); }
.step p { color: var(--color-ink-2); }
.step p + p { margin-top: var(--space-sm); }
.step .eyebrow--amber { color: var(--color-amber); }
.step .eyebrow--coral { color: var(--color-coral); }
.step .eyebrow--cyan { color: var(--color-cyan); }
.step strong { color: var(--color-ink); }

.assembly__phone { position: sticky; top: 80px; height: calc(100svh - 110px); display: grid; place-items: center; }
.device {
  --w: min(330px, calc((100svh - 160px) * 0.47)); position: relative; width: var(--w); aspect-ratio: 9 / 19.2; border-radius: calc(var(--w) * 0.14);
  background: #0a0f15; padding: calc(var(--w) * 0.03);
  box-shadow: 0 0 0 2px #2b3442, 0 0 0 5px #10151c, 0 30px 70px -15px rgba(0, 0, 0, 0.9), 0 0 70px -10px rgba(45, 212, 191, 0.25);
}
.device__screen { position: relative; width: 100%; height: 100%; border-radius: calc(var(--w) * 0.115); overflow: hidden; background: #000; }
.device__hole { position: absolute; top: 1.6%; left: 50%; width: 3.6%; aspect-ratio: 1; translate: -50% 0; border-radius: 50%; background: #05070a; box-shadow: 0 0 0 2px #121820; z-index: 9; }
.device__button { position: absolute; right: -7px; width: 4px; border-radius: 0 3px 3px 0; background: #2b3442; }
.device__button--power { top: 24%; height: 9%; }
.device__button--volume { top: 37%; height: 14%; }
.layer { position: absolute; inset: 0; opacity: 0; transform: translateY(24px) scale(0.97); transition: opacity 0.6s var(--ease-out), transform 0.6s var(--ease-out); }
.layer.is-on { opacity: 1; transform: none; }
.layer img { width: 100%; height: 100%; object-fit: cover; }
.layer--board img { object-fit: cover; }
.layer__tag { position: absolute; left: 8%; right: 8%; padding: 8px 10px; border-radius: 12px; font-size: 0.6875rem; line-height: 1.35; color: var(--color-ink); background: rgba(6, 11, 16, 0.86); border: 1px solid rgba(246, 201, 120, 0.5); }
.layer__tag b { color: var(--color-amber); font-weight: 600; }
.layer__tag--top { top: 30%; }
.layer__tag--bottom { bottom: 14%; border-color: rgba(45, 212, 191, 0.5); }
.layer__tag--bottom b { color: var(--color-teal); }

/* screens drawn in HTML, in the app's own look: black, Android green */
.app { position: absolute; inset: 0; display: flex; flex-direction: column; background: #000; color: #e8eaed; font-family: Roboto, var(--font-body); font-size: 11px; }
.app__status { display: flex; justify-content: space-between; padding: 8% 7% 2%; font-size: 10px; color: #cfd8dc; }
.app__bar { display: flex; align-items: center; gap: 8px; padding: 3% 6%; font-size: 13px; font-weight: 600; border-bottom: 1px solid #1c1f24; }
.app__bar img { width: 22px; height: 22px; border-radius: 50%; }
.app__chip { margin-left: auto; padding: 2px 8px; border-radius: 99px; font-size: 9px; font-weight: 600; color: var(--color-app); background: rgba(61, 220, 132, 0.14); }
.app__body { flex: 1; padding: 5% 5%; display: grid; align-content: start; gap: 10px; overflow: hidden; }
.app__card { padding: 10px 11px; border-radius: 14px; background: #121418; border: 1px solid #1f2329; }
.app__card h4 { margin: 0 0 6px; font-size: 11px; font-weight: 600; color: #fff; }
.app__muted { color: #9aa0a6; font-size: 9.5px; }
.app__row { display: flex; justify-content: space-between; align-items: center; padding: 4px 0; font-size: 10px; }
.app__row + .app__row { border-top: 1px solid #1c1f24; }
.app__dot { width: 7px; height: 7px; border-radius: 50%; background: var(--color-app); display: inline-block; margin-right: 6px; }
.app__dot--amber { background: var(--color-amber); }
.app__bars { display: grid; gap: 7px; }
.app__barrow { display: grid; grid-template-columns: 52px 1fr 34px; align-items: center; gap: 6px; font-size: 9.5px; }
.app__barrow span:last-child { text-align: right; font-variant-numeric: tabular-nums; color: #fff; }
.app__track { height: 8px; border-radius: 4px; background: #1c1f24; overflow: hidden; }
.app__fill { height: 100%; border-radius: 4px; background: var(--color-app); width: 0; transition: width 0.9s var(--ease-out) 0.2s; }
.layer.is-on .app__fill { width: var(--v); }
.app__big { font-size: 26px; font-weight: 700; color: #fff; font-variant-numeric: tabular-nums; }
.app__big small { font-size: 11px; font-weight: 500; color: #9aa0a6; margin-left: 4px; }
.app__nav { display: grid; grid-template-columns: repeat(3, 1fr); padding: 3% 4% 6%; background: #0e1013; border-top: 1px solid #1c1f24; text-align: center; font-size: 9.5px; color: #9aa0a6; }
.app__nav span.is-on { color: var(--color-app); font-weight: 600; }
```

```html
<section class="assembly container" id="how" aria-label="How Lighthouse works, step by step">
      <div class="assembly__story">
        <div class="assembly__track glass">
          <div class="track__row"><b data-stage-label>Stage 01 / 05 · Chip</b><span data-stage-percent>20%</span></div>
          <div class="track__bar"><div class="track__fill" data-stage-fill></div></div>
          <div class="track__pills">
            <button class="pill" type="button" data-goto="0" aria-current="step">1. Chip</button>
            <button class="pill" type="button" data-goto="1">2. Server</button>
            <button class="pill" type="button" data-goto="2">3. Chat</button>
            <button class="pill" type="button" data-goto="3">4. Speed</button>
            <button class="pill" type="button" data-goto="4">5. Mesh</button>
          </div>
        </div>
        <div class="steps">
          <article class="step glass" data-step="0" data-label="Chip">
            <p class="eyebrow">01 · The phone you already have</p>
            <h2>llama.cpp, compiled for this chip</h2>
            <p>Any 64-bit ARM Android phone, Android 9 or newer. GGUF models run on the CPU cores, on the fastest code path the chip has; a phone without dot-product instructions gets a generic one, so even a 4&nbsp;GB phone from 2020 takes part.</p>
            <p>A model may use at most 60% of the phone's memory, so Android does not stop the server for taking too much.</p>
          </article>
          <article class="step glass" data-step="1" data-label="Server">
            <p class="eyebrow eyebrow--cyan">02 · A door that speaks OpenAI</p>
            <h2>One tap, and the phone is a server</h2>
            <p>The Server tab opens port <span class="mono">8080</span> and announces <span class="mono">lighthouse.local</span> on the Wi‑Fi. Chat, completions, embeddings and model lists answer in the OpenAI format, so existing apps and agents work unchanged.</p>
            <p>A QR code opens the chat on another phone; an optional API key keeps strangers out.</p>
          </article>
          <article class="step glass" data-step="2" data-label="Chat">
            <p class="eyebrow eyebrow--amber">03 · Chat on the phone itself</p>
            <h2>One queue, and memory of the last chat</h2>
            <p>Requests wait their turn and stop when the client leaves. The shared start of a conversation stays in memory, so the second turn of a 740-token chat was read in <strong>0.14&nbsp;s instead of 2.7&nbsp;s</strong>.</p>
            <p>A small draft model can guess ahead; the app switches it off during an answer when it does not pay.</p>
          </article>
          <article class="step glass" data-step="3" data-label="Speed">
            <p class="eyebrow">04 · Measured, not promised</p>
            <h2>Answer speed is memory speed</h2>
            <p>Generating a token reads every weight once, so a phone answers at about its memory bandwidth divided by the model size. With Qwen2.5 3B four phones answered at <strong>3.3 to 11.6 tokens/s</strong>, five runs each.</p>
            <p>An older flagship chip beat a newer mid-range one by 1.9×.</p>
          </article>
          <article class="step glass" data-step="4" data-label="Mesh">
            <p class="eyebrow eyebrow--coral">05 · Phones together</p>
            <h2>A mesh of phones on one Wi‑Fi</h2>
            <p>Phones with the same mesh key find each other, sign every call and talk over TLS. Four phones sharing one queue served <strong>25.7 tokens/s against 7.9</strong> for one.</p>
            <p>A model too big for one phone can be split by layers across several. <a class="text-link" href="#mesh">How the mesh works</a></p>
          </article>
        </div>
      </div>

      <div class="assembly__phone">
        <figure class="device" aria-label="The Lighthouse app on an Android phone, changing with each step">
          <span class="device__button device__button--power" aria-hidden="true"></span>
          <span class="device__button device__button--volume" aria-hidden="true"></span>
          <div class="device__screen">
            <span class="device__hole" aria-hidden="true"></span>
            <div class="layer is-on" data-layer="0">
              <img src="./media/flat-chassis.webp" alt="The inside of a phone: the board that runs the model" width="533" height="938" />
              <p class="layer__tag layer__tag--top"><b>System on a chip</b> · its CPU cores run the model</p>
              <p class="layer__tag layer__tag--bottom"><b>Memory</b> · holds the weights and the kept chat</p>
            </div>
            <div class="layer" data-layer="1">
              <img src="./media/app-server.webp" alt="The Server tab: addresses on the Wi‑Fi and a QR code" width="540" height="1200" loading="lazy" />
            </div>
            <!-- … more layers, one per step … -->
```

```js
  // ---------- the phone that changes with each step ----------
  const steps = [...document.querySelectorAll('[data-step]')];
  const layers = [...document.querySelectorAll('[data-layer]')];
  const pills = [...document.querySelectorAll('[data-goto]')];
  const label = document.querySelector('[data-stage-label]');
  const percent = document.querySelector('[data-stage-percent]');
  const fill = document.querySelector('[data-stage-fill]');
  let current = -1;

  const show = (i) => {
    if (i === current) return;
    current = i;
    steps.forEach((s, k) => s.classList.toggle('is-active', k === i));
    layers.forEach((l, k) => l.classList.toggle('is-on', k === i));
    pills.forEach((p, k) => (k === i ? p.setAttribute('aria-current', 'step') : p.removeAttribute('aria-current')));
    const share = Math.round(((i + 1) / steps.length) * 100);
    if (label) label.textContent = `Stage 0${i + 1} / 0${steps.length} · ${steps[i].dataset.label}`;
    if (percent) percent.textContent = `${share}%`;
    if (fill) fill.style.width = `${share}%`;
  };

  const holder = document.querySelector('.assembly__phone');
  // on narrow screens the phone rides on top, so the reading line sits in the space below it
  const readingLine = () => {
    if (!holder || !matchMedia('(max-width: 56rem)').matches) return innerHeight * 0.55;
    const bottom = Math.max(0, holder.getBoundingClientRect().bottom);
    return bottom + (innerHeight - bottom) * 0.35;
  };

  if (steps.length) {
    // the step whose middle is nearest the reading line wins
    const pick = () => {
      const line = readingLine();
      let best = 0;
      if (holder && matchMedia('(max-width: 56rem)').matches) {
        // narrow: the last step whose top has passed the line, so its heading sits just under the phone
        steps.forEach((s, k) => { if (s.getBoundingClientRect().top <= line) best = k; });
      } else {
        let bestD = Infinity;
        steps.forEach((s, k) => {
          const r = s.getBoundingClientRect();
          const d = Math.abs(r.top + r.height / 2 - line);
          if (d < bestD) { bestD = d; best = k; }
        });
      }
      show(best);
    };
    let ticking = false;
    addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { ticking = false; pick(); });
    }, { passive: true });
    addEventListener('resize', pick);
    pick();
    pills.forEach((p) => p.addEventListener('click', () => {
      const target = steps[Number(p.dataset.goto)];
      const narrow = holder && matchMedia('(max-width: 56rem)').matches;
      const top = narrow
        ? target.getBoundingClientRect().top + scrollY - holder.offsetHeight - 76
        : target.getBoundingClientRect().top + scrollY - readingLine() + target.offsetHeight / 2;
      scrollTo({ top, behavior: still ? 'auto' : 'smooth' });
    }));
  }
```

## 5. Measured bars with a model toggle

```html
<div class="chart glass" data-reveal>
          <div class="chart__head">
            <h3>Answer speed, tokens per second</h3>
            <div class="segmented" role="group" aria-label="Model">
              <button type="button" data-model="15" aria-pressed="false">Qwen2.5 1.5B</button>
              <button type="button" data-model="3" aria-pressed="true">Qwen2.5 3B</button>
            </div>
          </div>
          <ol class="bars" data-bars>
            <li class="bar" data-v15="20.9" data-v3="11.6"><span class="bar__label">Phone D<small>Snapdragon 865 · 6 GB</small></span><span class="bar__track"><span class="bar__fill"></span></span><span class="bar__value">11.6</span></li>
            <li class="bar" data-v15="10.9" data-v3="6.2"><span class="bar__label">Phone A<small>Snapdragon 7s Gen 2 · 12 GB</small></span><span class="bar__track"><span class="bar__fill"></span></span><span class="bar__value">6.2</span></li>
            <li class="bar" data-v15="6.5" data-v3="3.28"><span class="bar__label">Phone C<small>Exynos 9611 · 4 GB</small></span><span class="bar__track"><span class="bar__fill"></span></span><span class="bar__value">3.3</span></li>
            <li class="bar" data-v15="6.0" data-v3="3.3"><span class="bar__label">Phone B<small>Snapdragon 750G · 6 GB</small></span><span class="bar__track"><span class="bar__fill"></span></span><span class="bar__value">3.3</span></li>
          </ol>
          <p class="chart__note">Q4_0 weights, CPU with four threads, 496-token prompt, mean of five runs. Phone A also ran the Wi‑Fi hotspot.</p>
        </div>
```

```css
/* ---------- measured ---------- */
.measured__grid { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: var(--space-lg); align-items: stretch; }
.chart { padding: var(--space-xl); display: grid; gap: var(--space-lg); }
.chart__head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: var(--space-sm); }
.chart__head h3 { font-family: var(--font-body); font-size: var(--text-lg); font-weight: 700; }
.segmented { display: inline-flex; padding: 4px; border-radius: 12px; background: rgba(8, 14, 21, 0.9); border: 1px solid var(--color-rule); }
.segmented button { padding: 6px 14px; border-radius: 9px; border: 0; background: transparent; color: var(--color-muted); font-size: var(--text-sm); font-weight: 600; cursor: pointer; }
.segmented button[aria-pressed="true"] { background: rgba(45, 212, 191, 0.18); color: #99f6e4; }
.bars { display: grid; gap: var(--space-md); margin: 0; padding: 0; list-style: none; }
.bar { display: grid; grid-template-columns: minmax(9rem, 13rem) 1fr 4.5rem; align-items: center; gap: var(--space-md); }
.bar__label { font-size: var(--text-sm); line-height: 1.3; }
.bar__label small { display: block; color: var(--color-muted); font-size: var(--text-xs); }
.bar__track { height: 14px; border-radius: 0 4px 4px 0; background: rgba(30, 41, 59, 0.55); }
.bar__fill { display: block; height: 100%; width: var(--v, 0%); border-radius: 0 4px 4px 0; background: var(--color-teal); transition: width 0.8s var(--ease-out); }
.bar__value { font-family: var(--font-mono); font-size: var(--text-sm); text-align: right; font-variant-numeric: tabular-nums; }
.chart__note { font-size: var(--text-xs); color: var(--color-muted); }
.tiles { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-lg); }
.tile { padding: var(--space-lg); display: grid; align-content: start; gap: var(--space-xs); }
.tile__value { font-family: var(--font-display); font-size: var(--text-3xl); line-height: 1; font-variant-numeric: tabular-nums; }
.tile__value .unit { font-family: var(--font-body); font-size: var(--text-sm); color: var(--color-teal); margin-left: 6px; }
.tile p:last-child { font-size: var(--text-sm); color: var(--color-ink-2); }
.tile--honest .tile__value .unit { color: var(--color-coral); }
```

```js
  // ---------- answer-speed bars: 1.5B or 3B ----------
  const bars = [...document.querySelectorAll('[data-bars] .bar')];
  const modelButtons = [...document.querySelectorAll('[data-model]')];
  const drawBars = (model) => {
    const key = model === '15' ? 'v15' : 'v3';
    const max = Math.max(...bars.map((b) => Number(b.dataset[key])));
    bars.forEach((b) => {
      const v = Number(b.dataset[key]);
      b.querySelector('.bar__fill').style.setProperty('--v', `${(v / max) * 100}%`);
      b.querySelector('.bar__value').textContent = v.toFixed(1);
    });
    modelButtons.forEach((m) => m.setAttribute('aria-pressed', String(m.dataset.model === model)));
  };
  if (bars.length) {
    modelButtons.forEach((m) => m.addEventListener('click', () => drawBars(m.dataset.model)));
    drawBars('3');
  }
```

## 6. Network diagram with two modes

```html
<div class="meshmap glass" data-meshmap data-mode="queue" data-reveal>
          <div class="segmented" role="group" aria-label="Mesh mode">
            <button type="button" data-mode="queue" aria-pressed="true">Queue sharing</button>
            <button type="button" data-mode="split" aria-pressed="false">Layer split</button>
          </div>
          <svg viewBox="0 0 640 380" role="img" aria-labelledby="meshmap-title">
            <title id="meshmap-title">Phone A is the entry; phones B, C and D are joined to it over the Wi‑Fi</title>
            <path id="l-b" class="link" d="M320 120 L120 280" />
            <path id="l-c" class="link" d="M320 120 L320 280" />
            <path id="l-d" class="link" d="M320 120 L520 280" />
            <g class="node node--entry"><rect x="230" y="36" width="180" height="84" rx="14" /><text x="320" y="64" text-anchor="middle">Phone A</text><text class="node__role" x="320" y="84" text-anchor="middle">ENTRY · 12 GB</text><text class="node__sub only-queue" x="320" y="104" text-anchor="middle">whole model</text><text class="node__sub only-split" x="320" y="104" text-anchor="middle">first layers</text></g>
            <g class="node"><rect x="30" y="280" width="180" height="72" rx="14" /><text x="120" y="308" text-anchor="middle">Phone B</text><text class="node__sub" x="120" y="330" text-anchor="middle"><tspan class="only-queue">6 GB · whole model</tspan><tspan class="only-split">6 GB · lends layers</tspan></text></g>
            <g class="node"><rect x="230" y="280" width="180" height="72" rx="14" /><text x="320" y="308" text-anchor="middle">Phone C</text><text class="node__sub" x="320" y="330" text-anchor="middle"><tspan class="only-queue">4 GB · whole model</tspan><tspan class="only-split">4 GB · lends layers</tspan></text></g>
            <g class="node"><rect x="430" y="280" width="180" height="72" rx="14" /><text x="520" y="308" text-anchor="middle">Phone D</text><text class="node__sub" x="520" y="330" text-anchor="middle"><tspan class="only-queue">6 GB · whole model</tspan><tspan class="only-split">6 GB · lends layers</tspan></text></g>
            <g class="only-queue">
              <circle class="packet" r="6"><animateMotion dur="2.6s" repeatCount="indefinite"><mpath href="#l-b" /></animateMotion></circle>
              <circle class="packet" r="6"><animateMotion dur="3.2s" repeatCount="indefinite" begin="0.6s"><mpath href="#l-c" /></animateMotion></circle>
              <circle class="packet" r="6"><animateMotion dur="1.6s" repeatCount="indefinite" begin="0.3s"><mpath href="#l-d" /></animateMotion></circle>
            </g>
            <g class="only-split">
              <circle class="packet packet--amber" r="6"><animateMotion dur="1.8s" repeatCount="indefinite" keyPoints="0;1;0" keyTimes="0;0.5;1" calcMode="linear"><mpath href="#l-b" /></animateMotion></circle>
              <circle class="packet packet--amber" r="6"><animateMotion dur="1.8s" repeatCount="indefinite" begin="0.6s" keyPoints="0;1;0" keyTimes="0;0.5;1" calcMode="linear"><mpath href="#l-c" /></animateMotion></circle>
              <circle class="packet packet--amber" r="6"><animateMotion dur="1.8s" repeatCount="indefinite" begin="1.2s" keyPoints="0;1;0" keyTimes="0;0.5;1" calcMode="linear"><mpath href="#l-d" /></animateMotion></circle>
            </g>
          </svg>
          <p class="meshmap__caption" data-mesh-caption>Each phone holds the whole model; a free phone takes the next request. Requests went 9, 8, 4 and 3 times to phones D, A, B and C, about in order of their speed.</p>
        </div>
```

```css
/* ---------- mesh ---------- */
.mesh__grid { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: var(--space-lg); align-items: stretch; }
.meshmap { padding: var(--space-lg); display: grid; gap: var(--space-md); }
.meshmap svg { width: 100%; height: auto; }
.node rect { fill: rgba(12, 19, 28, 0.95); stroke: rgba(148, 163, 184, 0.35); stroke-width: 1.5; transition: stroke var(--dur-long); }
.node text { fill: var(--color-ink); font-family: var(--font-body); font-size: 15px; }
.node .node__sub { fill: var(--color-muted); font-size: 11.5px; }
.node .node__role { fill: var(--color-amber); font-size: 11px; font-family: var(--font-mono); }
.node--entry rect { stroke: rgba(246, 201, 120, 0.7); }
.link { stroke: rgba(45, 212, 191, 0.45); stroke-width: 2; stroke-dasharray: 5 6; fill: none; }
.packet { fill: var(--color-teal); }
.packet--amber { fill: var(--color-amber); }
.meshmap[data-mode="split"] .only-queue, .meshmap[data-mode="queue"] .only-split { display: none; }
.meshmap__caption { font-size: var(--text-sm); color: var(--color-ink-2); min-height: 3em; }
.facts { padding: var(--space-lg); display: grid; gap: var(--space-md); align-content: start; }
.facts h3 { font-family: var(--font-body); font-size: var(--text-lg); font-weight: 700; }
.facts dl { margin: 0; display: grid; gap: var(--space-sm); }
.facts dl div { display: grid; grid-template-columns: 1fr auto; gap: var(--space-sm); padding-bottom: var(--space-sm); border-bottom: 1px solid var(--color-rule); }
.facts dt { font-size: var(--text-sm); color: var(--color-ink-2); }
.facts dd { margin: 0; font-family: var(--font-mono); font-size: var(--text-sm); color: var(--color-ink); text-align: right; }
.facts p { font-size: var(--text-sm); color: var(--color-ink-2); }
.mesh__security { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-lg); margin-top: var(--space-lg); }
.card { padding: var(--space-lg); }
.card h3 { font-family: var(--font-body); font-size: var(--text-md); font-weight: 700; margin-bottom: var(--space-xs); }
.card p { font-size: var(--text-sm); color: var(--color-ink-2); }
.card__icon { width: 36px; height: 36px; display: grid; place-items: center; border-radius: 10px; margin-bottom: var(--space-sm); background: rgba(45, 212, 191, 0.12); color: var(--color-teal); }
.card__icon svg { width: 20px; height: 20px; }
```

```js
  // ---------- mesh: queue sharing or layer split ----------
  const map = document.querySelector('[data-meshmap]');
  if (map) {
    const caption = map.querySelector('[data-mesh-caption]');
    const captions = {
      queue: 'Each phone holds the whole model; a free phone takes the next request. Requests went 9, 8, 4 and 3 times to phones D, A, B and C, about in order of their speed.',
      split: 'One model, cut by layers: the phones pool their memory, so a model too big for any one of them still runs. The roomiest phone goes last and takes the output layer.',
    };
    map.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => {
      const mode = b.dataset.mode;
      map.dataset.mode = mode;
      map.querySelectorAll('[data-mode]').forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
      caption.textContent = captions[mode];
    }));
  }
```

## 7. Terminal with copy

```css
/* ---------- API ---------- */
.api__grid { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: var(--space-lg); align-items: start; }
.terminal { overflow: hidden; }
.terminal__bar { display: flex; align-items: center; gap: 6px; padding: 10px 14px; border-bottom: 1px solid var(--color-rule); font-family: var(--font-mono); font-size: 0.6875rem; color: var(--color-muted); }
.terminal__bar i { width: 10px; height: 10px; border-radius: 50%; background: #334155; }
.terminal__bar i:nth-child(1) { background: rgba(251, 146, 60, 0.75); }
.terminal__bar i:nth-child(2) { background: rgba(246, 201, 120, 0.75); }
.terminal__bar i:nth-child(3) { background: rgba(45, 212, 191, 0.75); }
.terminal__bar span { margin-left: var(--space-xs); }
.terminal__copy { margin-left: auto; padding: 4px 10px; border-radius: 8px; border: 1px solid rgba(45, 212, 191, 0.4); background: rgba(45, 212, 191, 0.1); color: #99f6e4; font-size: 0.6875rem; cursor: pointer; }
.terminal pre { margin: 0; padding: var(--space-lg); overflow-x: auto; font-family: var(--font-mono); font-size: var(--text-sm); line-height: 1.6; color: #d1fae5; }
.endpoints { display: flex; flex-wrap: wrap; gap: var(--space-xs); margin: var(--space-md) 0 0; padding: 0; list-style: none; }
.endpoints li { padding: 4px 10px; border-radius: 8px; font-family: var(--font-mono); font-size: var(--text-xs); color: #99f6e4; background: rgba(45, 212, 191, 0.08); border: 1px solid rgba(45, 212, 191, 0.25); }
.shot { overflow: hidden; }
.shot img { width: 100%; }
.shot figcaption { padding: var(--space-sm) var(--space-md); font-size: var(--text-sm); color: var(--color-muted); }
.api__cards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-lg); margin-top: var(--space-lg); }
```

```js
  // ---------- copy the curl example ----------
  document.querySelectorAll('[data-copy]').forEach((btn) => btn.addEventListener('click', async () => {
    const text = document.getElementById(btn.dataset.copy).innerText;
    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = 'Copied';
    } catch {
      btn.textContent = 'Select and copy';
    }
    setTimeout(() => { btn.textContent = 'Copy'; }, 1800);
  }));
```

## 8. Demo recording in a phone frame

```css
/* ---------- demo recording ---------- */
.demo { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: var(--space-2xl); align-items: center; }
.demo__steps { margin: var(--space-lg) 0 0; padding: 0; list-style: none; display: grid; gap: var(--space-sm); }
.demo__steps li { padding: var(--space-sm) var(--space-md); border-left: 2px solid var(--color-teal); color: var(--color-ink-2); background: rgba(45, 212, 191, 0.05); border-radius: 0 10px 10px 0; }
.demo__steps b { color: var(--color-ink); }
.demo__frame { margin: 0 auto; width: min(100%, 320px); }
.demo__frame video { width: 100%; aspect-ratio: 9 / 20; object-fit: cover; border-radius: 34px; background: #000; box-shadow: 0 0 0 2px #2b3442, 0 0 0 6px #10151c, 0 30px 70px -15px rgba(0, 0, 0, 0.9), 0 0 60px -10px rgba(45, 212, 191, 0.3); }
.demo__frame figcaption { margin-top: var(--space-md); text-align: center; font-size: var(--text-xs); color: var(--color-muted); }
figure { margin: 0; }
```

Recording recipe (Android):

```bash
adb shell screenrecord --size 720x1600 --bit-rate 8000000 --time-limit 70 /sdcard/demo.mp4 &   # then drive with:
adb shell input tap X Y        # tabs, fields;  adb shell input text "Hello%sworld"
adb pull /sdcard/demo.mp4 demo-raw.mp4
# cut, speed up waits with a labelled chip overlay, cover private areas with a PNG card drawn in the app's style:
ffmpeg -i demo-raw.mp4 -i card.png -i chip4.png -filter_complex "[0:v]fps=30[v0];[v0][1:v]overlay=enable='lt(t,6.4)'[v1];[v1]split=2[a][b];[a]trim=0.3:18.8,setpts=PTS-STARTPTS[A];[b]trim=18.8:24.3,setpts=(PTS-STARTPTS)/4[B0];[B0][2:v]overlay[B];[A][B]concat=n=2:v=1[o]" -map "[o]" demo-master.mp4
ffmpeg -i demo-master.mp4 -vf scale=360:800 -crf 27 -an -movflags +faststart demo.mp4
ffmpeg -i demo-master.mp4 -vf "fps=12,scale=300:-1,split[s0][s1];[s0]palettegen=max_colors=96[p];[s1][p]paletteuse=dither=bayer" demo.gif
```

## 9. Reveals and films

```js
  // ---------- reveal once ----------
  const reveals = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !still) {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-seen'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -10%' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-seen'));
  }

  // ---------- films off screen pause, to spare the visitor's battery ----------
  const films = document.querySelectorAll('video');
  if (still) films.forEach((v) => { v.removeAttribute('autoplay'); v.pause(); });
  else if ('IntersectionObserver' in window) {
    const vo = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) e.target.play().catch(() => {}); else e.target.pause();
    }), { threshold: 0.05 });
    films.forEach((v) => vo.observe(v));
  }
```

