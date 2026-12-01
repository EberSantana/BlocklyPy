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

  // pré-requisitos reais (usados ao selecionar um conceito)
  const REQ = { print: ['alg'], tipos: ['print'], arit: ['tipos'], var: ['arit'], in: ['var'], if: ['in', 'arit'], else: ['if'], elif: ['else'], log: ['elif'], for: ['in', 'if'], mod: ['arit', 'for'], brk: ['for', 'if'], ctl: ['for'], nest: ['ctl', 'print'], list: ['var', 'ctl'] };

  function mapa(root) {
    const NS = 'http://www.w3.org/2000/svg';
    const mk = (n, a) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); return e; };
    const byId = {}; NODES.forEach(n => { byId[n.id] = n; });
    const canvas = el('div', { class: 'maplanes' });
    const svg = mk('svg', { class: 'mapedges', 'aria-hidden': 'true' });
    const defs = mk('defs', {});
    [['mk-n', 'var(--muted)'], ['mk-p', '#0d9488'], ['mk-x', '#d97706']].forEach(([id, col]) => {
      const m = mk('marker', { id, viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' });
      m.append(mk('path', { d: 'M0 0 L10 5 L0 10 z', style: `fill:${col}` })); defs.append(m);
    });
    svg.append(defs); canvas.append(svg);
    const nodeEls = {}, seq = [], laneOf = {};
    GROUPS.forEach((g, gi) => {
      const ns = NODES.filter(n => n.m >= g.de && n.m <= g.ate);
      const lane = el('section', { class: 'lane', style: `--c:${g.cor}` }, el('h3', { class: 'lane-h' }, g.nome));
      ns.forEach((n, i) => {
        const b = el('button', { class: 'mnode', type: 'button', 'data-id': n.id, 'aria-label': `${n.t}, aula ${n.m}` }, el('span', { class: 'mn-a' }, 'Aula ' + n.m), el('span', { class: 'mn-t' }, n.t));
        b.addEventListener('click', () => select(n.id));
        nodeEls[n.id] = b; laneOf[n.id] = gi; lane.append(b);
        if (i > 0) seq.push([ns[i - 1].id, n.id]);
      });
      canvas.append(lane);
      const nx = NODES.filter(n => n.m >= (GROUPS[gi + 1] || {}).de && n.m <= (GROUPS[gi + 1] || {}).ate)[0];
      if (nx) seq.push([ns[ns.length - 1].id, nx.id]);
    });

    let sel = null;
    function path(a, b) {
      const o = canvas.getBoundingClientRect(), A = nodeEls[a].getBoundingClientRect(), B = nodeEls[b].getBoundingClientRect();
      const r = x => ({ l: x.left - o.left, r: x.right - o.left, t: x.top - o.top, b: x.bottom - o.top, cx: (x.left + x.right) / 2 - o.left, cy: (x.top + x.bottom) / 2 - o.top });
      const p = r(A), q = r(B), sameRow = Math.abs(p.cy - q.cy) < 12, sameCol = Math.abs(p.cx - q.cx) < 12;
      const adj = Math.abs(NODES.findIndex(n => n.id === a) - NODES.findIndex(n => n.id === b)) === 1;
      if (sameRow) {
        if (adj) { const lx = q.l > p.l; return `M${lx ? p.r : p.l} ${p.cy} L${lx ? q.l : q.r} ${q.cy}`; }
        const lift = 18; return `M${p.cx} ${p.t} C${p.cx} ${p.t - lift} ${q.cx} ${q.t - lift} ${q.cx} ${q.t}`;
      }
      const cross = laneOf[a] !== laneOf[b];
      if (sameCol && cross && adj) { const dn = q.t > p.t, x = p.l + 26; return `M${x} ${dn ? p.b : p.t} L${x} ${dn ? q.t : q.b}`; }
      if (sameCol) {
        if (adj) { const dn = q.t > p.t; return `M${p.cx} ${dn ? p.b : p.t} L${q.cx} ${dn ? q.t : q.b}`; }
        return `M${p.r} ${p.cy} C${p.r + 22} ${p.cy} ${q.r + 22} ${q.cy} ${q.r} ${q.cy}`;
      }
      const dn = q.t > p.t, y1 = dn ? p.b : p.t, y2 = dn ? q.t : q.b, k = (y2 - y1) * 0.55;
      return `M${p.cx} ${y1} C${p.cx} ${y1 + k} ${q.cx} ${y2 - k} ${q.cx} ${y2}`;
    }
    function draw() {
      const o = canvas.getBoundingClientRect();
      svg.setAttribute('width', o.width); svg.setAttribute('height', o.height); svg.setAttribute('viewBox', `0 0 ${o.width} ${o.height}`);
      [...svg.querySelectorAll('path.e')].forEach(p => p.remove());
      const add = (a, b, cls, mkr) => svg.append(mk('path', { class: 'e ' + cls, d: path(a, b), 'marker-end': `url(#${mkr})` }));
      seq.forEach(([a, b]) => add(a, b, 'seq' + (sel ? ' faint' : ''), 'mk-n'));
      if (sel) {
        (REQ[sel] || []).forEach(a => add(a, sel, 'pre', 'mk-p'));
        Object.keys(REQ).filter(k => REQ[k].includes(sel)).forEach(k => add(sel, k, 'nxt', 'mk-x'));
      }
    }
    const panel = el('aside', { class: 'card mappanel', 'aria-live': 'polite' });
    const hint = () => panel.replaceChildren(el('h3', {}, 'Como ler o mapa'),
      el('p', { class: 'muted' }, 'Cada faixa é um bloco do curso, na ordem em que você estuda (→ e ↓). Clique em um conceito para ver o que ele exige e o que ele destrava.'),
      el('div', { class: 'legend' }, el('span', {}, el('i', { class: 'dot', style: 'background:#0d9488' }), 'Antes, entenda'), el('span', {}, el('i', { class: 'dot', style: 'background:#d97706' }), 'Abre caminho para')));
    function chips(ids) { return el('div', { class: 'chips' }, ids.map(i => { const b = el('button', { class: 'chip', type: 'button' }, byId[i].t); b.addEventListener('click', () => select(i)); return b; })); }
    function select(id) {
      sel = sel === id ? null : id;
      const pre = sel ? REQ[sel] || [] : [], nxt = sel ? Object.keys(REQ).filter(k => REQ[k].includes(sel)) : [];
      NODES.forEach(n => { const e = nodeEls[n.id]; e.classList.toggle('sel', n.id === sel); e.classList.toggle('pre', pre.includes(n.id)); e.classList.toggle('nxt', nxt.includes(n.id)); e.classList.toggle('dim', !!sel && n.id !== sel && !pre.includes(n.id) && !nxt.includes(n.id)); });
      draw();
      if (!sel) return hint();
      const n = byId[sel];
      panel.replaceChildren(el('div', { class: 'row' }, el('h3', { style: 'margin:0;flex:1' }, n.t), el('span', { class: 'pill' }, `Aula ${n.m}`)), el('p', {}, n.d),
        pre.length ? el('div', {}, el('b', { class: 'tpre' }, 'Antes, entenda'), chips(pre)) : null,
        nxt.length ? el('div', {}, el('b', { class: 'tnxt' }, 'Abre caminho para'), chips(nxt)) : null,
        el('a', { class: 'btn primary', href: `#/m/${n.m}/guia` }, `Ir para a Aula ${n.m} →`));
    }
    hint();
    root.append(el('div', { class: 'stack' },
      el('div', { class: 'card' }, el('h2', {}, '🕸️ Mapa de conceitos'), el('p', { class: 'muted' }, 'Veja como as ideias do curso se encaixam: cada conceito se apoia nos anteriores.')),
      canvas, panel));
    requestAnimationFrame(draw);
    if (window.ResizeObserver) new ResizeObserver(draw).observe(canvas); else window.addEventListener('resize', draw);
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
