"""Executa trabalhos (código + linhas de entrada) usando o mesmo harness do laboratório."""
import sys, json, importlib.util

spec = importlib.util.spec_from_file_location('harness', sys.argv[1])
h = importlib.util.module_from_spec(spec)
spec.loader.exec_module(h)
jobs = json.load(sys.stdin)
res = [json.loads(h._run_json(j['code'], json.dumps(j['lines']))) for j in jobs]
json.dump(res, sys.stdout)
