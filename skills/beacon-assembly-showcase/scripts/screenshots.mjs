// Takes the reference screenshots of the example site with headless Chrome over the DevTools Protocol.
// No dependencies: Node 22+ (global fetch + WebSocket) and an installed Chrome/Chromium/Edge.
// Usage: node scripts/screenshots.mjs example/index.html screenshots
//        CHROME="/path/to/chrome" node scripts/screenshots.mjs ...
import { spawn } from 'node:child_process';
import { writeFileSync, mkdtempSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const [,, htmlArg = 'example/index.html', outArg = 'screenshots'] = process.argv;
const htmlUrl = pathToFileURL(resolve(htmlArg)).href;
const outDir = resolve(outArg);
mkdirSync(outDir, { recursive: true });
const CHROME = process.env.CHROME || {
  win32: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  darwin: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
}[process.platform] || 'google-chrome';
const PORT = 9341;
const profile = mkdtempSync(join(tmpdir(), 'beacon-shots-'));
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
  '--hide-scrollbars', '--no-first-run', '--allow-file-access-from-files', '--autoplay-policy=no-user-gesture-required',
  'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let targets = [];
for (let i = 0; i < 50; i++) {
  try { targets = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(); if (targets.find((t) => t.type === 'page')) break; } catch { /* not up yet */ }
  await sleep(200);
}
const page = targets.find((t) => t.type === 'page');
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let id = 0; const pending = new Map();
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const run = async (expr) => (await send('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true })).result?.result?.value;

async function viewport(w, h, mobile = false) {
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: mobile ? 2 : 1, mobile });
}
async function load(reduce = false) {
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: reduce ? 'reduce' : 'no-preference' }] });
  await send('Page.navigate', { url: htmlUrl });
  await sleep(1800);
  await run(`await document.fonts.ready; document.documentElement.style.scrollBehavior='auto'; return 1`);
}
async function capture(name) {
  const { result } = await send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(join(outDir, name + '.png'), Buffer.from(result.data, 'base64'));
  console.log('saved', name);
}
// scroll so the element's top sits under the bar, run optional setup, wait for reveals, capture
async function at(name, sel, setup = '', wait = 1400, offset = 70) {
  await run(`const el=document.querySelector('${sel}'); window.scrollTo(0, el.getBoundingClientRect().top + scrollY - ${offset}); ${setup}; return 1`);
  await sleep(wait);
  await capture(name);
}
// put a story step on the reading line so the phone shows its layer
const step = (i) => `const s=document.querySelectorAll('[data-step]')[${i}]; const h=document.querySelector('.assembly__phone'); const narrow=matchMedia('(max-width: 56rem)').matches; window.scrollTo(0, narrow ? s.getBoundingClientRect().top+scrollY-h.offsetHeight-76 : s.getBoundingClientRect().top+scrollY-innerHeight*0.55+s.offsetHeight/2); dispatchEvent(new Event('scroll'));`;

await send('Page.enable');
await send('Runtime.enable');

// desktop 1440 x 900
await viewport(1440, 900);
await load();
await capture('01-hero');
await run(`${step(0)} return 1`); await sleep(1300); await capture('02-assembly-chip');
await run(`${step(1)} return 1`); await sleep(1300); await capture('03-assembly-server');
await run(`${step(3)} return 1`); await sleep(1500); await capture('04-assembly-speed');
await run(`${step(4)} return 1`); await sleep(1300); await capture('05-assembly-mesh');
await at('06-demo', '#demo');
await at('07-measured', '#measured');
await at('08-measured-1-5b', '#measured', `document.querySelector('[data-model="15"]').click()`);
await at('09-mesh-queue', '#mesh');
await at('10-mesh-split', '#mesh', `document.querySelector('[data-meshmap] [data-mode="split"]').click()`);
await at('11-api', '#api');
await at('12-atlas', '#atlas', `const p=document.querySelector('[data-atlas]'); const r=p.getBoundingClientRect(); setTimeout(()=>p.dispatchEvent(new PointerEvent('pointermove',{clientX:r.left+r.width*0.62,clientY:r.top+r.height*0.62,bubbles:true})),900)`, 1800);
await at('13-roadmap', '#road');
await at('14-paper', '#paper');
await at('15-download', '#download', '', 1600, 0);
await load(true);
await capture('16-reduced-motion');

// phone 390 x 844
await viewport(390, 844, true);
await load();
await capture('17-mobile-hero');
await run(`${step(2)} return 1`); await sleep(1400); await capture('18-mobile-assembly');
await at('19-mobile-measured', '.measured__grid', '', 1400, 80);
await at('20-mobile-mesh', '[data-meshmap]', '', 1400, 80);

ws.close();
chrome.kill();
