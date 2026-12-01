/* util.js — utilitários globais (carregar primeiro) */
const R = String.raw;
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
/* texto simples com `código` e **negrito** */
const rich = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');

function el(tag, attrs, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === false || v == null) continue;
    if (k === 'class') e.className = v;
    else if (k === 'html') e.innerHTML = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v === true ? '' : v);
  }
  kids.flat(Infinity).forEach(c => {
    if (c == null || c === false) return;
    e.append(c.nodeType ? c : document.createTextNode(String(c)));
  });
  return e;
}

/* progresso e rascunhos salvos no navegador do aluno */
const Store = {
  KEY: 'pi_prog_v1', d: null,
  load() {
    if (this.d) return;
    try { this.d = JSON.parse(localStorage.getItem(this.KEY) || '{}'); } catch (e) { this.d = {}; }
    this.d.i = this.d.i || {}; this.d.t = this.d.t || {};
  },
  save() { try { localStorage.setItem(this.KEY, JSON.stringify(this.d)); } catch (e) { /* modo privado */ } },
  item(k) { this.load(); return this.d.i[k]; },
  setItem(k, v) { this.load(); if (v == null) delete this.d.i[k]; else this.d.i[k] = v; this.save(); },
  text(k) { this.load(); return this.d.t[k] || ''; },
  setText(k, v) { this.load(); this.d.t[k] = v; this.save(); },
  reset() { this.d = { i: {}, t: {} }; this.save(); }
};
