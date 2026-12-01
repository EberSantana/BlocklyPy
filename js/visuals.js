/* visuals.js — ilustrações SVG de cada aula (sem imagens externas) */
const Visuals = (() => {
  const defs = '<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="vfill"/></marker></defs>';
  const wrap = (w, h, inner, cap) => ({ cap, svg: `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(cap)}">${defs}${inner}</svg>` });
  const txt = (x, y, t, c = 'vt', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${esc(t)}</text>`;
  const ml = (x, y, lines, c = 'vt', gap = 20) => lines.map((t, i) => txt(x, y + i * gap, t, c)).join('');
  const box = (x, y, w, h, lines, c = '', tc = 'vt') => {
    const L = Array.isArray(lines) ? lines : [lines];
    const y0 = y + h / 2 + 5 - (L.length - 1) * 10;
    return `<rect class="vbox ${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/>` + ml(x + w / 2, y0, L, tc);
  };
  const arr = (x1, y1, x2, y2) => `<line class="varr" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#ah)"/>`;
  const path = d => `<path class="varr" fill="none" d="${d}" marker-end="url(#ah)"/>`;
  const dia = (cx, cy, w, h, t) => `<polygon class="vbox acc" points="${cx},${cy - h / 2} ${cx + w / 2},${cy} ${cx},${cy + h / 2} ${cx - w / 2},${cy}"/>` + txt(cx, cy + 5, t);
  const chip = (x, y, w, t, c = '') => box(x, y, w, 34, t, c);

  const lib = {
    io: () => wrap(720, 190,
      box(30, 45, 170, 70, ['Entrada', 'o que o programa lê'], 'b1') + arr(200, 80, 275, 80) +
      box(275, 30, 170, 100, ['Programa', '(algoritmo escrito', 'em Python)'], 'acc') + arr(445, 80, 520, 80) +
      box(520, 45, 170, 70, ['Saída', 'o que ele mostra'], 'b2') +
      txt(115, 150, 'Painel de Entrada', 'vs') + txt(605, 150, 'Painel de Saída', 'vs') +
      txt(360, 175, 'Todo programa transforma entrada em saída.', 'vs'),
      'Entrada, programa e saída'),

    tipos: () => wrap(720, 230,
      box(40, 25, 300, 54, 'print(1234)', 'code') + box(380, 25, 300, 54, 'print("1234")', 'code') +
      arr(190, 79, 190, 108) + arr(530, 79, 530, 108) +
      box(110, 112, 160, 40, 'número inteiro (int)', 'b1') + box(430, 112, 200, 40, 'texto (str): 4 caracteres', 'b2') +
      chip(135, 168, 110, '1234', 'b1') +
      chip(425, 168, 50, '"1"', 'b2') + chip(480, 168, 50, '"2"', 'b2') + chip(535, 168, 50, '"3"', 'b2') + chip(590, 168, 50, '"4"', 'b2') +
      txt(360, 220, 'Na tela os dois aparecem como 1234, mas para o Python são tipos diferentes.', 'vs'),
      'Número e texto são tipos diferentes'),

    ops: () => wrap(720, 250,
      `<circle class="vbox acc" cx="360" cy="45" r="26"/>` + txt(360, 52, '*', 'vt big') +
      arr(345, 68, 285, 108) + arr(375, 68, 435, 108) +
      `<circle class="vbox b1" cx="270" cy="128" r="24"/>` + txt(270, 134, '4') +
      `<circle class="vbox acc" cx="450" cy="128" r="26"/>` + txt(450, 135, '//', 'vt big') +
      arr(438, 152, 400, 190) + arr(462, 152, 505, 190) +
      `<circle class="vbox b1" cx="385" cy="208" r="26"/>` + txt(385, 214, '453') +
      `<circle class="vbox b1" cx="520" cy="208" r="24"/>` + txt(520, 214, '7') +
      txt(560, 130, '453 // 7 = 64', 'vs', 'start') + txt(430, 40, '4 * 64 = 256', 'vs', 'start') +
      txt(40, 60, 'print(4 * (453 // 7))', 'vc', 'start') + txt(40, 90, 'Resolve de dentro', 'vs', 'start') + txt(40, 108, 'para fora (parênteses', 'vs', 'start') + txt(40, 126, 'primeiro).', 'vs', 'start'),
      'Árvore de uma expressão aritmética'),

    caixas: () => wrap(720, 240,
      txt(125, 28, 'alfa', 'vs') + box(60, 36, 130, 50, '1234', 'b1') +
      txt(275, 28, 'delta', 'vs') + box(210, 36, 130, 50, '5678', 'b1') +
      txt(425, 28, 'gama', 'vs') + box(360, 36, 130, 50, '"Beta"', 'b2') +
      txt(275, 120, 'alfa * delta  →  7006652', 'vc') +
      txt(90, 168, 'pontos', 'vs') + box(40, 176, 100, 44, '1000', 'b1') + arr(140, 198, 210, 198) +
      txt(300, 150, 'pontos = pontos + 275', 'vc') + box(215, 176, 170, 44, 'lê 1000, soma 275', 'acc') + arr(385, 198, 455, 198) +
      txt(505, 168, 'pontos', 'vs') + box(455, 176, 100, 44, '1275', 'b1') +
      txt(620, 160, 'O valor antigo', 'vs') + txt(620, 178, 'é descartado.', 'vs'),
      'Variáveis como caixas com nome'),

    leitura: () => wrap(720, 210,
      txt(85, 22, 'Painel de Entrada', 'vs') + box(20, 30, 130, 110, ['8', '10'], 'b1') +
      arr(150, 85, 200, 85) +
      box(200, 25, 290, 120, ['nota1 = int(input())', 'nota2 = int(input())', 'print(nota1 + nota2)'], 'code') +
      arr(490, 85, 545, 85) + txt(610, 22, 'Painel de Saída', 'vs') + box(545, 60, 130, 50, '18', 'b2') +
      txt(345, 175, 'Cada input() consome a próxima linha da entrada: 8 vai para nota1, 10 para nota2.', 'vs'),
      'Leitura de dados'),

    se: () => wrap(720, 260,
      box(30, 100, 200, 50, 'moedas = int(input())', 'code') + arr(230, 125, 250, 125) +
      dia(330, 125, 160, 90, 'moedas < 5 ?') +
      arr(410, 125, 470, 125) + txt(440, 115, 'sim', 'vs') + box(470, 100, 150, 50, 'moedas = 0', 'b1') +
      arr(330, 170, 330, 212) + txt(350, 195, 'não', 'vs') +
      `<line class="varr" x1="545" y1="150" x2="545" y2="232"/>` + arr(545, 232, 430, 232) +
      box(240, 212, 190, 40, 'print(moedas)', 'code') +
      txt(560, 40, 'se (condição) então', 'vs'),
      'Fluxo do se-então'),

    senao: () => wrap(720, 230,
      dia(360, 70, 190, 90, 'T >= 37 ?') +
      arr(265, 70, 200, 70) + txt(232, 60, 'não', 'vs') + box(30, 45, 170, 50, "print('normal')", 'b2') +
      arr(455, 70, 520, 70) + txt(488, 60, 'sim', 'vs') + box(520, 45, 170, 50, "print('febre')", 'b1') +
      txt(360, 160, 'Exatamente UM dos dois caminhos é executado.', 'vc') +
      txt(360, 190, 'se-então executa ou ignora · se-então-senão escolhe entre dois.', 'vs'),
      'Fluxo do se-então-senão'),

    elif: () => wrap(720, 300,
      dia(200, 50, 200, 76, 'nota >= 80 ?') + arr(300, 50, 420, 50) + txt(360, 40, 'sim', 'vs') + box(420, 28, 150, 44, "print('A')", 'b1') +
      arr(200, 88, 200, 112) + txt(222, 104, 'não', 'vs') +
      dia(200, 150, 200, 76, 'nota >= 50 ?') + arr(300, 150, 420, 150) + txt(360, 140, 'sim', 'vs') + box(420, 128, 150, 44, "print('B')", 'b1') +
      arr(200, 188, 200, 222) + txt(222, 210, 'não', 'vs') + box(120, 222, 160, 44, "else: print('C')", 'b2') +
      txt(630, 100, 'Só um ramo', 'vs') + txt(630, 120, 'executa.', 'vs') + txt(630, 160, 'A ordem', 'vs') + txt(630, 180, 'importa!', 'vs'),
      'Condições encadeadas (if / elif / else)'),

    logica: () => {
      const tab = (x0, title, fn) => {
        let s = txt(x0 + 105, 24, title, 'vc');
        const hdr = ['A', 'B', title.includes('and') ? 'A and B' : 'A or B'];
        hdr.forEach((h, i) => { s += box(x0 + i * 70, 36, 70, 30, h, 'acc', 'vs'); });
        [[1, 1], [1, 0], [0, 1], [0, 0]].forEach((r, j) => {
          const vals = [r[0], r[1], fn(r[0], r[1])];
          vals.forEach((v, i) => { s += box(x0 + i * 70, 66 + j * 30, 70, 30, v ? 'V' : 'F', v ? 'ok' : 'no', 'vs'); });
        });
        return s;
      };
      return wrap(720, 210, tab(50, 'e  (and)', (a, b) => a && b) + tab(400, 'ou  (or)', (a, b) => a || b), 'Tabelas-verdade de e / ou');
    },

    laco: () => wrap(720, 230,
      box(20, 75, 110, 50, 'início', 'b1') + arr(130, 100, 170, 100) +
      dia(250, 100, 160, 76, 'faltam voltas?') +
      arr(330, 100, 420, 100) + txt(375, 90, 'sim', 'vs') + box(420, 75, 190, 50, 'corpo do laço', 'acc') +
      path('M515 75 V28 H250 V62') +
      arr(250, 138, 250, 185) + txt(272, 165, 'não', 'vs') + box(180, 185, 140, 36, 'fim', 'b1') +
      txt(600, 28, 'repete', 'vs') + txt(520, 160, 'for count in range(N):', 'vc'),
      'Fluxo de um laço de repetição'),

    break: () => wrap(720, 250,
      box(20, 90, 160, 50, 'num = int(input())', 'code') + arr(180, 115, 240, 115) +
      dia(330, 115, 180, 84, 'num % 2 == 0 ?') +
      arr(420, 115, 480, 115) + txt(450, 105, 'sim', 'vs') + box(480, 85, 210, 60, ['resultado = num', 'break'], 'b1') +
      arr(585, 145, 585, 195) + box(500, 195, 180, 40, 'print(resultado)', 'code') +
      path('M330 157 V225 H100 V142') + txt(215, 215, 'não: próxima volta', 'vs'),
      'Interrompendo um laço com break'),

    for: () => wrap(720, 230,
      txt(40, 34, 'range(1, 4)', 'vc', 'start') + chip(200, 14, 56, '1', 'b1') + chip(262, 14, 56, '2', 'b1') + chip(324, 14, 56, '3', 'b1') + chip(386, 14, 56, '4', 'no') + txt(500, 36, '← o fim NÃO entra', 'vs', 'start') +
      txt(40, 94, 'range(3)', 'vc', 'start') + chip(200, 74, 56, '0', 'b2') + chip(262, 74, 56, '1', 'b2') + chip(324, 74, 56, '2', 'b2') + txt(500, 96, '← começa em 0, repete 3 vezes', 'vs', 'start') +
      txt(40, 154, 'range(1, N+1)', 'vc', 'start') + chip(200, 134, 56, '1', 'b1') + chip(262, 134, 56, '2', 'b1') + chip(324, 134, 56, '…', 'acc') + chip(386, 134, 56, 'N', 'b1') + txt(500, 156, '← de 1 até N', 'vs', 'start') +
      txt(360, 205, 'A variável de controle (i) assume um valor novo a cada volta.', 'vs'),
      'Como o for percorre os valores'),

    grade: () => {
      let s = '';
      for (let c = 1; c <= 5; c++) s += txt(80 + (c - 1) * 62, 24, 'col ' + c, 'vs');
      for (let l = 1; l <= 3; l++) {
        s += txt(26, 70 + (l - 1) * 52, 'lin ' + l, 'vs');
        for (let c = 1; c <= 5; c++) { const star = l === 2 && c === 5; s += box(52 + (c - 1) * 62, 38 + (l - 1) * 52, 56, 44, star ? '*' : '.', star ? 'b1' : '', 'vt big'); }
      }
      s += txt(400, 70, 'for linha in range(1, 4):', 'vc', 'start') + txt(420, 98, 'for coluna in range(1, 6):', 'vc', 'start') +
        txt(440, 126, "print('.', end='')", 'vc', 'start') + txt(420, 154, 'print()  ← muda de linha', 'vc', 'start') +
        txt(400, 196, 'laço de fora = linhas · laço de dentro = colunas', 'vs', 'start');
      return wrap(720, 215, s, 'Laços aninhados desenhando uma grade');
    },

    lista: () => wrap(720, 230,
      txt(40, 34, 'lista = []', 'vc', 'start') + box(200, 14, 90, 34, '[ ]', 'b2') +
      txt(40, 100, "lista.append('A')", 'vc', 'start') + box(200, 80, 60, 34, "'A'", 'b1') +
      txt(40, 150, "lista.append('B')", 'vc', 'start') +
      txt(40, 200, 'lista.append(12)', 'vc', 'start') + box(200, 130, 60, 34, "'A'", 'b1') + box(264, 130, 60, 34, "'B'", 'b1') +
      box(200, 180, 60, 34, "'A'", 'b1') + box(264, 180, 60, 34, "'B'", 'b1') + box(328, 180, 60, 34, '12', 'acc') +
      txt(520, 150, "print(lista)", 'vc') + txt(520, 180, "['A', 'B', 12]", 'vc') + txt(520, 205, 'append coloca no final', 'vs'),
      'Uma lista guarda vários valores em sequência')
  };
  return { get: k => (lib[k] ? lib[k]() : null) };
})();
