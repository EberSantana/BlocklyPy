#!/usr/bin/env node
/* Verificador: node tools/verify.js
 * - confere contagens por aula (4 caderno, 10 flashcards, 12 V/F, 18 múltipla escolha, 6 previsões)
 * - executa cada "preveja a saída" e compara com a saída declarada
 * - executa a solução de cada desafio/PBL contra todos os testes e exemplos
 * Requer python3. */
const fs = require('fs'), path = require('path'), vm = require('vm'), cp = require('child_process'), os = require('os');
const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const files = ['js/util.js', ...fs.readdirSync(path.join(root, 'js/content')).filter(f => /^m\d+\.js$/.test(f)).sort().map(f => 'js/content/' + f)];
const sandbox = { window: {}, console };
vm.runInNewContext(files.map(read).join('\n;\n'), sandbox, { filename: 'bundle.js' });
const MODS = (sandbox.window.MODULES || []).sort((a, b) => a.id - b.id);

const lab = read('js/lab.js');
const m = lab.match(/const HARNESS = String\.raw`([\s\S]*?)`; \/\/ END_HARNESS/);
if (!m) { console.error('HARNESS não encontrado em lab.js'); process.exit(1); }
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pi-'));
fs.writeFileSync(path.join(tmp, 'harness.py'), m[1]);

const norm = s => String(s).replace(/\r/g, '').split('\n').map(l => l.replace(/\s+$/, '')).join('\n').replace(/\n+$/, '');
const toLines = s => { const a = String(s || '').replace(/\r/g, '').split('\n'); if (a.length && a[a.length - 1] === '') a.pop(); return a; };

const errors = [], jobs = [], meta = [];
const need = { caderno: 4, flash: 10, vf: 12, mc: 18, pred: 6 };
const ids = new Set();
MODS.forEach(mod => {
  if (ids.has(mod.id)) errors.push(`aula ${mod.id}: id repetido`); ids.add(mod.id);
  ['titulo', 'icone', 'tempo', 'saci', 'visual', 'resumo'].forEach(k => { if (!mod[k]) errors.push(`aula ${mod.id}: falta ${k}`); });
  Object.entries(need).forEach(([k, n]) => { if (!mod[k] || mod[k].length !== n) errors.push(`aula ${mod.id}: ${k} tem ${mod[k] ? mod[k].length : 0}, esperado ${n}`); });
  if (!mod.passos || mod.passos.length < 5) errors.push(`aula ${mod.id}: poucos passos`);
  if (!mod.objetivos || mod.objetivos.length < 3) errors.push(`aula ${mod.id}: poucos objetivos`);
  if (!mod.pbl || !mod.pbl.tests) errors.push(`aula ${mod.id}: sem PBL`);
  if (!mod.desafios || !mod.desafios.length) errors.push(`aula ${mod.id}: sem desafios`);
  (mod.mc || []).forEach((q, i) => {
    if (q.length < 4 || q[1].length !== 4 || !(q[2] >= 0 && q[2] < 4) || !q[3]) errors.push(`aula ${mod.id} mc[${i}] malformada`);
    if (new Set(q[1]).size !== 4) errors.push(`aula ${mod.id} mc[${i}] alternativas repetidas`);
  });
  (mod.vf || []).forEach((q, i) => { if (typeof q[1] !== 'boolean' || !q[2]) errors.push(`aula ${mod.id} vf[${i}] malformada`); });
  const counts = (mod.mc || []).reduce((a, q) => { a[q[2]]++; return a; }, [0, 0, 0, 0]);
  console.log(`aula ${mod.id}: gabarito MC por posição A/B/C/D = ${counts.join('/')}; V/F verdadeiros = ${(mod.vf || []).filter(q => q[1]).length}/12`);
  (mod.passos || []).forEach((p, i) => { if (p.code) { jobs.push({ code: p.code, lines: toLines(p.stdin) }); meta.push({ kind: 'passo', where: `aula ${mod.id} passo ${i + 1}`, noerr: true }); } });
  (mod.pred || []).forEach((p, i) => { jobs.push({ code: p.code, lines: toLines(p.stdin) }); meta.push({ kind: 'pred', where: `aula ${mod.id} pred ${i + 1}`, exp: p.out }); });
  const chals = [...(mod.desafios || []).map((c, i) => [c, `desafio ${i + 1}`]), ...(mod.pbl ? [[mod.pbl, 'PBL']] : [])];
  chals.forEach(([c, nome]) => {
    (c.tests || []).forEach(([inp, exp], i) => { jobs.push({ code: c.solucao, lines: toLines(inp) }); meta.push({ kind: 'teste', where: `aula ${mod.id} ${nome} teste ${i + 1}`, exp }); });
    (c.exemplos || []).forEach(([inp, exp], i) => { jobs.push({ code: c.solucao, lines: toLines(inp) }); meta.push({ kind: 'exemplo', where: `aula ${mod.id} ${nome} exemplo ${i + 1}`, exp }); });
    if (c.starter === undefined) errors.push(`aula ${mod.id} ${nome}: sem starter`);
  });
});

const out = cp.spawnSync('python3', ['-I', path.join(__dirname, 'runner.py'), path.join(tmp, 'harness.py')], { input: JSON.stringify(jobs), encoding: 'utf8', maxBuffer: 1 << 26, cwd: tmp });
if (out.status !== 0) { console.error(out.stderr); process.exit(1); }
const res = JSON.parse(out.stdout);
res.forEach((r, i) => {
  const mt = meta[i];
  if (r.err) errors.push(`${mt.where}: erro ao executar → ${r.err.split('\n')[0]}`);
  else if (mt.exp !== undefined && norm(r.out) !== norm(mt.exp)) errors.push(`${mt.where}: esperado ${JSON.stringify(norm(mt.exp))} mas saiu ${JSON.stringify(norm(r.out))}`);
});
console.log(`\n${MODS.length} aulas · ${jobs.length} execuções verificadas`);
if (errors.length) { console.error('\n❌ ' + errors.length + ' problema(s):\n - ' + errors.join('\n - ')); process.exit(1); }
console.log('✅ tudo certo');
