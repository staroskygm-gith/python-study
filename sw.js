// 앱 파일을 모두 휴대폰에 저장해 인터넷 없이도 열리게 합니다.
// 앱 파일을 고쳐서 다시 올릴 때는 VERSION을 바꿔야 휴대폰에 새 내용이 내려갑니다.
const VERSION = 'v4', APP = 'pystudy-' + VERSION, FONT = 'pystudy-font';
const FILES = ['./', 'index.html', 'lessons.js', 'visuals.js', 'glossary.js', 'practice.js', 'guide.js', 'runner.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png',
  'pyodide/pyodide.js', 'pyodide/pyodide.asm.js', 'pyodide/pyodide.asm.wasm', 'pyodide/python_stdlib.zip', 'pyodide/pyodide-lock.json'];
addEventListener('install', e => { skipWaiting(); e.waitUntil(caches.open(APP).then(c => Promise.all(FILES.map(async f => {
  const old = f.startsWith('pyodide/') && await caches.match(f); // 큰 파이썬 파일은 이미 있으면 다시 받지 않습니다
  return old ? c.put(f, old) : c.add(new Request(f, {cache: 'reload'}));
})))); });
addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('pystudy-') && k !== APP && k !== FONT) await caches.delete(k);
  await clients.claim();
})()));
addEventListener('fetch', e => {
  const u = new URL(e.request.url), font = /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (e.request.method !== 'GET' || (u.origin !== location.origin && !font)) return;
  e.respondWith((async () => {
    const hit = await (await caches.open(font ? FONT : APP)).match(e.request, {ignoreSearch: !font});
    if (hit) return hit;
    const r = await fetch(e.request);
    if (font && (r.ok || r.type === 'opaque')) { const copy = r.clone(); e.waitUntil(caches.open(FONT).then(c => c.put(e.request, copy))); }
    return r;
  })());
});
