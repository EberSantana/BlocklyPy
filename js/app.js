/* app.js — interface, rotas, componentes de estudo e progresso */
(function () {
  'use strict';
  const MODS = (window.MODULES || []).slice().sort((a, b) => a.id - b.id);
  const byId = id => MODS.find(m => m.id === id);
  const main = $('#main'), side = $('#side');
  const TABS = [['guia', '📖 Guia'], ['caderno', '🗒️ Caderno'], ['flash', '🃏 Flashcards'], ['vf', '✅ V ou F'], ['quiz', '🎯 Quiz'], ['pred', '🔮 Preveja'], ['pbl', '🧩 PBL'], ['desafios', '💻 Desafios']];

  /* ---------- progresso ---------- */
  const keys = m => [...m.mc.map((_, i) => `${m.id}:mc:${i}`), ...m.vf.map((_, i) => `${m.id}:vf:${i}`), ...m.pred.map((_, i) => `${m.id}:pr:${i}`), ...m.caderno.map((_, i) => `${m.id}:cad:${i}`), ...m.desafios.map((_, i) => `${m.id}:des:${i}`), `${m.id}:pbl`];
  const doneN = m => keys(m).filter(k => Store.item(k)).length;
  const pct = m => Math.round(100 * doneN(m) / keys(m).length);
  const hits = (m, p, n) => Array.from({ length: n }, (_, i) => Store.item(`${m.id}:${p}:${i}`)).filter(x => x && x.ok).length;

  /* ---------- barra lateral ---------- */
  function renderSide(active) {
    side.replaceChildren();
    const L = (href, icon, title, sub, on, extra) => el('a', { href, class: on ? 'on' : '', 'aria-current': on ? 'page' : null },
      el('span', { class: 'n' + (extra && extra.done ? ' done' : '') }, icon), el('span', { class: 't' }, title, sub ? el('small', {}, sub) : null, extra && extra.p != null ? el('div', { class: 'mini' }, el('i', { style: `width:${extra.p}%` })) : null));
    side.append(el('h5', {}, 'Geral'),
      L('#/', '🏠', 'Início e trilha', 'visão geral do curso', active === 'home'),
      L('#/mapa', '🕸️', 'Mapa de conceitos', 'como as ideias se ligam', active === 'mapa'),
      L('#/lab', '🧪', 'Laboratório', 'Blockly + Python', active === 'lab'),
      L('#/progresso', '📊', 'Meu progresso', 'relatório para o professor', active === 'prog'),
      el('h5', {}, 'Aulas'));
    MODS.forEach(m => { const p = pct(m); side.append(L(`#/m/${m.id}/guia`, p >= 100 ? '✓' : String(m.id), m.titulo, `${p}% concluído`, active === 'm' + m.id, { p, done: p >= 100 })); });
    side.classList.remove('open');
  }

  /* ---------- componentes ---------- */
  const intro = (t, d) => el('div', { class: 'card' }, el('h3', {}, t), el('p', { class: 'muted', style: 'margin:0' }, d));
  const codeBlock = txt => el('pre', { class: 'code' }, el('code', { style: 'background:none;padding:0' }, txt));
  const copyBtn = txt => el('button', { class: 'btn sm', type: 'button', onclick: e => { (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => { e.target.textContent = '✔ Copiado'; }).catch(() => { e.target.textContent = 'Selecione e copie'; }); } }, '📋 Copiar');
  const goLab = (code, stdin) => { Lab.pending = { code, stdin: stdin || '' }; location.hash = '#/lab'; };

  function visualBox(key) {
    const v = key && Visuals.get(key); if (!v) return null;
    return el('figure', { class: 'vis', style: 'margin:0' }, el('div', { html: v.svg }), el('figcaption', {}, '🖼️ ' + v.cap));
  }

  /* ---------- GUIA ---------- */
  function guiaTab(m) {
    const w = el('div', { class: 'stack' });
    const R1 = (n, t, href, d) => el('a', { href }, el('b', {}, `${n}. ${t}`), d);
    w.append(el('div', { class: 'card' }, el('h3', {}, '🧭 Roteiro desta aula (siga na ordem)'), el('div', { class: 'roteiro' },
      el('a', { href: m.saci, target: '_blank', rel: 'noopener' }, el('b', {}, '1. Assista à aula'), 'Vídeo e revisão no ambiente Saci (abre em nova aba) ↗'),
      R1(2, 'Leia o Guia', `#/m/${m.id}/guia`, 'e rode cada exemplo você mesmo'),
      R1(3, 'Caderno', `#/m/${m.id}/caderno`, 'resolva no papel, depois confira'),
      R1(4, 'Flashcards', `#/m/${m.id}/flash`, 'fixe o vocabulário'),
      R1(5, 'V ou F + Quiz', `#/m/${m.id}/vf`, 'teste o que entendeu'),
      R1(6, 'Preveja a saída', `#/m/${m.id}/pred`, 'leia código como o computador'),
      R1(7, 'PBL e Desafios', `#/m/${m.id}/pbl`, 'resolva problemas de verdade'))));
    w.append(el('div', { class: 'grid2' },
      el('div', { class: 'card' }, el('h3', {}, '🎯 O que você vai aprender'), el('ul', { class: 'goals' }, m.objetivos.map(o => el('li', {}, o)))),
      visualBox(m.visual) || el('div')));
    w.append(el('div', { class: 'card', html: m.resumo }));
    m.passos.forEach((p, i) => {
      const out = el('div', { class: 'out', hidden: true });
      const card = el('div', { class: 'card pass' }, el('div', { class: 'num' }, i + 1),
        el('div', {}, el('h3', {}, p.t), el('div', { html: p.h }),
          p.code ? [codeBlock(p.code), p.stdin ? el('p', { class: 'muted', style: 'margin:6px 0 0' }, 'Entrada usada: ', el('code', {}, p.stdin.replace(/\n/g, ' ⏎ '))) : null,
            el('div', { class: 'row', style: 'margin-top:10px' },
              el('button', { class: 'btn primary sm', type: 'button', onclick: async () => { out.hidden = false; out.className = 'out'; out.textContent = '⏳ Executando…'; const r = await Lab.run(p.code, p.stdin || ''); out.textContent = r.err ? r.err : (r.out || '(nada impresso)'); if (r.err) out.className = 'out err'; } }, '▶ Executar aqui'),
              el('button', { class: 'btn sm', type: 'button', onclick: () => goLab(p.code, p.stdin) }, '🧪 Abrir no laboratório'), copyBtn(p.code)), out] : null,
          p.nota ? el('div', { class: 'tip', html: '💡 ' + p.nota }) : null));
      w.append(card);
    });
    if (m.erros && m.erros.length) {
      w.append(el('div', { class: 'card' }, el('h3', {}, '⚠️ Erros comuns (e como evitar)'),
        el('table', { class: 't' }, el('thead', {}, el('tr', {}, el('th', {}, 'O que acontece'), el('th', {}, 'Como corrigir'))),
          el('tbody', {}, m.erros.map(e => el('tr', {}, el('td', { html: e[0] }), el('td', { html: e[1] })))))));
    }
    w.append(el('div', { class: 'warnbox', html: `📌 Esta aula é baseada na <a href="${m.saci}" target="_blank" rel="noopener">Aula ${m.id} do curso Saci/Unicamp</a>. Os textos, as questões e os exercícios deste ambiente foram reescritos para estudo; consulte a aula original para o material oficial.` }));
    return w;
  }

  /* ---------- CADERNO ---------- */
  function cadernoTab(m) {
    const w = el('div', { class: 'stack' }, intro('🗒️ Atividades para o caderno', 'Resolva cada atividade no papel (ou escreva abaixo). A resposta modelo só é liberada depois que você tentar.'));
    m.caderno.forEach((a, i) => {
      const key = `${m.id}:cad:${i}`, saved = Store.item(key);
      const ta = el('textarea', { rows: 4, placeholder: 'Escreva aqui sua resposta (ou marque que resolveu no caderno)…', 'aria-label': 'Sua resposta' }); ta.value = Store.text(key);
      const chk = el('input', { type: 'checkbox', id: key + 'c' });
      const btn = el('button', { class: 'btn primary', type: 'button', disabled: true }, '👁 Ver resposta modelo');
      const ans = el('div', { class: 'fb ok', hidden: !saved }, el('b', {}, 'Resposta modelo: '), el('span', { html: a.a }));
      const upd = () => { btn.disabled = !(chk.checked || ta.value.trim().length >= 12); };
      ta.addEventListener('input', () => { Store.setText(key, ta.value); upd(); }); chk.addEventListener('change', upd);
      btn.addEventListener('click', () => { ans.hidden = false; Store.setItem(key, { ok: true }); renderSide('m' + m.id); });
      upd(); if (saved) { chk.checked = true; upd(); }
      w.append(el('article', { class: 'card q' }, el('h4', {}, `Atividade ${i + 1}. `, el('span', { html: a.q })), ta,
        el('div', { class: 'row', style: 'margin:8px 0' }, el('label', {}, chk, ' Resolvi no caderno'), btn), ans));
    });
    return w;
  }

  /* ---------- FLASHCARDS ---------- */
  function flashTab(m) {
    let i = 0, flip = false;
    const box = el('div', {}), stat = el('div', { class: 'card qbar' });
    const known = () => m.flash.filter((_, k) => { const s = Store.item(`${m.id}:fl:${k}`); return s && s.ok; }).length;
    function draw() {
      const c = m.flash[i], s = Store.item(`${m.id}:fl:${i}`);
      stat.replaceChildren(el('span', { class: 'score' }, `🃏 Cartão ${i + 1} de ${m.flash.length}`), el('span', { class: 'muted' }, `${known()} dominados`), s ? el('span', { class: 'pill ' + (s.ok ? 'ok' : 'warn') }, s.ok ? 'dominado' : 'revisar') : null);
      const card = el('div', { class: 'fc' + (flip ? ' flip' : ''), role: 'button', tabindex: 0, 'aria-label': 'Virar cartão' },
        el('div', { class: 'face front' }, el('div', { html: rich(c[0]) })), el('div', { class: 'face back' }, el('div', { html: rich(c[1]) })));
      const toggle = () => { flip = !flip; card.classList.toggle('flip', flip); acts.hidden = !flip; };
      card.addEventListener('click', toggle); card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
      const mark = ok => { Store.setItem(`${m.id}:fl:${i}`, { ok }); next(); };
      const next = () => { i = (i + 1) % m.flash.length; flip = false; draw(); };
      const acts = el('div', { class: 'row', style: 'justify-content:center;margin-top:14px', hidden: !flip },
        el('button', { class: 'btn', type: 'button', onclick: () => mark(false) }, '↻ Preciso revisar'), el('button', { class: 'btn primary', type: 'button', onclick: () => mark(true) }, '✓ Sabia!'));
      box.replaceChildren(el('div', { class: 'fc-wrap' }, card), el('p', { class: 'muted', style: 'text-align:center' }, 'Leia a frente, pense na resposta e só então clique no cartão para virar.'), acts,
        el('div', { class: 'row', style: 'justify-content:center;margin-top:8px' }, el('button', { class: 'btn sm', type: 'button', onclick: () => { i = (i - 1 + m.flash.length) % m.flash.length; flip = false; draw(); } }, '← Anterior'), el('button', { class: 'btn sm', type: 'button', onclick: next }, 'Pular →')));
    }
    draw();
    return el('div', { class: 'stack' }, intro('🃏 Flashcards', 'Revisão espaçada simples: marque “Sabia!” ou “Preciso revisar”. Repita até dominar todos.'), stat, box);
  }

  /* ---------- QUIZ (múltipla escolha) ---------- */
  function quizTab(m) {
    const w = el('div', { class: 'stack' }), bar = el('div', { class: 'card qbar' });
    const upd = () => { const ans = m.mc.filter((_, i) => Store.item(`${m.id}:mc:${i}`)).length; bar.replaceChildren(el('span', { class: 'score' }, `🎯 ${hits(m, 'mc', m.mc.length)}/${m.mc.length} acertos`), el('span', { class: 'muted' }, `${ans} respondidas`), el('button', { class: 'btn sm', type: 'button', onclick: () => { m.mc.forEach((_, i) => Store.setItem(`${m.id}:mc:${i}`, null)); route(); } }, '↺ Refazer todo o quiz')); renderSide('m' + m.id); };
    w.append(intro('🎯 Quiz de múltipla escolha', `${m.mc.length} questões. Marque uma alternativa e clique em Responder: a explicação só aparece depois da sua tentativa.`), bar);
    m.mc.forEach((q, i) => {
      const key = `${m.id}:mc:${i}`, saved = Store.item(key), name = key;
      const card = el('article', { class: 'card q' }, el('h4', { html: `Q${i + 1}. ` + rich(q[0]) }));
      const opts = el('div', { class: 'opts', role: 'radiogroup' }), fb = el('div', { class: 'fb', hidden: true });
      /* ordem das alternativas embaralhada de forma estável (mesma ordem sempre para a mesma questão) */
      const order = [0, 1, 2, 3]; let seed = m.id * 131 + i * 17 + 7;
      for (let a = 3; a > 0; a--) { seed = (seed * 1103515245 + 12345) & 0x7fffffff; const b = seed % (a + 1); [order[a], order[b]] = [order[b], order[a]]; }
      const inputs = order.map(orig => { const inp = el('input', { type: 'radio', name, value: orig }); const lab = el('label', { class: 'opt' }, inp, el('span', { html: rich(q[1][orig]) })); opts.append(lab); return { inp, lab, orig }; });
      const btn = el('button', { class: 'btn primary', type: 'button' }, 'Responder');
      const show = sel => {
        const ok = sel === q[2];
        inputs.forEach(x => { x.inp.disabled = true; x.lab.classList.toggle('ok', x.orig === q[2]); x.lab.classList.toggle('no', x.orig === sel && !ok); if (x.orig === sel) x.inp.checked = true; });
        const letter = String.fromCharCode(65 + order.indexOf(q[2]));
        fb.hidden = false; fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.innerHTML = (ok ? '✅ <b>Correto!</b> ' : `❌ <b>Não foi dessa vez.</b> A resposta certa é a alternativa <b>${letter}</b>. `) + rich(q[3]);
        btn.hidden = true; retry.hidden = false;
      };
      const retry = el('button', { class: 'btn sm', type: 'button', hidden: true, onclick: () => { Store.setItem(key, null); route(); } }, '↺ Tentar de novo');
      btn.addEventListener('click', () => { const pick = inputs.find(x => x.inp.checked); if (!pick) { fb.hidden = false; fb.className = 'fb'; fb.textContent = 'Escolha uma alternativa antes de responder.'; return; } const s = pick.orig; Store.setItem(key, { ok: s === q[2], sel: s }); show(s); upd(); });
      card.append(opts, el('div', { class: 'row', style: 'margin-top:10px' }, btn, retry), fb);
      if (saved) show(saved.sel);
      w.append(card);
    });
    upd(); return w;
  }

  /* ---------- VERDADEIRO / FALSO com justificativa ---------- */
  function vfTab(m) {
    const w = el('div', { class: 'stack' }), bar = el('div', { class: 'card qbar' });
    const upd = () => { bar.replaceChildren(el('span', { class: 'score' }, `✅ ${hits(m, 'vf', m.vf.length)}/${m.vf.length} acertos`), el('span', { class: 'muted' }, 'Escolha V ou F, justifique com suas palavras e confira.'), el('button', { class: 'btn sm', type: 'button', onclick: () => { m.vf.forEach((_, i) => { Store.setItem(`${m.id}:vf:${i}`, null); Store.setText(`${m.id}:vf:${i}`, ''); }); route(); } }, '↺ Refazer')); renderSide('m' + m.id); };
    w.append(intro('✅ Verdadeiro ou Falso — com justificativa', 'Não vale só chutar: escreva o porquê. A justificativa do professor aparece depois que você conferir.'), bar);
    m.vf.forEach((q, i) => {
      const key = `${m.id}:vf:${i}`, saved = Store.item(key);
      let sel = saved ? saved.sel : null;
      const bV = el('button', { class: 'btn', type: 'button' }, 'Verdadeiro'), bF = el('button', { class: 'btn', type: 'button' }, 'Falso');
      const ta = el('textarea', { rows: 2, placeholder: 'Justifique: por que é verdadeiro ou falso?', 'aria-label': 'Justificativa' }); ta.value = Store.text(key);
      const go = el('button', { class: 'btn primary', type: 'button', disabled: true }, 'Conferir'), fb = el('div', { class: 'fb', hidden: true });
      const paint = () => { bV.classList.toggle('sel', sel === true); bF.classList.toggle('sel', sel === false); go.disabled = !(sel !== null && ta.value.trim().length >= 8) || !!Store.item(key); };
      bV.onclick = () => { if (!Store.item(key)) { sel = true; paint(); } }; bF.onclick = () => { if (!Store.item(key)) { sel = false; paint(); } };
      ta.addEventListener('input', () => { Store.setText(key, ta.value); paint(); });
      const reveal = () => { const ok = sel === q[1]; fb.hidden = false; fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.innerHTML = (ok ? '✅ <b>Você acertou!</b> ' : '❌ <b>Não foi dessa vez.</b> ') + `A afirmação é <b>${q[1] ? 'verdadeira' : 'falsa'}</b>. ` + rich(q[2]); ta.disabled = true; go.disabled = true; };
      go.addEventListener('click', () => { Store.setItem(key, { ok: sel === q[1], sel }); reveal(); upd(); });
      w.append(el('article', { class: 'card q' }, el('h4', { html: `${i + 1}. ` + rich(q[0]) }), el('div', { class: 'vfbtns' }, bV, bF), ta, el('div', { class: 'row', style: 'margin-top:8px' }, go), fb));
      paint(); if (saved) reveal();
    });
    upd(); return w;
  }

  /* ---------- PREVEJA A SAÍDA ---------- */
  function predTab(m) {
    const w = el('div', { class: 'stack' }), bar = el('div', { class: 'card qbar' });
    const upd = () => { bar.replaceChildren(el('span', { class: 'score' }, `🔮 ${hits(m, 'pr', m.pred.length)}/${m.pred.length} acertos`), el('button', { class: 'btn sm', type: 'button', onclick: () => { m.pred.forEach((_, i) => { Store.setItem(`${m.id}:pr:${i}`, null); Store.setText(`${m.id}:pr:${i}`, ''); }); route(); } }, '↺ Refazer')); renderSide('m' + m.id); };
    w.append(intro('🔮 Preveja a saída', 'Leia o código com a entrada indicada e escreva exatamente o que será impresso, linha por linha. Só depois confira — e, se quiser, rode no laboratório.'), bar);
    m.pred.forEach((p, i) => {
      const key = `${m.id}:pr:${i}`, saved = Store.item(key);
      const ta = el('textarea', { rows: 3, placeholder: 'O que o programa imprime? (uma linha por linha impressa)', 'aria-label': 'Sua previsão' }); ta.value = Store.text(key);
      const go = el('button', { class: 'btn primary', type: 'button' }, 'Conferir'), fb = el('div', { class: 'fb', hidden: true });
      const reveal = ok => { fb.hidden = false; fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.innerHTML = (ok ? '✅ <b>Acertou!</b>' : '❌ <b>Não foi dessa vez.</b>') + '<br>Saída correta:'; fb.append(codeBlock(p.out || '(nada)'), el('p', { html: rich(p.expl || '') }), el('button', { class: 'btn sm', type: 'button', onclick: () => goLab(p.code, p.stdin) }, '🧪 Rodar no laboratório')); ta.disabled = true; go.disabled = true; };
      go.addEventListener('click', () => { if (!ta.value.trim()) { fb.hidden = false; fb.className = 'fb'; fb.textContent = 'Escreva sua previsão antes de conferir.'; return; } const ok = Lab.same(ta.value, p.out); Store.setText(key, ta.value); Store.setItem(key, { ok }); reveal(ok); upd(); });
      w.append(el('article', { class: 'card q' }, el('h4', {}, `Previsão ${i + 1}`), codeBlock(p.code), p.stdin ? el('p', { class: 'muted', style: 'margin:8px 0 0' }, 'Entrada: ', el('code', {}, p.stdin.replace(/\n/g, ' ⏎ '))) : el('p', { class: 'muted', style: 'margin:8px 0 0' }, 'Sem entrada.'), el('div', { style: 'margin-top:10px' }, ta), el('div', { class: 'row', style: 'margin-top:8px' }, go), fb));
      if (saved) reveal(saved.ok);
    });
    upd(); return w;
  }

  /* ---------- DESAFIOS / PBL ---------- */
  function challengeCard(m, c, key, isPbl) {
    const card = el('article', { class: 'card chal' });
    const saved = Store.item(key);
    const first = (c.exemplos && c.exemplos[0]) || c.tests[0];
    const ed = Lab.codeBox(Store.text(key + ':code') || c.starter || '', 11);
    ed.addEventListener('input', () => Store.setText(key + ':code', ed.value));
    const inp = el('textarea', { class: 'io-in', rows: 3, 'aria-label': 'Entrada para executar' }); inp.value = first[0];
    const out = el('pre', { class: 'io-out', style: 'min-height:60px;max-height:200px' }, 'Saída aparece aqui.'), err = el('div', { class: 'errbox', hidden: true }), res = el('div', {});
    const attempts = () => Store.item(key + ':att') || 0;
    const sol = el('div', { hidden: true });
    const solBtn = el('button', { class: 'btn', type: 'button', onclick: () => { if (attempts() < 1) { res.prepend(el('div', { class: 'warnbox' }, 'Rode os testes pelo menos uma vez antes de ver a solução — tentar faz parte do aprendizado!')); return; } sol.hidden = !sol.hidden; } }, '👁 Ver solução comentada');
    sol.append(el('p', { class: 'muted' }, 'Existem várias formas corretas. Compare com a sua e entenda as diferenças:'), codeBlock(c.solucao), c.porque ? el('p', { html: c.porque }) : null);
    const hints = c.dicas || [];
    let hn = 0; const hbox = el('div', {});
    const hbtn = hints.length ? el('button', { class: 'btn', type: 'button', onclick: () => { if (hn < hints.length) { hbox.append(el('div', { class: 'tip', html: `💡 Dica ${hn + 1}: ` + rich(hints[hn]) })); hn++; if (hn >= hints.length) hbtn.disabled = true; } } }, '💡 Pedir uma dica') : null;
    const runBtn = el('button', { class: 'btn', type: 'button', onclick: async () => { out.textContent = '⏳ Executando…'; err.hidden = true; const r = await Lab.run(ed.value, inp.value); out.textContent = r.out || (r.err ? '' : '(nada impresso)'); err.hidden = !r.err; err.textContent = r.err || ''; } }, '▶ Executar com a entrada');
    const testBtn = el('button', { class: 'btn primary', type: 'button', onclick: async () => {
      res.replaceChildren(el('p', { class: 'muted' }, '⏳ Rodando os testes…'));
      Store.setItem(key + ':att', attempts() + 1);
      const r = await Lab.test(ed.value, c.tests); const ok = Lab.renderResults(res, r);
      if (ok) { Store.setItem(key, { ok: true }); res.prepend(el('div', { class: 'tip' }, '🎉 Parabéns! Todos os testes passaram. Agora envie também no Saci, se esse for o desafio oficial.')); renderSide('m' + m.id); }
    } }, '🧪 Rodar testes');
    const left = el('div', {}, el('span', { class: 'lbl' }, 'Seu código (Python)'), ed,
      el('div', { class: 'row', style: 'margin-top:8px' }, runBtn, testBtn, hbtn, solBtn,
        el('button', { class: 'btn sm', type: 'button', onclick: () => goLab(ed.value, inp.value) }, '🧪 Laboratório'),
        el('button', { class: 'btn sm', type: 'button', onclick: () => { ed.value = c.starter || ''; Store.setText(key + ':code', ed.value); } }, '↺ Recomeçar')));
    const right = el('div', {}, el('span', { class: 'lbl' }, 'Entrada'), inp, el('span', { class: 'lbl' }, 'Saída'), out, err);
    card.append(el('div', { class: 'row' }, el('h3', { style: 'margin:0;flex:1' }, c.titulo), saved ? el('span', { class: 'pill ok' }, '✓ concluído') : el('span', { class: 'pill warn' }, 'em aberto')),
      el('div', { html: isPbl ? c.cenario : c.enun, style: 'margin-top:8px' }));
    if (isPbl && c.etapas) card.append(el('h4', {}, '🪜 Etapas sugeridas'), el('ol', { class: 'goals' }, c.etapas.map(e => el('li', { html: rich(e) }))));
    if (c.entrada || c.saida) card.append(el('table', { class: 't' }, el('tbody', {}, c.entrada ? el('tr', {}, el('th', {}, 'Entrada'), el('td', { html: rich(c.entrada) })) : null, c.saida ? el('tr', {}, el('th', {}, 'Saída'), el('td', { html: rich(c.saida) })) : null)));
    if (c.exemplos) card.append(el('table', { class: 't', style: 'margin-top:8px' }, el('thead', {}, el('tr', {}, el('th', {}, 'Exemplo de entrada'), el('th', {}, 'Saída esperada'), el('th', {}, ''))),
      el('tbody', {}, c.exemplos.map(ex => el('tr', {}, el('td', {}, el('pre', {}, ex[0] || '(vazia)')), el('td', {}, el('pre', {}, ex[1])), el('td', {}, el('button', { class: 'btn sm', type: 'button', onclick: () => { inp.value = ex[0]; } }, 'usar')))))));
    card.append(el('div', { class: 'cols', style: 'margin-top:14px' }, left, right), hbox, res, sol);
    return card;
  }
  function desafiosTab(m) {
    const w = el('div', { class: 'stack' }, intro('💻 Desafios práticos', 'Inspirados nos desafios da aula no Saci. Escreva o código, rode os testes automáticos e só depois consulte a solução. Para a correção oficial, envie também no Saci.'));
    m.desafios.forEach((c, i) => w.append(challengeCard(m, c, `${m.id}:des:${i}`, false)));
    w.append(el('a', { class: 'btn', href: m.saci, target: '_blank', rel: 'noopener' }, '↗ Abrir a aula (e o Desafio oficial) no Saci'));
    return w;
  }
  function pblTab(m) {
    const w = el('div', { class: 'stack' }, intro('🧩 PBL — Aprendizagem baseada em problemas', 'Um problema do mundo real, com etapas sugeridas, dicas progressivas e testes automáticos. Não existe um único caminho: planeje, teste, ajuste.'));
    w.append(challengeCard(m, m.pbl, `${m.id}:pbl`, true));
    return w;
  }

  /* ---------- páginas ---------- */
  const TAB_FN = { guia: guiaTab, caderno: cadernoTab, flash: flashTab, vf: vfTab, quiz: quizTab, pred: predTab, pbl: pblTab, desafios: desafiosTab };
  function moduleView(m, tab) {
    if (!TAB_FN[tab]) tab = 'guia';
    renderSide('m' + m.id);
    const prev = byId(m.id - 1), next = byId(m.id + 1);
    main.append(el('div', { class: 'stack' },
      el('div', { class: 'card' }, el('div', { class: 'mhead' }, el('div', { class: 'big' }, m.icone), el('div', { style: 'flex:1;min-width:220px' },
        el('div', { class: 'crumbs' }, `Aula ${m.id} de ${MODS.length} · ${m.tempo} · ${pct(m)}% concluído`), el('h1', { style: 'margin:.1em 0' }, m.titulo)),
        el('a', { class: 'btn', href: m.saci, target: '_blank', rel: 'noopener' }, '↗ Aula no Saci')),
        el('div', { class: 'mini', style: 'margin-top:12px;height:8px' }, el('i', { style: `width:${pct(m)}%` }))),
      el('nav', { class: 'tabs', 'aria-label': 'Seções da aula' }, TABS.map(([k, l]) => el('a', { href: `#/m/${m.id}/${k}`, class: k === tab ? 'on' : '', 'aria-current': k === tab ? 'page' : null }, l))),
      TAB_FN[tab](m),
      el('div', { class: 'row', style: 'justify-content:space-between' }, prev ? el('a', { class: 'btn', href: `#/m/${prev.id}/guia` }, `← Aula ${prev.id}`) : el('span'),
        next ? el('a', { class: 'btn primary', href: `#/m/${next.id}/guia` }, `Aula ${next.id}: ${next.titulo} →`) : el('a', { class: 'btn primary', href: '#/lab' }, 'Ir para o Laboratório →'))));
  }

  function home() {
    renderSide('home');
    const total = MODS.reduce((a, m) => a + keys(m).length, 0), done = MODS.reduce((a, m) => a + doneN(m), 0), p = Math.round(100 * done / total);
    const first = MODS.find(m => pct(m) < 100) || MODS[0];
    const tl = el('div', {}); Trilha.timeline(tl, MODS, pct);
    main.append(el('div', { class: 'stack' },
      el('section', { class: 'card hero' }, el('h1', {}, '🐍 Programação para Iniciantes'), el('p', {}, 'Do zero ao primeiro programa com Blockly e Python. Um passo de cada vez: guia explicado, caderno, flashcards, quiz, PBL e desafios com correção automática.'),
        el('div', { class: 'row' }, el('a', { class: 'btn primary', href: `#/m/${first.id}/guia` }, done ? `Continuar na Aula ${first.id} →` : 'Começar pela Aula 1 →'), el('a', { class: 'btn', href: '#/lab' }, '🧪 Ir ao laboratório'), el('a', { class: 'btn', href: '#/mapa' }, '🕸️ Mapa de conceitos')),
        el('p', { style: 'margin:16px 0 4px' }, `Seu progresso geral: ${p}% (${done} de ${total} atividades)`), el('div', { class: 'mini', style: 'height:9px;background:rgba(255,255,255,.3)' }, el('i', { style: `width:${p}%` }))),
      el('div', { class: 'grid2' },
        el('div', { class: 'card' }, el('h3', {}, '🧭 Como estudar cada aula'), el('ol', { class: 'steps' },
          el('li', {}, el('span', { html: '<b>Assista</b> à aula no Saci (vídeo + revisão).' })), el('li', {}, el('span', { html: '<b>Leia o Guia</b> daqui e rode cada exemplo.' })), el('li', {}, el('span', { html: '<b>Caderno:</b> resolva no papel antes de ver a resposta.' })),
          el('li', {}, el('span', { html: '<b>Flashcards, V ou F e Quiz</b> para fixar.' })), el('li', {}, el('span', { html: '<b>Preveja a saída</b>: pense como o computador.' })), el('li', {}, el('span', { html: '<b>PBL e Desafios</b>: programe e passe nos testes.' })))),
        el('div', { class: 'card' }, el('h3', {}, '🎒 O que há em cada aula'), el('ul', { class: 'goals' },
          el('li', {}, '📖 Guia passo a passo com ilustrações e código executável'), el('li', {}, '🗒️ 4 atividades de caderno com resposta modelo'), el('li', {}, '🃏 10 flashcards'), el('li', {}, '✅ 12 verdadeiro/falso com justificativa'), el('li', {}, '🎯 18 questões de múltipla escolha'), el('li', {}, '🔮 6 previsões de saída'), el('li', {}, '🧩 1 PBL + 💻 desafios com testes automáticos')))),
      el('div', { class: 'card' }, el('h2', {}, '🗺️ Trilha do curso'), tl),
      el('div', { class: 'warnbox', html: '🔒 Seu progresso fica salvo <b>neste navegador</b> (não precisa de login). Para guardar um registro, use <a href="#/progresso">Meu progresso</a> e baixe o relatório.' })));
  }

  function progresso() {
    renderSide('prog');
    const name = el('input', { type: 'text', placeholder: 'Seu nome', 'aria-label': 'Seu nome', style: 'padding:8px 12px;border:1.5px solid var(--line);border-radius:12px;background:var(--card)' }); name.value = Store.text('nome');
    name.addEventListener('input', () => Store.setText('nome', name.value));
    const rows = MODS.map(m => el('tr', {}, el('td', {}, `Aula ${m.id} — ${m.titulo}`), el('td', {}, el('div', { class: 'mini', style: 'height:9px;min-width:90px' }, el('i', { style: `width:${pct(m)}%` })), pct(m) + '%'), el('td', {}, `${hits(m, 'mc', m.mc.length)}/${m.mc.length}`), el('td', {}, `${hits(m, 'vf', m.vf.length)}/${m.vf.length}`), el('td', {}, `${hits(m, 'pr', m.pred.length)}/${m.pred.length}`), el('td', {}, `${m.desafios.filter((_, i) => Store.item(`${m.id}:des:${i}`)).length + (Store.item(`${m.id}:pbl`) ? 1 : 0)}/${m.desafios.length + 1}`)));
    let confirmReset = false;
    const resetBtn = el('button', { class: 'btn', type: 'button', onclick: e => { if (!confirmReset) { confirmReset = true; e.target.textContent = '⚠️ Clique de novo para apagar tudo'; return; } Store.reset(); route(); } }, '🗑 Zerar progresso');
    main.append(el('div', { class: 'stack' }, el('div', { class: 'card' }, el('h2', {}, '📊 Meu progresso'), el('p', { class: 'muted' }, 'Acertos em quiz, V/F e previsões, e desafios concluídos. Tudo fica salvo neste navegador.'),
      el('div', { style: 'overflow:auto' }, el('table', { class: 't' }, el('thead', {}, el('tr', {}, ['Aula', 'Concluído', 'Quiz', 'V/F', 'Preveja', 'Desafios+PBL'].map(h => el('th', {}, h)))), el('tbody', {}, rows))),
      el('div', { class: 'row', style: 'margin-top:14px' }, name, el('button', { class: 'btn primary', type: 'button', onclick: () => {
        let t = `Relatório de estudo — Programação para Iniciantes\nAluno(a): ${name.value || '(sem nome)'}\nGerado em: ${new Date().toLocaleString('pt-BR')}\n\n`;
        MODS.forEach(m => { t += `Aula ${m.id} — ${m.titulo}: ${pct(m)}% | Quiz ${hits(m, 'mc', m.mc.length)}/${m.mc.length} | V/F ${hits(m, 'vf', m.vf.length)}/${m.vf.length} | Preveja ${hits(m, 'pr', m.pred.length)}/${m.pred.length}\n`; });
        const a = el('a', { href: URL.createObjectURL(new Blob([t], { type: 'text/plain;charset=utf-8' })), download: 'meu-progresso.txt' }); document.body.append(a); a.click(); a.remove();
      } }, '⬇️ Baixar relatório (.txt)'), resetBtn))));
  }

  /* ---------- roteador ---------- */
  function route() {
    main.replaceChildren();
    const parts = location.hash.replace(/^#\/?/, '').split('/');
    const top = parts[0];
    if (top === 'm' && byId(+parts[1])) moduleView(byId(+parts[1]), parts[2]);
    else if (top === 'mapa') { renderSide('mapa'); Trilha.mapa(main); }
    else if (top === 'lab') { renderSide('lab'); const host = el('div'); main.append(host); Lab.view(host, MODS); }
    else if (top === 'progresso') progresso();
    else home();
    main.focus({ preventScroll: true }); window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);

  /* ---------- topo: tema, menu, status do Python ---------- */
  const chip = $('#pyChip');
  Lab.onStatus((s, msg) => {
    const L = { idle: ['🐍 Python: aguardando', ''], loading: ['🐍 Python: carregando…', 'loading'], ready: ['🐍 Python: pronto', 'ready'], error: ['🐍 Python: erro ao carregar', 'error'] }[s] || ['', ''];
    chip.textContent = L[0]; chip.className = 'chip ' + L[1]; chip.title = msg || '';
  });
  const setTheme = t => { document.documentElement.dataset.theme = t; try { localStorage.setItem('pi_theme', t); } catch (e) { } };
  let saved = null; try { saved = localStorage.getItem('pi_theme'); } catch (e) { }
  setTheme(saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  $('#themeBtn').addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));
  $('#menuBtn').addEventListener('click', () => $('#hside').classList.toggle('open'));
  window.addEventListener('hashchange', () => $('#hside').classList.remove('open'));
  route();
})();
