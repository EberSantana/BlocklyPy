// Teste de fumaça: carrega o site em jsdom (sem Pyodide/Blockly reais) e navega por todas as rotas.
const path = require('path'), fs = require('fs');
const root = path.resolve(__dirname, '..');
const { JSDOM } = require(path.resolve('/home/claude/work/node_modules/jsdom'));
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const errors = [];
const dom = new JSDOM(html, { runScripts: 'outside-only', url: 'http://localhost/', pretendToBeVisual: true });
const w = dom.window;
w.addEventListener('error', e => errors.push('window error: ' + e.message));
w.Worker = function () { this.postMessage = () => {}; this.terminate = () => {}; };
w.URL.createObjectURL = () => 'blob:x'; w.scrollTo = () => {};
w.matchMedia = w.matchMedia || (() => ({ matches: false, addListener() {}, addEventListener() {} }));
const srcs = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map(m => m[1]).filter(s => !/^https?:/.test(s) && !/vendor\//.test(s));
const bundle = srcs.map(s => fs.readFileSync(path.join(root, s), 'utf8')).join('\n;\n');
try { w.eval(bundle); } catch (e) { errors.push('bundle: ' + e.message + '\n' + (e.stack || '').split('\n').slice(0,4).join('\n')); }
w.dispatchEvent(new w.Event('DOMContentLoaded'));
const routes = ['#/', '#/mapa', '#/lab', '#/progresso'];
for (let m = 1; m <= 14; m++) for (const t of ['guia', 'caderno', 'flash', 'vf', 'quiz', 'pred', 'pbl', 'desafios']) routes.push(`#/m/${m}/${t}`);
let n = 0;
for (const r of routes) {
  try {
    w.location.hash = r;
    w.dispatchEvent(new w.HashChangeEvent('hashchange'));
    const main = w.document.querySelector('#main');
    if (!main || main.textContent.trim().length < 20) errors.push(r + ': página vazia');
    n++;
  } catch (e) { errors.push(r + ': ' + e.message); }
}
console.log(`${n} rotas visitadas; módulos carregados: ${(w.eval('window.MODULES').length)}`);
if (errors.length) { console.log('ERROS:\n' + errors.slice(0, 20).join('\n')); process.exit(1); }
console.log('✅ sem erros');
