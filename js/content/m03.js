(window.MODULES = window.MODULES || []).push({
  id: 3, titulo: 'Expressões Aritméticas', icone: '➗', tempo: '50 min',
  saci: 'https://olimpiada.ic.unicamp.br/saci/cursos/python/3/', visual: 'ops',
  objetivos: [
    'Usar os operadores + - * // ** para fazer contas em Python',
    'Entender a divisão inteira (//) e o que ela descarta',
    'Prever o resultado de uma expressão usando a ordem das operações e os parênteses',
    'Traduzir uma expressão dos blocos (÷, ×, ^) para a notação do Python'
  ],
  resumo: `<h3>O computador é uma calculadora gigante</h3>
<p>Uma <b>expressão aritmética</b> combina números e operadores e produz um valor. Você pode colocar uma expressão dentro de um <code>print</code> e o Python calcula antes de escrever. No Blockly, o bloco <b>aritmética</b> tem dois encaixes, e cada encaixe aceita um número <i>ou outro bloco aritmética</i> — é assim que se montam contas maiores.</p>
<p>Atenção a duas diferenças entre a matemática da escola e o Python: a multiplicação é <code>*</code> (não ×) e a divisão que usamos é a <b>inteira</b>, escrita <code>//</code> (não ÷).</p>`,
  passos: [
    { t: 'O computador calcula', h: '<p>Dentro do <code>print</code>, uma expressão é calculada antes de ser mostrada.</p>', code: R`print(1234 + 567)` },
    { t: 'Os operadores do Python', h: '<table class="t"><thead><tr><th>Operação</th><th>Símbolo</th><th>Exemplo</th></tr></thead><tbody><tr><td>soma</td><td><code>+</code></td><td><code>7 + 3</code> → 10</td></tr><tr><td>subtração</td><td><code>-</code></td><td><code>7 - 3</code> → 4</td></tr><tr><td>multiplicação</td><td><code>*</code></td><td><code>7 * 3</code> → 21</td></tr><tr><td>divisão inteira</td><td><code>//</code></td><td><code>7 // 3</code> → 2</td></tr><tr><td>potência</td><td><code>**</code></td><td><code>2 ** 5</code> → 32</td></tr></tbody></table>', code: R`print(7 + 3)
print(7 - 3)
print(7 * 3)
print(7 // 3)
print(2 ** 5)` },
    { t: 'Divisão inteira: só a parte inteira', h: '<p>A divisão inteira devolve <b>só a parte inteira</b> do quociente e joga fora o resto. Pense em "quantas vezes cabe": em 10 // 4, o 4 cabe 2 vezes no 10.</p>', code: R`print(10 // 4)
print(5 // 3)
print(9 // 3)`, nota: 'Existe também a divisão com vírgula (<code>/</code>): <code>10 / 4</code> dá <code>2.5</code>. Neste curso usamos a inteira (<code>//</code>), que é a mais usada nos problemas de olimpíada.' },
    { t: 'Expressões dentro de expressões', h: '<p>Para calcular "4 vezes (453 dividido por 7)", encaixamos uma conta dentro da outra com <b>parênteses</b>. Compare o resultado com e sem parênteses:</p>', code: R`print(4 * (453 // 7))
print(4 * 453 // 7)`, nota: 'Na primeira, 453 // 7 = 64 e 4 × 64 = 256. Na segunda, 4 × 453 = 1812 e 1812 // 7 = 258. Os parênteses mudam o resultado!' },
    { t: 'A ordem das operações', h: '<p>Como na matemática: primeiro <code>**</code>, depois <code>*</code> e <code>//</code> (da esquerda para a direita), por último <code>+</code> e <code>-</code> (também da esquerda para a direita). Parênteses mandam em tudo.</p>', code: R`print(2 + 3 * 4)
print((2 + 3) * 4)
print(2 ** 3 * 2)
print(100 - 10 - 5)` },
    { t: 'Resolvendo um problema', h: '<p><b>Problema:</b> a Dona Rita reparte 110 balas entre 8 crianças e o gato Mingau, que recebe o <b>triplo</b> de uma criança. Quantas balas o Mingau recebe? Raciocínio: há 8 partes das crianças + 3 do gato = 11 partes iguais. Cada parte: 110 // 11 = 10. O Mingau fica com 3 partes.</p>', code: R`print(3 * (110 // 11))` }
  ],
  erros: [
    ['Usar <code>x</code> ou <code>×</code> para multiplicar', 'O Python só entende <code>*</code>. Escreva <code>4 * 5</code>.'],
    ['Usar <code>÷</code> ou <code>/</code> querendo divisão inteira', '<code>/</code> dá resultado decimal (<code>10 / 4</code> = 2.5). Para a inteira, use <code>//</code>.'],
    ['Usar <code>^</code> para potência', '<code>2 ^ 5</code> não dá 32 (dá 7: outra operação). Potência é <code>2 ** 5</code>.'],
    ['Esquecer o operador antes do parêntese: <code>4(453 // 7)</code>', 'Erro de tipo: o Python tenta "chamar" o 4 como se fosse uma função. Escreva <code>4 * (453 // 7)</code>.'],
    ['Esquecer parênteses e obter outro resultado', '<code>2 + 3 * 4</code> é 14, não 20. Se quer somar primeiro, escreva <code>(2 + 3) * 4</code>.']
  ],
  flash: [
    ['Símbolo da **multiplicação** em Python?', '`*`'],
    ['Símbolo da **divisão inteira**?', '`//`'],
    ['Símbolo da **potência**?', '`**` (e não `^`)'],
    ['Quanto vale `10 // 4`?', '`2`'],
    ['Quanto vale `5 // 3`?', '`1`'],
    ['O que é calculado primeiro: `*` ou `+`?', 'A multiplicação (`*`) vem antes da soma (`+`).'],
    ['Para que servem **parênteses** numa expressão?', 'Para forçar uma parte a ser calculada primeiro.'],
    ['O que é uma **expressão aritmética**?', 'Combinação de números e operadores que resulta em um valor.'],
    ['Como aninhar contas no **Blockly**?', 'Encaixando um bloco aritmética dentro do espaço de outro.'],
    ['`2 ^ 5` é potência em Python?', 'Não: dá 7. Use `2 ** 5` = 32.']
  ],
  mc: [
    ['Qual operador faz divisão inteira em Python?', ['/', '//', '%', '÷'], 1, '`//` descarta o resto.'],
    ['Quanto vale `17 // 5`?', ['3', '3.4', '4', '2'], 0, '5 cabe 3 vezes em 17 (3 × 5 = 15).'],
    ['Quanto vale `2 ** 4`?', ['8', '6', '16', '24'], 2, '2 × 2 × 2 × 2 = 16.'],
    ['Quanto vale `2 + 3 * 4`?', ['20', '14', '24', '9'], 1, 'Multiplicação primeiro: 3 × 4 = 12; depois 2 + 12.'],
    ['Quanto vale `(2 + 3) * 4`?', ['20', '14', '11', '24'], 0, 'Parênteses primeiro: 5 × 4.'],
    ['Quanto vale `100 // 7`?', ['14', '15', '14.28', '13'], 0, '7 × 14 = 98, sobram 2.'],
    ['Como escrever 4 × 5 em Python?', ['4 x 5', '4 * 5', '4 . 5', '4 ÷ 5'], 1, 'Multiplicação é `*`.'],
    ['Qual a saída de `print(9 // 2)`?', ['4.5', '4', '5', '9'], 1, '2 cabe 4 vezes em 9.'],
    ['`print(10 - 2 - 3)` imprime…', ['11', '5', '7', '15'], 1, 'Da esquerda para a direita: 8 e depois 5.'],
    ['Qual expressão vale 20?', ['(2 + 3) * 4', '2 + 3 * 4', '2 * 3 + 4', '2 + 3 + 4'], 0, '5 × 4 = 20; as outras valem 14, 10 e 9.'],
    ['`print(2 ^ 5)` em Python imprime…', ['32', '7', '10', 'Erro'], 1, '`^` não é potência; use `**`.'],
    ['Qual a ordem de prioridade (da maior para a menor)?', ['+ e −, depois * e //, depois **', '**, depois * e //, depois + e −', '* e //, depois **, depois + e −', 'Todas iguais'], 1, 'Potência, multiplicação/divisão, soma/subtração.'],
    ['Em `4 * (453 // 7)`, o que é calculado primeiro?', ['4 * 453', '453 // 7', '4 * 7', 'A soma'], 1, 'O que está entre parênteses.'],
    ['221 moedas divididas igualmente em 13 partes dão…', ['221 // 13 = 17', '221 // 13 = 18', '221 * 13', '221 − 13'], 0, '13 × 17 = 221.'],
    ['No Blockly, o bloco aritmética tem…', ['um espaço', 'dois espaços que aceitam números ou outros blocos aritmética', 'nenhum espaço', 'três espaços'], 1, 'Assim se montam expressões grandes.'],
    ['`print(7 // 2 * 2)` imprime…', ['7', '6', '3', '4'], 1, '7 // 2 = 3; depois 3 × 2 = 6.'],
    ['Quanto vale `3 + 4 * 2 - 1`?', ['13', '10', '9', '14'], 1, '4 × 2 = 8; 3 + 8 − 1 = 10.'],
    ['O que o Python faz com `print(1234 + 567)`?', ['Imprime o texto', 'Calcula e imprime 1801', 'Dá erro', 'Imprime 1234567'], 1, 'Os dois são números: a soma é calculada.']
  ],
  vf: [
    ['Em Python, `10 // 4` vale 2.', true, 'A divisão inteira descarta o resto: 2,5 vira 2.'],
    ['`5 // 3` vale 2.', false, 'Vale 1: o 3 cabe uma vez no 5.'],
    ['A multiplicação usa o símbolo `*`.', true, 'É o símbolo do Python.'],
    ['O símbolo `^` calcula potência em Python.', false, 'Potência é `**`. O `^` faz outra coisa.'],
    ['Parênteses podem mudar o resultado de uma expressão.', true, 'Eles forçam a ordem do cálculo.'],
    ['`2 + 3 * 4` vale 20.', false, 'Vale 14: multiplicação antes da soma.'],
    ['Uma expressão pode conter outra expressão dentro.', true, 'É o que fazemos com parênteses e blocos aninhados.'],
    ['`4 * 453 // 7` e `4 * (453 // 7)` sempre dão o mesmo resultado.', false, 'Dão 258 e 256. A ordem muda o resultado.'],
    ['`9 // 3` vale 3.', true, 'A divisão é exata.'],
    ['Em Python escrevemos × para multiplicar.', false, 'Só `*` funciona.'],
    ['`2 ** 3` vale 8.', true, '2 × 2 × 2.'],
    ['Números e expressões podem ser impressos com `print` sem aspas.', true, 'Sem aspas, o Python calcula o valor antes de imprimir.']
  ],
  pred: [
    { code: R`print(8 + 2 * 5)`, out: '18', expl: '2 × 5 = 10; 8 + 10 = 18.' },
    { code: R`print((8 + 2) * 5)`, out: '50', expl: 'Parênteses primeiro: 10 × 5.' },
    { code: R`print(17 // 5)
print(17 // 4)`, out: '3\n4', expl: '5 cabe 3 vezes em 17; 4 cabe 4 vezes.' },
    { code: R`print(2 ** 3 + 1)`, out: '9', expl: '2 ** 3 = 8; 8 + 1 = 9.' },
    { code: R`print(100 - 4 * 5 // 2)`, out: '90', expl: '4 × 5 = 20; 20 // 2 = 10; 100 − 10 = 90.' },
    { code: R`print(3 * (4 + 5) - 1)`, out: '26', expl: '4 + 5 = 9; 3 × 9 = 27; 27 − 1 = 26.' }
  ],
  caderno: [
    { q: 'Calcule no papel: (a) <code>6 + 4 * 2</code> (b) <code>(6 + 4) * 2</code> (c) <code>20 // 6</code> (d) <code>3 ** 2 + 1</code>', a: '(a) 14 · (b) 20 · (c) 3 · (d) 10.' },
    { q: 'Escreva em Python: (a) o dobro de 35 menos 10; (b) a metade inteira de 99.', a: '(a) <code>print(2 * 35 - 10)</code> → 60 · (b) <code>print(99 // 2)</code> → 49.' },
    { q: 'Uma caixa guarda 12 ovos. Quantas caixas <b>completas</b> dá para encher com 100 ovos? Escreva a expressão.', a: '<code>print(100 // 12)</code> → 8 caixas completas (sobram 4 ovos).' },
    { q: 'Por que <code>2 ^ 5</code> não dá 32 em Python? Como se escreve corretamente?', a: 'O símbolo <code>^</code> faz outra operação (e o resultado é 7). A potência se escreve <code>2 ** 5</code>, que vale 32.' }
  ],
  pbl: {
    titulo: 'Troco da padaria',
    cenario: '<p>Na padaria, você compra <b>3 pães de R$ 2</b> e <b>2 sucos de R$ 5</b> e paga com uma nota de <b>R$ 50</b>. Escreva um programa que imprime, em duas linhas, o <b>total da compra</b> e o <b>troco</b> (somente os números), usando expressões aritméticas.</p>',
    etapas: ['Monte a expressão do total: 3 pães × preço + 2 sucos × preço.', 'Imprima o total.', 'Monte a expressão do troco: 50 menos o total (cuidado com parênteses).', 'Imprima o troco e confira.'],
    dicas: ['Total = 3 * 2 + 2 * 5.', 'No troco, subtraia o total inteiro: 50 - (3 * 2 + 2 * 5).'],
    starter: '# Troco da padaria\n',
    solucao: R`print(3 * 2 + 2 * 5)
print(50 - (3 * 2 + 2 * 5))`,
    porque: 'Os parênteses garantem que o total seja calculado antes da subtração. Sem eles, `50 - 3 * 2 + 2 * 5` daria outro resultado.',
    tests: [['', '16\n34']]
  },
  desafios: [
    {
      titulo: 'Divisão do Tesouro',
      enun: '<p>O Capitão Olho Roxo e seus <b>onze marinheiros</b> acham <b>221 moedas de ouro</b> idênticas. Cada marinheiro recebe a mesma quantidade, e o Capitão recebe o <b>dobro</b> de um marinheiro. A divisão é perfeita: não sobra nem falta moeda. Escreva um programa que imprime quantas moedas o Capitão recebeu.</p>',
      entrada: 'Não há entrada.', saida: 'Uma linha com um número inteiro.',
      exemplos: [['', '34']],
      starter: '# Aula 3 - Divisão do Tesouro\n',
      solucao: R`print(2 * (221 // 13))`,
      porque: 'São 11 marinheiros + 2 partes do Capitão = 13 partes iguais. Cada parte vale 221 // 13 = 17, e o Capitão fica com 2 × 17 = 34.',
      tests: [['', '34']],
      dicas: ['Quantas "partes" iguais existem no total? O Capitão vale duas.', 'Calcule o valor de uma parte com `//` e multiplique por 2.']
    }
  ]
});
