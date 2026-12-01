(window.MODULES = window.MODULES || []).push({
  id: 5, titulo: 'Leitura de número inteiro', icone: '⌨️', tempo: '50 min',
  saci: 'https://olimpiada.ic.unicamp.br/saci/cursos/python/5/', visual: 'leitura',
  objetivos: [
    'Entender o que é entrada de dados e o papel do Painel de Entrada',
    'Ler números inteiros com int(input())',
    'Saber que cada leitura consome a próxima linha da entrada',
    'Combinar leitura, variáveis e contas para resolver um problema completo'
  ],
  resumo: `<h3>Programas que funcionam para qualquer dado</h3>
<p><b>Entrada</b> é toda informação que o programa recebe do mundo exterior: teclado, mouse, arquivos, voz… Até agora, os valores estavam escritos dentro do código. Um programa de verdade <b>lê</b> os dados, para funcionar com qualquer valor sem mudar o código.</p>
<p>No ambiente do curso, os dados que o programa vai ler ficam no <b>Painel de Entrada</b>, <b>um valor por linha</b>. Cada vez que o programa executa uma leitura, ele pega a <b>próxima linha</b>, na ordem.</p>`,
  passos: [
    { t: 'Lendo um número', h: '<p>O comando <code>input()</code> lê uma linha da entrada. Como ele devolve <b>texto</b>, usamos <code>int(...)</code> em volta para converter em número inteiro. Em geral, guardamos o número lido numa variável.</p>', code: R`x = int(input())
print(x * 2)`, stdin: '21', nota: 'Mude o número no Painel de Entrada do laboratório: o mesmo programa responde a qualquer valor.' },
    { t: 'Lendo dois números: uma linha para cada', h: '<p>A primeira leitura pega a primeira linha, a segunda leitura pega a segunda linha, e assim por diante.</p>', code: R`nota1 = int(input())
nota2 = int(input())
print(nota1 + nota2)`, stdin: '8\n10' },
    { t: 'Por que o int(...)?', h: '<p><code>input()</code> sempre devolve <b>texto</b>. Somar dois textos <b>junta</b> os dois (concatenação); só depois de converter com <code>int</code> eles viram números e a soma é aritmética.</p>', code: R`a = input()
b = input()
print(a + b)
print(int(a) + int(b))`, stdin: '3\n4', nota: 'Aqui o resultado "34" é a junção de dois textos. Em problemas, quase sempre usamos <code>int(input())</code> direto.' },
    { t: 'Resolvendo um problema com os dados lidos', h: '<p>Um programa típico tem três partes: <b>ler</b> os dados, <b>calcular</b> e <b>imprimir</b>. Exemplo: ler a altura e a largura de uma sala e imprimir a área.</p>', code: R`altura = int(input())
largura = int(input())
print(altura * largura)`, stdin: '6\n4' },
    { t: 'Leitura no Blockly', h: '<p>No menu <b>Entrada/Saída</b> está o bloco <b>leia número</b>. Normalmente você encaixa esse bloco numa <b>atribuição</b> de variável, como em <code>nota1 = int(input())</code>. Monte, no <a href="#/lab">Laboratório</a>, o programa que soma dois números lidos e veja o Python gerado.</p>' }
  ],
  erros: [
    ['Esquecer o <code>int</code>: <code>n = input()</code> e depois <code>n + 1</code>', '<code>TypeError</code>: não dá para somar texto com número. Use <code>n = int(input())</code>.'],
    ['Ler mais valores do que existem na entrada', '<code>EOFError</code>: o Painel de Entrada tem menos linhas do que o programa lê.'],
    ['Digitar dois números na mesma linha (<code>8 10</code>)', '<code>ValueError</code>: int() espera uma linha com um só número. Leitura de vários valores por linha vem mais adiante.'],
    ['Escrever o valor no código (<code>x = 5</code>) em vez de ler', 'Passa no exemplo, mas falha nos outros testes. O programa deve <b>ler</b> a entrada.'],
    ['Trocar a ordem das leituras', 'A primeira leitura recebe a primeira linha. Se o enunciado diz "primeiro N, depois M", leia nessa ordem.']
  ],
  flash: [
    ['O que é **entrada** de dados?', 'Toda informação que o programa recebe do mundo exterior.'],
    ['Onde ficam os dados que o programa vai ler?', 'No Painel de Entrada, um valor por linha.'],
    ['O que `int(input())` faz?', 'Lê a próxima linha da entrada e converte em número inteiro.'],
    ['O que o `input()` devolve?', 'Sempre um texto (str).'],
    ['O que a 2ª leitura recebe?', 'A segunda linha da entrada (cada leitura pega a próxima).'],
    ['O que é `EOFError`?', 'Fim da entrada: o programa tentou ler mais linhas do que existem.'],
    ['`"3" + "4"` resulta em…', '`"34"` — junta os textos.'],
    ['`int("3") + int("4")` resulta em…', '`7`'],
    ['Três partes de um programa típico', 'Ler os dados, calcular, imprimir.'],
    ['Bloco do Blockly para entrada', '“leia número” (menu Entrada/Saída).']
  ],
  mc: [
    ['O que faz `int(input())`?', ['Imprime um número', 'Lê uma linha e converte em número inteiro', 'Cria uma lista', 'Soma 1'], 1, 'input() lê o texto; int() converte.'],
    ['Cada vez que `input()` é executado ele lê…', ['todas as linhas', 'a próxima linha da entrada', 'sempre a primeira linha', 'nenhuma linha'], 1, 'As leituras vão consumindo as linhas em ordem.'],
    ['Com entrada 8 e 10 (uma por linha), em `nota1 = int(input())` e `nota2 = int(input())`, nota2 vale…', ['8', '10', '18', '0'], 1, 'A segunda leitura pega a segunda linha.'],
    ['O que `input()` devolve (sem `int`)?', ['Um inteiro', 'Um texto', 'Uma lista', 'None'], 1, 'Sempre texto (str).'],
    ['Qual alternativa lê um número e imprime o dobro dele?', ['x = int(input()) e print(x * 2)', 'print(input() * 2)', 'print(int * 2)', 'x = input e print(x * 2)'], 0, '`input() * 2` repetiria o texto (21 viraria 2121).'],
    ['Se a entrada tem uma só linha e o programa chama `input()` duas vezes, ocorre…', ['nada', 'EOFError', 'imprime 0', 'a mesma linha é lida de novo'], 1, 'Acabaram as linhas da entrada.'],
    ['Com entrada 3 e 4, `a = input()`, `b = input()`, `print(a + b)` imprime…', ['7', '34', 'Erro', 'a + b'], 1, 'Textos são concatenados.'],
    ['Em qual painel aparecem os dados que o programa vai ler?', ['Painel de Saída', 'Painel de Entrada', 'Painel de Blocos', 'Painel de Erros'], 1, 'No Painel de Entrada.'],
    ['No Blockly, o bloco "leia número" fica no menu…', ['Entrada/Saída', 'Laços', 'Lógica', 'Listas'], 0, 'Junto do imprima.'],
    ['Com entrada 30 e 18, o programa que imprime a primeira menos a segunda mostra…', ['12', '48', '-12', '18'], 0, '30 − 18 = 12.'],
    ['Com entrada 27 e 30, "primeira menos segunda" mostra…', ['3', '-3', '57', '0'], 1, '27 − 30 = −3.'],
    ['Qual linha de entrada faz `int(input())` dar erro?', ['25', '-4', 'abc', '0'], 2, '"abc" não é um número.'],
    ['Se a entrada tem "8 10" numa só linha, `int(input())` …', ['lê 8 normalmente', 'dá ValueError', 'lê só o 10', 'soma os dois'], 1, 'A linha inteira "8 10" não é um inteiro.'],
    ['Com entrada 5 e 9, `x = int(input())`, `y = int(input())`, `print(x - y)` imprime…', ['4', '-4', '14', '59'], 1, '5 − 9 = −4.'],
    ['Por que os programas leem a entrada em vez de ter os valores no código?', ['Para ficar mais lento', 'Para funcionar com qualquer dado sem mudar o código', 'Para evitar variáveis', 'Porque o print exige'], 1, 'O mesmo programa resolve infinitos casos.'],
    ['Com duas leituras e entrada 7 e 2, a primeira variável vale…', ['2', '7', '72', '9'], 1, 'Primeira leitura = primeira linha.'],
    ['Quanto vale `int("42") + 1`?', ['43', '421', 'Erro', '"43"'], 0, '`int` converte o texto em número 42.'],
    ['Se a 1ª linha é N (desejada) e a 2ª é M (lida), a diferença "desejada − lida" é…', ['M - N', 'N - M', 'N + M', 'N * M'], 1, 'N − M.']
  ],
  vf: [
    ['`input()` devolve sempre um texto.', true, 'Por isso usamos `int(...)` para converter em número.'],
    ['Cada execução de `int(input())` lê a próxima linha da entrada.', true, 'As leituras seguem a ordem das linhas.'],
    ['Se a entrada tem 2 linhas e o programa tenta ler 3, ele termina normalmente.', false, 'Ocorre EOFError: a entrada acabou.'],
    ['`int("5")` converte o texto "5" no número 5.', true, 'É a conversão básica.'],
    ['`"3" + "4"` resulta em 7.', false, 'Resulta em `"34"`: textos são juntados.'],
    ['Podemos digitar `8 10` na mesma linha e ler com `int(input())`.', false, 'A linha "8 10" não é um inteiro: ValueError.'],
    ['Escrever os valores no código serve tão bem quanto ler a entrada.', false, 'Os testes usam outros valores; o programa precisa ler.'],
    ['No Blockly, o bloco "leia número" fica no menu Entrada/Saída.', true, 'Ao lado do imprima.'],
    ['A ordem das leituras importa.', true, 'A primeira leitura recebe a primeira linha.'],
    ['`int(input())` só funciona se a linha tiver apenas um número inteiro.', true, 'Espaços extras ou outros caracteres causam erro.'],
    ['O Painel de Entrada mostra o que o programa vai escrever.', false, 'Isso é o Painel de Saída.'],
    ['Um programa que lê N e M e imprime N − M precisa de duas leituras.', true, 'Uma para cada valor.']
  ],
  pred: [
    { code: R`x = int(input())
print(x * 2)`, stdin: '21', out: '42', expl: '21 × 2 = 42.' },
    { code: R`a = int(input())
b = int(input())
print(a - b)`, stdin: '30\n18', out: '12', expl: 'a = 30 e b = 18: 30 − 18.' },
    { code: R`a = input()
b = input()
print(a + b)`, stdin: '3\n4', out: '34', expl: 'Sem `int`, os valores são textos: concatenação.' },
    { code: R`a = int(input())
b = int(input())
print(a)
print(b)
print(a + b)`, stdin: '5\n9', out: '5\n9\n14', expl: 'Três linhas de saída.' },
    { code: R`n = int(input())
print(n // 2)
print(n * n)`, stdin: '9', out: '4\n81', expl: '9 // 2 = 4 e 9 × 9 = 81.' },
    { code: R`d = int(input())
m = int(input())
print(d - m)`, stdin: '27\n30', out: '-3', expl: '27 − 30 = −3.' }
  ],
  caderno: [
    { q: 'Com a entrada <code>12</code> e <code>5</code> (uma por linha), o que o programa <code>a = int(input())</code>, <code>b = int(input())</code>, <code>print(a * b)</code>, <code>print(a - b)</code>, <code>print(a // b)</code> imprime?', a: '60, depois 7, depois 2 (12 × 5 = 60; 12 − 5 = 7; 12 // 5 = 2).' },
    { q: 'Escreva um programa que lê o <b>preço unitário</b> e a <b>quantidade</b> (cada um numa linha) e imprime o <b>total</b>.', a: '<code>preco = int(input())</code> / <code>qtd = int(input())</code> / <code>print(preco * qtd)</code>.' },
    { q: 'Por que <code>input() + 1</code> dá erro? Como corrigir?', a: 'Porque <code>input()</code> devolve texto e não se soma texto com número. Corrija com <code>int(input()) + 1</code>.' },
    { q: 'Invente uma entrada (duas linhas) e a saída correspondente para um programa que lê N e imprime <code>N * N + 1</code>.', a: 'Exemplo: entrada <code>5</code> → saída <code>26</code> (5 × 5 + 1). A entrada de teste tem uma linha, pois o programa lê só N.' }
  ],
  pbl: {
    titulo: 'Média da turma (parte inteira)',
    cenario: '<p>A professora lança <b>três notas</b> de um aluno, cada uma numa linha. Escreva um programa que lê as três notas e imprime, em duas linhas: a <b>soma</b> das notas e a <b>média inteira</b> (soma dividida por 3, só a parte inteira).</p>',
    etapas: ['Leia as três notas em três variáveis.', 'Calcule a soma e guarde numa variável.', 'Imprima a soma.', 'Imprima a soma // 3.'],
    dicas: ['Três leituras: `n1 = int(input())` …', 'Guardar a soma numa variável evita repetir a conta.', 'A média inteira usa `//`.'],
    starter: '# Média da turma\n',
    solucao: R`n1 = int(input())
n2 = int(input())
n3 = int(input())
soma = n1 + n2 + n3
print(soma)
print(soma // 3)`,
    tests: [['6\n7\n8', '21\n7'], ['10\n9\n9', '28\n9'], ['0\n0\n1', '1\n0']]
  },
  desafios: [
    {
      titulo: 'Bola Murcha',
      enun: '<p>Você vai programar uma bomba automática que enche bolas. Dadas a <b>pressão desejada</b> N e a <b>pressão lida</b> M, imprima a diferença entre elas (desejada menos lida).</p>',
      entrada: 'Duas linhas: `N` (pressão desejada) e `M` (pressão lida), com 1 ≤ N, M ≤ 40.', saida: 'Uma linha com N − M.',
      exemplos: [['30\n18', '12'], ['27\n27', '0'], ['27\n30', '-3']],
      starter: '# Aula 5 - Bola Murcha\n',
      solucao: R`desejada = int(input())
medida = int(input())
print(desejada - medida)`,
      tests: [['30\n18', '12'], ['27\n27', '0'], ['27\n30', '-3'], ['40\n1', '39']],
      dicas: ['Leia o primeiro número (desejada) e depois o segundo (lida).', 'Imprima desejada − lida: o resultado pode ser negativo.']
    }
  ]
});
