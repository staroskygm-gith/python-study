// 파이썬을 화면과 분리된 곳(Worker)에서 실행합니다. 무한 반복이면 통째로 종료할 수 있습니다.
const HARNESS = String.raw`
import sys, json, builtins, traceback, contextlib, linecache

class _Out:
    def __init__(self): self.parts, self.size = [], 0
    def write(self, s):
        self.size += len(s)
        if self.size > 20000: raise RuntimeError("출력이 너무 많아 멈췄어요")
        self.parts.append(s)
        return len(s)
    def flush(self): pass

def _run(src, stdin):
    out, lines = _Out(), iter(stdin.split("\n") if stdin else [])
    def ask(prompt=""):
        if echo: print(prompt, end="")
        try: v = next(lines)
        except StopIteration: raise EOFError("입력값이 부족해요") from None
        if echo: print(v)
        return v
    echo = not stdin.startswith("\0")
    if not echo: lines = iter(stdin[1:].split("\n"))
    g = {"__name__": "__main__", "__builtins__": {**vars(builtins), "input": ask}}
    err = kind = None
    linecache.cache["main.py"] = (len(src), None, [l + "\n" for l in src.split("\n")], "main.py")
    with contextlib.redirect_stdout(out), contextlib.redirect_stderr(out):
        try: exec(compile(src, "main.py", "exec"), g)
        except SystemExit: pass
        except BaseException as e:
            kind = type(e).__name__
            tb = e.__traceback__.tb_next
            while tb and tb.tb_frame.f_code.co_filename != "main.py": tb = tb.tb_next
            frames = [f for f in traceback.extract_tb(tb) if f.filename == "main.py"]
            err = "".join(traceback.format_list(frames) + traceback.format_exception_only(e)).rstrip()
    return json.dumps({"out": "".join(out.parts), "err": err, "kind": kind})
`;
if (typeof importScripts === 'function') {
  const CDN = 'https://cdn.jsdelivr.net/pyodide/v0.28.3/full/';
  const realFetch = self.fetch.bind(self);
  self.fetch = async (...a) => { // 가장 큰 파일을 받는 동안 진행 상황을 알립니다
    const r = await realFetch(...a);
    if (!String(a[0]?.url || a[0]).endsWith('.wasm') || !r.ok || !r.body) return r;
    let got = 0;
    const count = new TransformStream({transform(c, o) { got += c.length; postMessage({load: got}); o.enqueue(c); }});
    return new Response(r.body.pipeThrough(count), {headers: {'content-type': 'application/wasm'}});
  };
  const ready = (async () => {
    let last;
    for (const base of [new URL('pyodide/', self.location.href).href, CDN]) {
      try {
        importScripts(base + 'pyodide.js');
        const py = await loadPyodide({indexURL: base});
        py.runPython(HARNESS);
        postMessage({ready: true});
        return py.globals.get('_run');
      } catch (e) { last = e; }
    }
    postMessage({fail: String(last)});
    throw last;
  })();
  ready.catch(() => {});
  onmessage = async ({data}) => {
    const run = await ready;
    postMessage({id: data.id, res: data.jobs.map(j => JSON.parse(run(j.src, j.stdin || '')))});
  };
}
