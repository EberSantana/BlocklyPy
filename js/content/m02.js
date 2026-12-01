(window.MODULES = window.MODULES || []).push({
  id: 2, titulo: 'Escrevendo Números', icone: '🔢', tempo: '40 min',
  saci: 'https://olimpiada.ic.unicamp.br/saci/cursos/python/2/', visual: 'tipos',
  objetivos: [
    'Escrever várias linhas de saída com mais de um print',
    'Imprimir números inteiros (sem aspas)',
    'Diferenciar número (int) de texto (str)',
    'Perceber que 1234 e "1234" parecem iguais na tela, mas são tipos diferentes'
  ],
  resumo: `<h3>Números e textos não são a mesma coisa</h3>
<p>O Python guarda números e textos de formas diferentes na memória. Cada forma é um <b>tipo</b>. O número inteiro é o tipo <code>int</code>; o texto é o tipo <code>str</code> (de <i>string</i>, "cadeia de caracteres"). Na tela, <code>1234</code> e <code>"1234"</code> até parecem iguais, mas só com o primeiro dá para fazer contas. Nesta aula você vai treinar a escrever as duas coisas — e perceber a diferença.</p>`,
  passos: [
    { t: 'Mais linhas na saída', h: '<p>Para escrever várias linhas, use um <code>print</code> para cada uma, um embaixo do outro. No Blockly: um bloco <b>imprima</b> encaixado embaixo do outro.</p>', code: R`print("O sol nasceu")
print("O dia começou")
print("Hora de aprender")
print("E de programar")` },
    { t: 'Números não levam aspas', h: '<p>Para imprimir um número inteiro, escreva-o direto, sem aspas. Números negativos têm o sinal de menos na frente.</p>', code: R`print(1234)
print(-7)
print(0)`, nota: 'No Blockly, o <b>bloco número</b> representa um inteiro; encaixe-o dentro de um bloco imprima.' },
    { t: 'Número 1234 × texto "1234"', h: '<p>Os dois comandos abaixo mostram a mesma coisa na tela. Para ver a diferença, peça ao Python o <b>tipo</b> de cada valor com <code>type(...)</code>.</p>', code: R`print(1234)
print("1234")
print(type(1234))
print(type("1234"))`, nota: '<code>int</code> = número inteiro; <code>str</code> = texto. Guarde esses dois nomes!' },
    { t: 'Misturando textos e números', h: '<p>Num programa real é comum alternar linhas de texto e de números. Cada tipo ganha seu próprio <code>print</code>.</p>', code: R`print("Código do cofre:")
print(4081)
print("Código reserva:")
print(1357)` },
    { t: 'Por que a diferença importa?', h: '<p>Porque com <b>números</b> o Python calcula, e com <b>textos</b> ele só repete o que está escrito. Compare:</p>', code: R`print(2 + 3)
print("2 + 3")`, nota: 'Na próxima aula você vai explorar as contas. Por enquanto, guarde: o que está entre aspas é texto.' }
  ],
  erros: [
    ['Escrever <code>print(1,234)</code> para mil duzentos e trinta e quatro', 'A vírgula separa dois valores: sai <code>1 234</code>. Escreva <code>1234</code>, sem pontos nem vírgulas.'],
    ['Escrever <code>print(007)</code>', 'Python 3 não aceita zeros à esquerda em inteiros (<code>SyntaxError</code>). Se precisar dos zeros, use texto: <code>"007"</code>.'],
    ['Colocar aspas num número que será usado em conta', '<code>"7259"</code> é texto: não dá para somar ou multiplicar como número.'],
    ['Errar uma letra ou espaço de um texto exigido', 'O texto precisa sair <b>idêntico</b> ao pedido: maiúsculas, acentos, espaços e pontuação.'],
    ['Esquecer um print e perder uma linha da saída', 'Conte as linhas pedidas e confira se há um print para cada uma.']
  ],
  flash: [
    ['Como escrever **várias linhas** de saída?', 'Um `print` para cada linha.'],
    ['O que é **tipo** de um valor?', 'A forma como ele é guardado e tratado: `int` (inteiro), `str` (texto)…'],
    ['Como o Python reconhece um **texto**?', 'Ele está entre aspas.'],
    ['Como imprimir o número 1234?', '`print(1234)` — sem aspas.'],
    ['`print(1234)` e `print("1234")`: diferença?', 'Mesma aparência na tela; o primeiro é `int`, o segundo é `str`.'],
    ['Qual função mostra o tipo de um valor?', '`type(valor)`'],
    ['O que `print(2 + 3)` mostra?', '`5`'],
    ['O que `print("2 + 3")` mostra?', '`2 + 3` — texto não é calculado.'],
    ['Como escrever mil duzentos e trinta e quatro?', '`1234`, sem pontos ou vírgulas.'],
    ['Por que `007` dá erro?', 'Python 3 não aceita zeros à esquerda num inteiro. Use o texto `"007"`.']
  ],
  mc: [
    ['Como imprimir o número 987 (e não o texto)?', ['print("987")', 'print(987)', 'print[987]', 'imprima 987'], 1, 'Número vai sem aspas.'],
    ['Quantos comandos print são necessários para uma saída de 4 linhas?', ['1', '2', '4', '8'], 2, 'Um print por linha.'],
    ['Qual destes valores é um texto?', ['42', '"42"', '-3', '0'], 1, 'As aspas indicam texto.'],
    ['Qual a saída de `print("2 + 3")`?', ['5', '2 + 3', 'Erro', '"2 + 3"'], 1, 'Texto não é calculado.'],
    ['Qual a saída de `print(2 + 3)`?', ['5', '2 + 3', 'Erro', '23'], 0, 'Com números, o Python calcula.'],
    ['Qual é o tipo do valor 1234 (sem aspas)?', ['str', 'int', 'texto', 'lista'], 1, 'Número inteiro = int.'],
    ['Qual é o tipo do valor "1234"?', ['int', 'str', 'número', 'bool'], 1, 'Entre aspas, é texto: str.'],
    ['Qual linha dá erro em Python 3?', ['print(007)', 'print(7)', 'print("007")', 'print(70)'], 0, 'Zeros à esquerda não são permitidos em inteiros.'],
    ['O que `print(1,234)` mostra?', ['1234', '1 234', '1.234', 'Erro'], 1, 'A vírgula separa dois valores, que o print escreve separados por espaço.'],
    ['Quais comandos produzem as linhas `Ok` e `15`?', ['print("Ok") e depois print(15)', 'print(Ok) e depois print(15)', 'print("Ok" 15)', 'print Ok 15'], 0, 'Texto entre aspas; número sem aspas; um print por linha.'],
    ['O que há de diferente, na tela, entre `print(1234)` e `print("1234")`?', ['Nada, mas os tipos são diferentes', 'O primeiro mostra aspas', 'O segundo dá erro', 'O primeiro é maior'], 0, 'Parecem iguais, mas são int e str.'],
    ['Por que a diferença entre número e texto importa?', ['Muda a cor da saída', 'Números permitem cálculos; textos são só repetidos', 'Não importa', 'Só vale no Blockly'], 1, 'Com int o Python faz contas.'],
    ['No Blockly, qual bloco representa um número inteiro?', ['bloco texto', 'bloco número', 'bloco imprima', 'bloco aritmética'], 1, 'O bloco número guarda um inteiro.'],
    ['Qual bloco deve estar dentro do imprima para escrever uma palavra?', ['bloco número', 'bloco texto', 'bloco se', 'nenhum'], 1, 'O bloco texto carrega a palavra.'],
    ['Para escrever as 4 linhas de um poema no Blockly…', ['encaixa-se um bloco imprima embaixo do outro', 'usa-se um só bloco imprima', 'usam-se só blocos número', 'não é possível'], 0, 'Um imprima por linha, empilhados.'],
    ['`print(-7)` imprime…', ['-7', '7', 'Erro', '"-7"'], 0, 'Números negativos são inteiros válidos.'],
    ['O que acontece com `print("Olá)`?', ['Imprime Olá', 'SyntaxError: aspas sem fechar', 'Imprime uma linha vazia', 'Nada'], 1, 'Toda aspa aberta precisa ser fechada.'],
    ['Para que serve `type()`?', ['Colorir a saída', 'Mostrar o tipo de um valor', 'Imprimir texto', 'Apagar variáveis'], 1, '`type(1234)` mostra `<class \'int\'>`.']
  ],
  vf: [
    ['`print("7259")` e `print(7259)` mostram o mesmo na tela.', true, 'Na tela, sim; o que muda é o tipo do valor.'],
    ['O valor `"7259"` é um número inteiro.', false, 'Entre aspas é texto (str).'],
    ['Cada print escreve em uma nova linha.', true, 'O print termina mudando de linha.'],
    ['Podemos escrever `1.000` para representar mil como inteiro.', false, 'O ponto é separador decimal em Python: `1.000` é o decimal 1.0.'],
    ['`print(2 + 3)` imprime 5.', true, 'Com números, o Python calcula a expressão.'],
    ['`print("2 + 3")` imprime 5.', false, 'Texto não é calculado: imprime `2 + 3`.'],
    ['Python 3 aceita `007` como número inteiro.', false, 'Zeros à esquerda geram SyntaxError.'],
    ['Todo texto em Python deve estar entre aspas.', true, 'Aspas simples ou duplas.'],
    ['Números negativos como -7 são inteiros válidos.', true, 'int inclui negativos e zero.'],
    ['Um texto pode ser escrito com aspas simples ou duplas.', true, '`\'oi\'` e `"oi"` são equivalentes.'],
    ['`print(1,234)` imprime o número mil duzentos e trinta e quatro.', false, 'Imprime `1 234`: dois valores separados.'],
    ['Tipos diferentes são guardados de formas diferentes na memória.', true, 'Por isso existem os tipos.']
  ],
  pred: [
    { code: R`print(1234)
print("1234")`, out: '1234\n1234', expl: 'Mesma aparência; tipos diferentes.' },
    { code: R`print(2 + 3)
print("2 + 3")`, out: '5\n2 + 3', expl: 'O primeiro é conta; o segundo é só texto.' },
    { code: R`print("Placar")
print(3)
print("x")
print(1)`, out: 'Placar\n3\nx\n1', expl: 'Quatro print, quatro linhas.' },
    { code: R`print(type(5))
print(type("5"))`, out: "<class 'int'>\n<class 'str'>", expl: '`type` revela o tipo de cada valor.' },
    { code: R`print(10 - 4)
print("10 - 4")
print(10)`, out: '6\n10 - 4\n10', expl: 'Só a primeira linha é calculada.' },
    { code: R`print(1,234)`, out: '1 234', expl: 'Duas informações (1 e 234) separadas por espaço.' }
  ],
  caderno: [
    { q: 'Escreva os comandos para imprimir três linhas: <code>Fruta:</code>, o número <code>12</code> e <code>bananas</code>.', a: '<code>print("Fruta:")</code>, <code>print(12)</code>, <code>print("bananas")</code> — o número sem aspas, os textos com aspas.' },
    { q: 'Classifique cada valor como número (int) ou texto (str): <code>15</code>, <code>"15"</code>, <code>"Maria"</code>, <code>-3</code>, <code>"-3"</code>, <code>0</code>.', a: '<b>int:</b> 15, -3, 0. <b>str:</b> "15", "Maria", "-3". As aspas é que decidem.' },
    { q: 'O que cada comando imprime? (a) <code>print(8 + 1)</code> (b) <code>print("8 + 1")</code> (c) <code>print(8)</code>', a: '(a) 9 · (b) 8 + 1 · (c) 8.' },
    { q: 'Explique com suas palavras por que 1234 e "1234" não são a mesma coisa para o computador, mesmo parecendo iguais na tela.', a: 'Um é um número inteiro, que pode entrar em contas; o outro é uma sequência de caracteres ("1", "2", "3", "4"), guardada de outra forma e usada como texto. O Python trata cada um com regras diferentes.' }
  ],
  pbl: {
    titulo: 'Placar da quadra',
    cenario: '<p>O placar eletrônico da quadra precisa mostrar o resultado final em <b>quatro linhas</b>:</p><pre class="code">Placar final:\n21\nx\n17</pre><p>Escreva o programa, lembrando de usar <b>aspas só nos textos</b> e deixar os números sem aspas.</p>',
    etapas: ['Identifique quais linhas são texto e quais são números.', 'Escreva um `print` para cada linha.', 'Execute e compare com o modelo.'],
    dicas: ['Linhas 1 e 3 são texto; linhas 2 e 4 são números.', 'O teste só compara o que aparece, mas treine do jeito certo: número sem aspas.'],
    starter: '# Placar da quadra\n',
    solucao: R`print("Placar final:")
print(21)
print("x")
print(17)`,
    tests: [['', 'Placar final:\n21\nx\n17']]
  },
  desafios: [
    {
      titulo: 'Digite sua senha',
      enun: '<p>Escreva um programa que produza <b>quatro linhas</b>: o texto <code>Digite sua senha:</code>, o número <code>7259</code>, o texto <code>Senha errada, tente novamente:</code> e o número <code>2795</code>.</p>',
      entrada: 'Não há entrada.', saida: 'Quatro linhas, na ordem pedida.',
      exemplos: [['', 'Digite sua senha:\n7259\nSenha errada, tente novamente:\n2795']],
      starter: '# Aula 2 - Digite sua senha\n',
      solucao: R`print("Digite sua senha:")
print(7259)
print("Senha errada, tente novamente:")
print(2795)`,
      tests: [['', 'Digite sua senha:\n7259\nSenha errada, tente novamente:\n2795']],
      dicas: ['Quatro linhas de saída = quatro print.', 'Textos entre aspas; números sem aspas.', 'Confira cada letra, espaço e pontuação do texto.']
    }
  ]
});
