/* trilha.js — mapa de conceitos (rede interativa) e linha do tempo */
const Trilha = (() => {
  const GROUPS = [
    { id: 'fund', nome: 'Fundamentos (aulas 1–5)', cor: '#4f46e5', de: 1, ate: 5 },
    { id: 'dec', nome: 'Decisões (aulas 6–9)', cor: '#0d9488', de: 6, ate: 9 },
    { id: 'rep', nome: 'Repetições (aulas 10–13)', cor: '#d97706', de: 10, ate: 13 },
    { id: 'lst', nome: 'Listas (aula 14)', cor: '#db2777', de: 14, ate: 14 }
  ];
  const groupOf = n => GROUPS.find(g => n >= g.de && n <= g.ate);

  const NODES = [
    { id: 'alg', t: 'Algoritmo', m: 1, x: 90, y: 60, d: 'Sequência precisa de passos que transforma uma entrada em uma saída. Um programa é um algoritmo escrito numa linguagem.' },
    { id: 'print', t: 'print (saída)', m: 1, x: 260, y: 60, d: 'Comando que escreve na saída. Cada print gera uma linha: print("texto") ou print(123).' },
    { id: 'tipos', t: 'Tipos: int e str', m: 2, x: 430, y: 60, d: 'Número e texto são guardados de formas diferentes. 1234 é int; "1234" é str.' },
    { id: 'arit', t: 'Expressões', m: 3, x: 600, y: 60, d: 'Cálculos com + - * // ** e parênteses. A divisão inteira // descarta a parte fracionária.' },
    { id: 'var', t: 'Variáveis', m: 4, x: 260, y: 170, d: 'Caixas com nome que guardam um valor na memória. Podem ser atualizadas: pontos = pontos + 10.' },
    { id: 'in', t: 'input (entrada)', m: 5, x: 430, y: 170, d: 'int(input()) lê a próxima linha da entrada e converte para número.' },
    { id: 'if', t: 'if (se)', m: 6, x: 90, y: 290, d: 'Executa comandos somente se a condição for verdadeira. A condição vem de uma comparação.' },
    { id: 'else', t: 'if / else', m: 7, x: 260, y: 290, d: 'Escolhe entre dois caminhos: um para condição verdadeira, outro para falsa.' },
    { id: 'elif', t: 'elif (encadeado)', m: 8, x: 430, y: 290, d: 'Várias faixas na mesma variável: if / elif / else. Só um ramo é executado.' },
    { id: 'log', t: 'and, or', m: 9, x: 600, y: 290, d: 'Combinam condições: and exige todas verdadeiras; or exige pelo menos uma.' },
    { id: 'for', t: 'for + range', m: 10, x: 90, y: 410, d: 'Repete comandos um número definido de vezes. Padrão: ler dentro do laço e acumular/comparar.' },
    { id: 'mod', t: 'Resto (%) e par', m: 11, x: 260, y: 410, d: 'n % 2 == 0 diz se n é par. O resto da divisão resolve muitos problemas.' },
    { id: 'brk', t: 'break', m: 11, x: 430, y: 410, d: 'Interrompe o laço assim que a resposta é conhecida.' },
    { id: 'ctl', t: 'for com variável i', m: 12, x: 600, y: 410, d: 'range(1, N+1) dá à variável de controle os valores 1..N: contador e posição de graça.' },
    { id: 'nest', t: 'Laços aninhados', m: 13, x: 260, y: 520, d: 'Um laço dentro de outro: o de fora conta linhas; o de dentro, colunas. print(..., end="") continua na mesma linha.' },
    { id: 'list', t: 'Listas', m: 14, x: 600, y: 520, d: 'Guardam vários valores em sequência. lista = [] cria; lista.append(x) acrescenta no final.' }
  ];
  const EDGES = [['alg', 'print'], ['print', 'tipos'], ['tipos', 'arit'], ['arit', 'var'], ['print', 'var'], ['var', 'in'], ['in', 'if'], ['arit', 'if'], ['if', 'else'], ['else', 'elif'], ['elif', 'log'], ['if', 'log'], ['in', 'for'], ['if', 'for'], ['for', 'mod'], ['arit', 'mod'], ['mod', 'brk'], ['for', 'brk'], ['brk', 'ctl'], ['for', 'ctl'], ['ctl', 'nest'], ['print', 'nest'], ['ctl', 'list'], ['var', 'list']];

  function mapa(root, go) {
    const NS = 'http://www.w3.org/2000/svg';
    const mk = (n, a) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); return e; };
    const svg = mk('svg', { id: 'mapsvg', viewBox: '0 0 700 580', role: 'group', 'aria-label': 'Mapa de conceitos do curso' });
    const byId = {}; NODES.forEach(n => { byId[n.id] = n; });
    const edgeEls = EDGES.map(([a, b]) => {
      const A = byId[a], B = byId[b], p = mk('path', { class: 'edge', d: `M${A.x} ${A.y} C${A.x} ${(A.y + B.y) / 2} ${B.x} ${(A.y + B.y) / 2} ${B.x} ${B.y}` });
      svg.append(p); return { a, b, p };
    });
    const nodeEls = {};
    NODES.forEach(n => {
      const g = mk('g', { class: 'node', tabindex: 0, role: 'button', 'aria-label': `${n.t}, aula ${n.m}` });
      const c = mk('circle', { cx: n.x, cy: n.y, r: 34, stroke: groupOf(n.m).cor });
      const t1 = mk('text', { x: n.x, y: n.y - 2 }); t1.textContent = n.t.length > 13 ? n.t.split(' ')[0] : n.t;
      const t2 = mk('text', { x: n.x, y: n.y + 14 }); t2.textContent = n.t.length > 13 ? n.t.split(' ').slice(1).join(' ') : 'aula ' + n.m;
      g.append(c, t1, t2); svg.append(g); nodeEls[n.id] = g;
      const pick = () => select(n.id);
      g.addEventListener('click', pick);
      g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
    });
    const panel = el('aside', { class: 'card', 'aria-live': 'polite' }, el('h3', {}, 'Conceitos conectados'), el('p', { class: 'muted' }, 'Clique (ou use Tab + Enter) em um conceito para ver a explicação e quais ideias estão ligadas a ele. As linhas mostram “precisa de”.'));
    function select(id) {
      const n = byId[id]; const near = new Set([id]);
      edgeEls.forEach(e => { const hit = e.a === id || e.b === id; e.p.classList.toggle('hl', hit); if (hit) { near.add(e.a); near.add(e.b); } });
      NODES.forEach(x => { nodeEls[x.id].classList.toggle('dim', !near.has(x.id)); nodeEls[x.id].classList.toggle('sel', x.id === id); });
      const pre = EDGES.filter(e => e[1] === id).map(e => byId[e[0]].t), pos = EDGES.filter(e => e[0] === id).map(e => byId[e[1]].t);
      panel.replaceChildren(el('h3', {}, n.t), el('span', { class: 'pill' }, `Aula ${n.m}`), el('p', {}, n.d),
        pre.length ? el('p', {}, el('b', {}, 'Antes, entenda: '), pre.join(', ')) : null,
        pos.length ? el('p', {}, el('b', {}, 'Abre caminho para: '), pos.join(', ')) : null,
        el('a', { class: 'btn primary', href: `#/m/${n.m}/guia` }, `Ir para a Aula ${n.m} →`));
    }
    const legend = el('div', { class: 'legend' }, GROUPS.map(g => el('span', {}, el('i', { class: 'dot', style: `background:${g.cor}` }), g.nome)));
    root.append(el('div', { class: 'stack' },
      el('div', { class: 'card' }, el('h2', {}, '🕸️ Mapa de conceitos'), el('p', { class: 'muted' }, 'Veja como as ideias do curso se encaixam. Programar é construir: cada conceito se apoia nos anteriores.'), legend),
      el('div', { class: 'mapwrap' }, svg, panel)));
  }

  function timeline(root, MODS, pct) {
    GROUPS.forEach(g => {
      root.append(el('div', { class: 'tl-group' }, g.nome));
      const ol = el('ol', { class: 'timeline' });
      MODS.filter(m => m.id >= g.de && m.id <= g.ate).forEach(m => {
        const p = pct(m);
        ol.append(el('li', { class: p >= 80 ? 'done' : p > 0 ? 'doing' : '' },
          el('a', { href: `#/m/${m.id}/guia` }, el('span', { class: 'em' }, m.icone), el('span', { class: 'tt' }, el('b', {}, `Aula ${m.id} — ${m.titulo}`), el('br'), el('small', {}, `${m.tempo} · ${m.objetivos.length} objetivos`)), el('span', { class: 'pc' }, p + '%'))));
      });
      root.append(ol);
    });
    root.append(el('div', { class: 'tl-group' }, 'Prática livre'), el('ol', { class: 'timeline' }, el('li', {}, el('a', { href: '#/lab' }, el('span', { class: 'em' }, '🧪'), el('span', { class: 'tt' }, el('b', {}, 'Aula 15 — Laboratório Blockly/Python'), el('br'), el('small', {}, 'monte programas com blocos ou Python e rode testes')), el('span', { class: 'pc' }, '→')))));
  }
  return { mapa, timeline, GROUPS };
})();
