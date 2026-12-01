"""Gera offline.json: a lista do que o portal baixa para o aluno usar o BlocklyPy sem internet.
Rode na raiz do repositório depois de mudar qualquer arquivo do site:  python3 tools/gerar-offline.py"""
import os, json, hashlib

IGNORA_DIRS = {".git", "tools", ".github"}
IGNORA = {"README.md", ".nojekyll", "offline.json"}
PYODIDE = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/"
EXTERNOS = [PYODIDE + f for f in ("pyodide.js", "pyodide.asm.js", "pyodide.asm.wasm", "python_stdlib.zip", "pyodide-lock.json")]
COMPARTILHADOS = ["/disciplinas/aparencia.js", "/disciplinas/config.js", "/disciplinas/progresso-turma.js",
                  "/disciplinas/img/logo-hub.png", "/disciplinas/img/logo-hub-escuro.png", "/disciplinas/img/ifs-mark.png", "/disciplinas/img/hub-hero.webp"]

fs = []
for raiz, ds, arqs in os.walk("."):
    ds[:] = sorted(d for d in ds if d not in IGNORA_DIRS)
    for a in sorted(arqs):
        if a in IGNORA: continue
        fs.append(os.path.relpath(os.path.join(raiz, a), ".").replace(os.sep, "/"))
fs.sort()
h = hashlib.sha1()
for f in fs:
    h.update(f.encode()); h.update(open(f, "rb").read())
tam = sum(os.path.getsize(f) for f in fs)
out = {"versao": h.hexdigest()[:10], "bytes": tam, "arquivos": fs, "compartilhados": COMPARTILHADOS, "externos": EXTERNOS}
json.dump(out, open("offline.json", "w"), indent=1)
print(len(fs), "arquivos,", round(tam / 1048576, 2), "MB", out["versao"])
