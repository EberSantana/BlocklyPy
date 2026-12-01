/* lab.js — Laboratório: Python (Pyodide) + Blockly, execução e testes automáticos */
const Lab = (() => {
  const PYODIDE = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
  const SACI_EDITOR = 'https://olimpiada.ic.unicamp.br/saci/cursos/python/15/';

  /* ---------- Python: executa o código do aluno com entrada simulada ---------- */
  const HARNESS = String.raw`
import sys, io, json
_TIPS = {
 'SyntaxError': 'Há um erro de escrita. Confira parênteses, aspas e os dois-pontos (:) no fim de if, elif, else e for.',
 'IndentationError': 'Problema de recuo (indentação): os comandos de dentro de if/for ficam mais à direita, todos alinhados.',
 'TabError': 'Misturou Tab com espaços. Use sempre 4 espaços de recuo.',
 'NameError': 'Você usou um nome que ainda não existe. Confira se escreveu a variável exatamente igual (maiúsculas contam!) e se deu um valor a ela antes de usar.',
 'TypeError': 'Tipos incompatíveis. Lembre: input() devolve texto; use int(input()) para ler um número. Não dá para somar texto com número.',
 'ValueError': 'O valor lido não pôde ser convertido. Confira o Painel de Entrada: um valor por linha, e números sem espaços extras.',
 'ZeroDivisionError': 'Divisão por zero não existe. Confira o divisor.',
 'EOFError': 'O programa pediu mais dados do que existem no Painel de Entrada. Confira quantas linhas de entrada você forneceu.',
 'IndexError': 'Você tentou usar uma posição que não existe na lista.',
 'AttributeError': 'Esse objeto não tem esse comando. Confira o nome do método (por exemplo, append).'
}
def _fmt(e):
    name = type(e).__name__
    line = None
    if isinstance(e, SyntaxError):
        line = e.lineno
        msg = e.msg
    else:
        msg = str(e)
        tb = e.__traceback__
        while tb is not None:
            if tb.tb_frame.f_code.co_filename == '<programa>':
                line = tb.tb_lineno
            tb = tb.tb_next
    head = ('Linha %d: ' % line if line else '') + name + ': ' + msg
    tip = None
    for c in type(e).__mro__:
        if c.__name__ in _TIPS:
            tip = _TIPS[c.__name__]
            break
    return head + ('\n💡 ' + tip if tip else '')
def _run_json(code, stdin_json):
    it = iter(json.loads(stdin_json))
    def _input(prompt=''):
        if prompt:
            sys.stdout.write(str(prompt))
        try:
            return next(it)
        except StopIteration:
            raise EOFError('fim da entrada')
    buf = io.StringIO()
    old = sys.stdout
    sys.stdout = buf
    err = None
    g = {'__name__': '__main__', 'input': _input}
    try:
        exec(compile(code, '<programa>', 'exec'), g)
    except SystemExit:
        pass
    except BaseException as e:
        err = _fmt(e)
    finally:
        sys.stdout = old
    out = buf.getvalue()
    if len(out) > 200000:
        out = out[:200000] + '\n[... saída cortada ...]'
    return json.dumps({'out': out, 'err': err}, ensure_ascii=False)
`; // END_HARNESS

  let worker = null, readyP = null, chain = Promise.resolve(), seq = 0, status = 'idle';
  const pending = new Map(), listeners = [];
  const setStatus = (s, m) => { status = s; listeners.forEach(f => f(s, m)); };
  const onStatus = f => { listeners.push(f); f(status); };

  function killWorker() {
    if (worker) worker.terminate();
    worker = null; readyP = null; pending.clear(); setStatus('idle');
  }
  function startWorker() {
    setStatus('loading');
    const src = `importScripts(${JSON.stringify(PYODIDE + 'pyodide.js')});
let py=null;
(async()=>{try{py=await loadPyodide({indexURL:${JSON.stringify(PYODIDE)}});py.runPython(${JSON.stringify(HARNESS)});self.postMessage({t:'ready'});}catch(e){self.postMessage({t:'fail',m:String(e)});}})();
self.onmessage=(ev)=>{const {id,code,stdin}=ev.data;try{const f=py.globals.get('_run_json');const r=f(code,JSON.stringify(stdin));if(f.destroy)f.destroy();self.postMessage({t:'res',id,r});}catch(e){self.postMessage({t:'res',id,r:JSON.stringify({out:'',err:String(e)})});}};`;
    const w = new Worker(URL.createObjectURL(new Blob([src], { type: 'text/javascript' })));
    worker = w;
    readyP = new Promise((res, rej) => {
      w.onmessage = ev => {
        const d = ev.data;
        if (d.t === 'ready') { setStatus('ready'); res(); }
        else if (d.t === 'fail') { setStatus('error', d.m); rej(new Error(d.m)); }
        else if (d.t === 'res') { const f = pending.get(d.id); if (f) { pending.delete(d.id); f(d.r); } }
      };
      w.onerror = e => { setStatus('error', e.message); rej(new Error(e.message)); };
    });
    readyP.catch(() => { });
  }
  function ensure() { if (!worker) startWorker(); return readyP; }

  const toLines = s => { const a = String(s || '').replace(/\r/g, '').split('\n'); if (a.length && a[a.length - 1] === '') a.pop(); return a; };
  const norm = s => String(s).replace(/\r/g, '').split('\n').map(l => l.replace(/\s+$/, '')).join('\n').replace(/\n+$/, '');
  const same = (a, b) => norm(a) === norm(b);

  function run(code, stdin = '', timeout = 10000) {
    const job = chain.then(async () => {
      try { await ensure(); } catch (e) {
        killWorker();
        return { out: '', err: 'Não foi possível carregar o Python no navegador (verifique a conexão com a internet e tente de novo).' };
      }
      return new Promise(resolve => {
        const id = ++seq; let done = false;
        const t = setTimeout(() => {
          if (done) return; done = true; killWorker();
          resolve({ out: '', err: '⏱️ Seu programa demorou demais e foi interrompido. Existe algum laço que nunca termina?' });
        }, timeout);
        pending.set(id, r => { if (done) return; done = true; clearTimeout(t); resolve(JSON.parse(r)); });
        worker.postMessage({ id, code, stdin: toLines(stdin) });
      });
    });
    chain = job.catch(() => { });
    return job;
  }

  async function test(code, tests) {
    const res = [];
    for (const [inp, exp] of tests) {
      const r = await run(code, inp);
      res.push({ inp, exp, got: r.out, err: r.err, ok: !r.err && same(r.out, exp) });
    }
    return res;
  }

  function renderResults(box, res) {
    box.replaceChildren();
    const okN = res.filter(r => r.ok).length;
    box.append(el('div', { class: 'pill ' + (okN === res.length ? 'ok' : 'warn') }, `${okN} de ${res.length} testes passaram`));
    const list = el('div', { class: 'res' });
    res.forEach((r, i) => {
      const d = el('div', { class: 'r ' + (r.ok ? 'ok' : 'no') }, (r.ok ? '✅ ' : '❌ ') + `Teste ${i + 1}`);
      if (!r.ok) {
        d.append(el('pre', {}, 'Entrada:\n' + (r.inp || '(vazia)') + '\n\nEsperado:\n' + r.exp + '\n\nSeu programa:\n' + (r.err ? r.err : r.got || '(nada impresso)')));
      }
      list.append(d);
    });
    box.append(list);
    return okN === res.length;
  }

  /* ---------- editor de código simples (Tab, auto-recuo) ---------- */
  function codeBox(value = '', rows = 10) {
    const t = el('textarea', { class: 'code-in', rows, spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off', autocorrect: 'off', 'aria-label': 'Editor de código Python (Esc e depois Tab para sair do campo)' });
    t.value = value;
    const ins = s => { t.setRangeText(s, t.selectionStart, t.selectionEnd, 'end'); t.dispatchEvent(new Event('input')); };
    t.addEventListener('keydown', e => {
      if (e.key === 'Escape') t.dataset.free = '1';
      else if (e.key === 'Tab' && t.dataset.free !== '1' && !e.shiftKey) { e.preventDefault(); ins('    '); }
      else if (e.key === 'Enter' && !e.ctrlKey && !e.metaKey) {
        const v = t.value, s = t.selectionStart, ls = v.lastIndexOf('\n', s - 1) + 1, line = v.slice(ls, s);
        let ind = line.match(/^\s*/)[0]; if (/:\s*$/.test(line)) ind += '    ';
        e.preventDefault(); ins('\n' + ind);
      }
    });
    t.addEventListener('blur', () => { t.dataset.free = ''; });
    return t;
  }

  /* ---------- Blockly ---------- */
  let blkP = null;
  function loadBlockly() {
    if (blkP) return blkP;
    const base = 'js/vendor/';
    blkP = ['blockly_compressed.js', 'blocks_compressed.js', 'python_compressed.js', 'blockly-pt-br.js']
      .reduce((p, f) => p.then(() => new Promise((res, rej) => {
        const s = document.createElement('script'); s.src = base + f; s.onload = res; s.onerror = () => rej(new Error('falha ao carregar ' + f)); document.head.append(s);
      })), Promise.resolve()).then(defineBlocks);
    blkP.catch(() => { blkP = null; });
    return blkP;
  }
  function defineBlocks() {
    const B = Blockly, G = Blockly.Python;
    Object.assign(B.Msg, { TEXT_PRINT_TITLE: 'imprima %1', VARIABLES_SET: 'atribua %1 o valor %2', CONTROLS_REPEAT_INPUT_DO: 'faça' });
    B.defineBlocksWithJsonArray([
      { type: 'leia_numero', message0: 'leia número', output: 'Number', colour: 210, tooltip: 'Lê a próxima linha da entrada e converte em número inteiro: int(input())' },
      { type: 'leia_linha', message0: 'leia linha', output: 'String', colour: 210, tooltip: 'Lê a próxima linha da entrada como texto: input()' },
      { type: 'imprima_final', message0: 'imprima %1 com final %2', args0: [{ type: 'input_value', name: 'TEXT' }, { type: 'field_input', name: 'END', text: '' }], previousStatement: null, nextStatement: null, colour: 160, tooltip: 'print(valor, end=final). Final vazio = não muda de linha. Use \\n para mudar de linha.' },
      { type: 'divisao_inteira', message0: '%1 ÷ %2 (inteira)', args0: [{ type: 'input_value', name: 'A', check: 'Number' }, { type: 'input_value', name: 'B', check: 'Number' }], inputsInline: true, output: 'Number', colour: 230, tooltip: 'Divisão inteira: A // B' },
      { type: 'lista_acrescente', message0: 'acrescente na lista %1 o item %2', args0: [{ type: 'input_value', name: 'LIST', check: 'Array' }, { type: 'input_value', name: 'ITEM' }], previousStatement: null, nextStatement: null, colour: 260, tooltip: 'lista.append(item)' }
    ]);
    G.forBlock['leia_numero'] = () => ['int(input())', G.ORDER_FUNCTION_CALL];
    G.forBlock['leia_linha'] = () => ['input()', G.ORDER_FUNCTION_CALL];
    G.forBlock['imprima_final'] = (b, g) => {
      const v = g.valueToCode(b, 'TEXT', g.ORDER_NONE) || "''";
      const end = b.getFieldValue('END').replace(/\\n/g, '\n');
      return `print(${v}, end=${g.quote_(end)})\n`;
    };
    G.forBlock['divisao_inteira'] = (b, g) => [`${g.valueToCode(b, 'A', g.ORDER_MULTIPLICATIVE) || '0'} // ${g.valueToCode(b, 'B', g.ORDER_MULTIPLICATIVE) || '1'}`, g.ORDER_MULTIPLICATIVE];
    G.forBlock['lista_acrescente'] = (b, g) => `${g.valueToCode(b, 'LIST', g.ORDER_MEMBER) || '[]'}.append(${g.valueToCode(b, 'ITEM', g.ORDER_NONE) || 'None'})\n`;
  }
  const num = n => ({ shadow: { type: 'math_number', fields: { NUM: n } } });
  const TOOLBOX = {
    kind: 'categoryToolbox', contents: [
      { kind: 'category', name: 'Entrada/Saída', colour: '#5b80a5', contents: [{ kind: 'block', type: 'text_print' }, { kind: 'block', type: 'imprima_final' }, { kind: 'block', type: 'leia_numero' }, { kind: 'block', type: 'leia_linha' }] },
      { kind: 'category', name: 'Texto', colour: '#5ba58c', contents: [{ kind: 'block', type: 'text' }, { kind: 'block', type: 'text_join' }] },
      { kind: 'category', name: 'Matemática', colour: '#5b67a5', contents: [{ kind: 'block', type: 'math_number' }, { kind: 'block', type: 'math_arithmetic', inputs: { A: num(1), B: num(1) } }, { kind: 'block', type: 'divisao_inteira', inputs: { A: num(10), B: num(4) } }, { kind: 'block', type: 'math_modulo', inputs: { DIVIDEND: num(10), DIVISOR: num(2) } }] },
      { kind: 'category', name: 'Variáveis', colour: '#a55b80', custom: 'VARIABLE' },
      { kind: 'category', name: 'Lógica', colour: '#5b80a5', contents: [{ kind: 'block', type: 'controls_if' }, { kind: 'block', type: 'logic_compare' }, { kind: 'block', type: 'logic_operation' }, { kind: 'block', type: 'logic_negate' }, { kind: 'block', type: 'logic_boolean' }] },
      { kind: 'category', name: 'Laços', colour: '#5ba55b', contents: [{ kind: 'block', type: 'controls_repeat_ext', inputs: { TIMES: num(10) } }, { kind: 'block', type: 'controls_for', inputs: { FROM: num(1), TO: num(10), BY: num(1) } }, { kind: 'block', type: 'controls_flow_statements' }] },
      { kind: 'category', name: 'Listas', colour: '#745ba5', contents: [{ kind: 'block', type: 'lists_create_empty' }, { kind: 'block', type: 'lista_acrescente' }] }
    ]
  };
  const cleanGen = c => c.replace(/^(?:[A-Za-z_]\w* = None\n)+/, '').replace(/^\n+/, '');

  /* ---------- tela do laboratório ---------- */
  const lab = { pending: null, status: () => status };

  function view(root, MODS) {
    root.replaceChildren();
    let mode = Store.text('lab:mode') || 'blocos', ws = null, blkFail = false, current = null;
    const pend = lab.pending; lab.pending = null;
    if (pend) mode = 'python';

    const pyBox = codeBox(pend ? pend.code : (Store.text('lab:py') || '# Escreva seu programa em Python\nprint("Olá, mundo!")\n'), 16);
    pyBox.addEventListener('input', () => Store.setText('lab:py', pyBox.value));
    const inBox = el('textarea', { class: 'io-in', rows: 6, placeholder: 'Um valor por linha. Exemplo:\n8\n10', 'aria-label': 'Painel de Entrada' });
    inBox.value = pend ? (pend.stdin || '') : Store.text('lab:in');
    inBox.addEventListener('input', () => Store.setText('lab:in', inBox.value));
    const outBox = el('pre', { class: 'io-out', 'aria-live': 'polite' }, 'A saída do programa aparece aqui.');
    const errBox = el('div', { class: 'errbox', hidden: true });
    const resBox = el('div', {});
    const blkHost = el('div', { class: 'blockly-host' });
    const genBox = el('pre', { class: 'code gen-code' }, '# o Python gerado pelos blocos aparece aqui');
    const blkMsg = el('div', { class: 'warnbox', hidden: true });
    const blkWrap = el('div', {}, blkHost, el('span', { class: 'lbl' }, 'Python gerado pelos seus blocos (somente leitura)'), genBox,
      el('div', { class: 'row', style: 'margin-top:8px' }, el('button', { class: 'btn sm', onclick: () => { pyBox.value = genBox.textContent; Store.setText('lab:py', pyBox.value); setMode('python'); } }, '➡️ Levar este código para o editor Python')), blkMsg);
    const pyWrap = el('div', {}, pyBox, el('p', { class: 'muted', style: 'font-size:.85rem' }, 'Dica: a tecla Tab insere 4 espaços; Enter mantém o recuo. Para sair do campo com o teclado, aperte Esc e depois Tab.'));

    const getCode = () => mode === 'blocos' && ws ? genBox.textContent : pyBox.value;
    const updateGen = () => { if (!ws) return; try { genBox.textContent = cleanGen(Blockly.Python.workspaceToCode(ws)) || '# (vazio)'; } catch (e) { genBox.textContent = '# ' + e.message; } };

    async function ensureBlocks() {
      if (ws || blkFail) return;
      blkMsg.hidden = true;
      try {
        await loadBlockly();
        ws = Blockly.inject(blkHost, { toolbox: TOOLBOX, media: 'js/vendor/blockly-media/', trashcan: true, zoom: { controls: true, wheel: true, startScale: 0.9 }, grid: { spacing: 20, length: 3, colour: '#ccc', snap: true }, move: { scroll: true, wheel: true } });
        try { const s = Store.text('lab:blk'); if (s) Blockly.serialization.workspaces.load(JSON.parse(s), ws); } catch (e) { /* ignora estado antigo */ }
        ws.addChangeListener(ev => { if (ev.isUiEvent) return; updateGen(); try { Store.setText('lab:blk', JSON.stringify(Blockly.serialization.workspaces.save(ws))); } catch (e) { } });
        updateGen();
      } catch (e) {
        blkFail = true; blkMsg.hidden = false; blkMsg.textContent = 'Não foi possível carregar os blocos (' + e.message + '). Use o modo Python — ele funciona do mesmo jeito.';
      }
    }
    function setMode(m) {
      mode = m; Store.setText('lab:mode', m);
      blkWrap.hidden = m !== 'blocos'; pyWrap.hidden = m !== 'python';
      segB.classList.toggle('on', m === 'blocos'); segP.classList.toggle('on', m === 'python');
      if (m === 'blocos') ensureBlocks().then(() => { if (ws) Blockly.svgResize(ws); });
    }
    const segB = el('button', { onclick: () => setMode('blocos'), type: 'button' }, '🧱 Blocos');
    const segP = el('button', { onclick: () => setMode('python'), type: 'button' }, '🐍 Python');

    async function runNow() {
      const code = getCode();
      outBox.textContent = '⏳ Executando… (na primeira vez o Python leva alguns segundos para carregar)';
      errBox.hidden = true;
      const r = await run(code, inBox.value);
      outBox.textContent = r.out || (r.err ? '' : '(o programa não imprimiu nada)');
      errBox.hidden = !r.err; errBox.textContent = r.err || '';
    }
    async function testNow() {
      if (!current) return;
      resBox.replaceChildren(el('p', { class: 'muted' }, '⏳ Rodando os testes…'));
      const res = await test(getCode(), current.c.tests);
      const ok = renderResults(resBox, res);
      if (ok) { Store.setItem(current.key, { ok: true }); resBox.prepend(el('div', { class: 'tip' }, '🎉 Todos os testes passaram! Progresso salvo.')); }
    }

    /* exemplos e desafios */
    const exSel = el('select', { 'aria-label': 'Carregar exemplo' }, el('option', { value: '' }, '📚 Carregar exemplo de uma aula…'));
    const chSel = el('select', { 'aria-label': 'Escolher desafio' }, el('option', { value: '' }, '🎯 Treino livre (sem desafio)'));
    const exMap = {}, chMap = {};
    (MODS || []).forEach(m => {
      const g1 = el('optgroup', { label: `Aula ${m.id} — ${m.titulo}` }), g2 = el('optgroup', { label: `Desafios da Aula ${m.id}` });
      m.passos.forEach((p, i) => { if (p.code) { const k = `${m.id}:${i}`; exMap[k] = p; g1.append(el('option', { value: k }, p.t)); } });
      m.desafios.forEach((c, i) => { const k = `${m.id}:d${i}`; chMap[k] = { m, c, key: `${m.id}:des:${i}` }; g2.append(el('option', { value: k }, c.titulo)); });
      if (g1.children.length) exSel.append(g1); if (g2.children.length) chSel.append(g2);
    });
    const chInfo = el('div', { class: 'card', hidden: true, style: 'margin-top:12px' });
    exSel.addEventListener('change', () => { const p = exMap[exSel.value]; if (!p) return; pyBox.value = p.code; Store.setText('lab:py', p.code); inBox.value = p.stdin || ''; Store.setText('lab:in', inBox.value); setMode('python'); exSel.value = ''; });
    chSel.addEventListener('change', () => {
      current = chMap[chSel.value] || null; resBox.replaceChildren(); chInfo.replaceChildren(); chInfo.hidden = !current;
      if (!current) return;
      const c = current.c;
      chInfo.append(el('h4', {}, c.titulo), el('div', { html: c.enun }), c.entrada ? el('p', {}, el('b', {}, 'Entrada: '), c.entrada) : null, c.saida ? el('p', {}, el('b', {}, 'Saída: '), c.saida) : null,
        el('div', { class: 'row' }, el('button', { class: 'btn sm', onclick: () => { inBox.value = c.exemplos[0][0]; Store.setText('lab:in', inBox.value); } }, 'Usar a entrada do exemplo 1'),
          el('button', { class: 'btn sm', onclick: () => { pyBox.value = c.starter || ''; setMode('python'); } }, 'Carregar código inicial')),
        el('button', { class: 'btn primary', style: 'margin-top:10px', onclick: testNow }, '🧪 Rodar testes do desafio'));
    });

    /* editor oficial */
    const saciHost = el('div', { hidden: true });
    const saciBtn = el('button', { class: 'btn sm', type: 'button', onclick: () => {
      saciHost.hidden = !saciHost.hidden;
      if (!saciHost.hidden && !saciHost.firstChild) saciHost.append(el('p', { class: 'muted' }, 'Se o quadro abaixo ficar em branco, o site oficial não permite ser exibido dentro de outra página — use o botão “Abrir em nova aba”.'), el('iframe', { class: 'saci', src: SACI_EDITOR, title: 'Editor oficial Saci', loading: 'lazy' }));
    } }, '🖼️ Tentar exibir o editor oficial aqui');

    root.append(el('div', { class: 'stack' },
      el('div', { class: 'card' }, el('h2', {}, '🧪 Laboratório de programação'),
        el('p', { class: 'muted' }, 'Monte seu programa com blocos (como no Saci) ou escreva em Python. Tudo roda aqui no navegador. Use o Painel de Entrada para os valores que o programa vai ler (um por linha).'),
        el('div', { class: 'row' }, el('div', { class: 'seg', role: 'group', 'aria-label': 'Modo' }, segB, segP), exSel, chSel)),
      el('div', { class: 'labgrid' },
        el('div', { class: 'card' }, blkWrap, pyWrap),
        el('div', { class: 'card' },
          el('div', { class: 'row' }, el('button', { class: 'btn primary', onclick: runNow }, '▶ Executar'), el('button', { class: 'btn', onclick: () => { outBox.textContent = ''; errBox.hidden = true; resBox.replaceChildren(); } }, 'Limpar')),
          el('span', { class: 'lbl' }, 'Painel de Entrada'), inBox,
          el('span', { class: 'lbl' }, 'Painel de Saída'), outBox, errBox, resBox)),
      chInfo,
      el('div', { class: 'card' }, el('h3', {}, 'Editor oficial do curso (Saci/Unicamp)'),
        el('p', {}, 'Para enviar a solução e receber a correção oficial dos desafios, use o ambiente Saci da Olimpíada Brasileira de Informática.'),
        el('div', { class: 'row' }, el('a', { class: 'btn primary', href: SACI_EDITOR, target: '_blank', rel: 'noopener' }, '↗ Abrir em nova aba'), saciBtn), saciHost)));
    setMode(mode);
  }

  return Object.assign(lab, { run, test, same, ensure, codeBox, renderResults, view, onStatus, SACI_EDITOR });
})();
