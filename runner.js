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

class _Enough(BaseException): pass

def _short(v, n=36):
    try: t = repr(v)
    except Exception: t = "?"
    return t if len(t) <= n else t[:n - 1] + "…"

def _view(v):
    if isinstance(v, (list, tuple)): return {"k": type(v).__name__, "id": id(v), "v": [_short(x, 16) for x in v[:12]], "n": len(v)}
    if isinstance(v, (set, frozenset)): return {"k": "set", "id": id(v), "v": [_short(x, 16) for x in list(v)[:12]], "n": len(v)}
    if isinstance(v, dict): return {"k": "dict", "id": id(v), "v": [[_short(a, 16), _short(b, 20)] for a, b in list(v.items())[:12]], "n": len(v)}
    if type(v).__module__ == "__main__": return {"k": type(v).__name__ + " 객체", "id": id(v), "v": [[a, _short(b, 20)] for a, b in list(vars(v).items())[:12]], "n": 0} if hasattr(v, "__dict__") else {"k": "", "v": _short(v)}
    return {"k": type(v).__name__, "v": _short(v)}

def _vars(d):
    skip = (type(sys), type(_short), type, type(len))
    return [[k, _view(v)] for k, v in list(d.items()) if not k.startswith(("_", ".")) and not isinstance(v, skip)][:12]

def _run(src, stdin, trace=False):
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
    full = False
    linecache.cache["main.py"] = (len(src), None, [l + "\n" for l in src.split("\n")], "main.py")
    steps = []
    def tracer(f, ev, arg):
        if f.f_code.co_filename != "main.py": return None
        if ev in ("line", "return") and not f.f_code.co_name.startswith("<") or ev == "line" and f.f_code.co_name == "<module>":
            if len(steps) >= 300: raise _Enough
            inside = f.f_code.co_name != "<module>"
            steps.append({"line": f.f_lineno, "out": out.size, "fn": f.f_code.co_name if inside else "", "g": _vars(g), "l": _vars(f.f_locals) if inside else [], "ret": _short(arg) if ev == "return" else None})
        return tracer
    with contextlib.redirect_stdout(out), contextlib.redirect_stderr(out):
        try:
            code = compile(src, "main.py", "exec")
            if trace: sys.settrace(tracer)
            try: exec(code, g)
            finally: sys.settrace(None)
        except (SystemExit, _Enough) as e: full = isinstance(e, _Enough)
        except BaseException as e:
            kind = type(e).__name__
            tb = e.__traceback__.tb_next
            while tb and tb.tb_frame.f_code.co_filename != "main.py": tb = tb.tb_next
            frames = [f for f in traceback.extract_tb(tb) if f.filename == "main.py"]
            err = "".join(traceback.format_list(frames) + list(traceback.TracebackException(type(e), e, e.__traceback__).format_exception_only())).rstrip()
    return json.dumps({"out": "".join(out.parts), "err": err, "kind": kind, "steps": steps, "full": full, "end": _vars(g) if trace else []})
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
    postMessage({id: data.id, res: data.jobs.map(j => JSON.parse(run(j.src, j.stdin || '', !!j.trace)))});
  };
}
