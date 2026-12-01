(window.MODULES = window.MODULES || []).push({
  id: 6, titulo: 'Execução Condicional', icone: '🔀', tempo: '55 min',
  saci: 'https://olimpiada.ic.unicamp.br/saci/cursos/python/6/', visual: 'se',
  objetivos: [
    'Escrever comparações (<, >, <=, >=, ==, !=) e entender que o resultado é Verdadeiro ou Falso',
    'Usar o comando if para executar algo somente quando uma condição for verdadeira',
    'Usar a indentação para indicar o que pertence ao if',
    'Ler dados e tomar uma decisão sobre eles'
  ],
  resumo: `<h3>Programas que decidem</h3>
<p>Até aqui, todos os comandos eram executados, sempre, na ordem. Mas muitos problemas pedem decisões: <i>"se o jogador terminar com menos de cinco moedas, ele perde todas"</i>. Para isso usamos a <b>execução condicional</b>: um comando só é executado <b>se</b> uma condição for verdadeira.</p>
<p>A condição é avaliada por uma <b>comparação</b>, que produz <b>Verdadeiro</b> (<code>True</code>) ou <b>Falso</b> (<code>False</code>). No Blockly, os blocos ficam no menu <b>Lógica</b>.</p>`,
  passos: [
    { t: 'Comparações: perguntas com resposta sim ou não', h: '<table class="t"><thead><tr><th>Símbolo</th><th>Significa</th><th>Exemplo</th></tr></thead><tbody><tr><td><code>&lt;</code></td><td>menor que</td><td><code>3 &lt; 5</code> → True</td></tr><tr><td><code>&gt;</code></td><td>maior que</td><td><code>3 &gt; 5</code> → False</td></tr><tr><td><code>&lt;=</code></td><td>menor ou igual</td><td><code>5 &lt;= 5</code> → True</td></tr><tr><td><code>&gt;=</code></td><td>maior ou igual</td><td><code>7 &gt;= 8</code> → False</td></tr><tr><td><code>==</code></td><td>igual a</td><td><code>5 == 5</code> → True</td></tr><tr><td><code>!=</code></td><td>diferente de</td><td><code>2 != 2</code> → False</td></tr></tbody></table>', code: R`print(3 < 5)
print(5 == 5)
print(2 != 2)
print(7 >= 8)`, nota: 'Cuidado: <code>=</code> <b>guarda</b> um valor numa variável; <code>==</code> <b>compara</b> dois valores.' },
    { t: 'O comando if', h: '<p>Escrevemos <code>if</code>, a condição e dois-pontos (<code>:</code>). Os comandos que dependem da condição vão na linha de baixo, <b>recuados</b> (4 espaços). Experimente trocar a entrada: 3 e depois 8.</p>', code: R`moedas = int(input())
if moedas < 5:
    moedas = 0
print(moedas)`, stdin: '3', nota: 'Com 3 moedas a condição é verdadeira e <code>moedas</code> vira 0. Com 8, o if é ignorado e o programa imprime 8.' },
    { t: 'A indentação diz o que está dentro do if', h: '<p>Só os comandos <b>recuados</b> dependem do if. O comando que volta para a margem esquerda é executado sempre.</p>', code: R`x = int(input())
if x > 10:
    print("grande")
    print("mesmo!")
print("fim")`, stdin: '5', nota: 'Rode com 5 e depois com 12. A palavra "fim" aparece nos dois casos.' },
    { t: 'Dois if seguidos são independentes', h: '<p>Cada if é avaliado <b>separadamente</b>, um depois do outro. Veja um desconto: 10 reais a partir de 100, e mais 20 a partir de 200.</p>', code: R`valor = int(input())
if valor >= 100:
    valor = valor - 10
if valor >= 200:
    valor = valor - 20
print(valor)`, stdin: '250', nota: '250 → 240 (primeiro if) → 220 (segundo if, pois 240 ainda é ≥ 200).' },
    { t: 'Condicional no Blockly', h: '<p>No menu <b>Lógica</b> está o bloco <b>se</b>. Nele, encaixe um <b>bloco de comparação</b> (que tem duas entradas e um seletor para escolher &lt;, ≥, =…) e, dentro do "então", os comandos. Monte o exemplo das moedas no <a href="#/lab">Laboratório</a>.</p>' }
  ],
  erros: [
    ['Esquecer os dois-pontos: <code>if x &gt; 3</code>', '<code>SyntaxError</code>. A linha do if termina com <code>:</code>.'],
    ['Esquecer o recuo do comando de dentro', '<code>IndentationError</code>. Use 4 espaços (a tecla Tab do laboratório faz isso).'],
    ['Usar <code>=</code> no lugar de <code>==</code>: <code>if x = 5:</code>', '<code>SyntaxError</code>. Para comparar, use <code>==</code>.'],
    ['Comparar texto com número: <code>if input() &gt; 5:</code>', '<code>TypeError</code>. Converta com <code>int(input())</code>.'],
    ['Confundir <code>&gt;</code> com <code>&gt;=</code> nos limites', 'No "85 ou mais", o 85 entra: use <code>&gt;=</code>. Teste sempre os valores de fronteira.']
  ],
  flash: [
    ['O que é **execução condicional**?', 'Executar um comando só se uma condição for verdadeira.'],
    ['Qual o resultado de uma comparação?', 'Verdadeiro (`True`) ou Falso (`False`).'],
    ['Símbolo de **igualdade** na comparação?', '`==`'],
    ['Símbolo de **diferente**?', '`!=`'],
    ['`=` ou `==`: qual atribui?', '`=` atribui; `==` compara.'],
    ['O que termina a linha do `if`?', 'Dois-pontos (`:`).'],
    ['Como o Python sabe o que está dentro do `if`?', 'Pelo recuo (indentação) das linhas de baixo.'],
    ['Se a condição for falsa, o que acontece?', 'Os comandos do if são ignorados e o programa continua.'],
    ['`>` ou `>=` para "85 ou mais"?', '`>=` (o 85 também entra).'],
    ['Em qual menu do Blockly está o bloco se?', 'Lógica.']
  ],
  mc: [
    ['Qual símbolo compara igualdade em Python?', ['=', '==', '=>', '!='], 1, '`==` compara; `=` atribui.'],
    ['Qual símbolo significa "diferente de"?', ['<>', '!=', '=!', '=/='], 1, 'Em Python 3 é `!=`.'],
    ['O resultado de uma comparação é…', ['um número', 'Verdadeiro ou Falso (True/False)', 'um texto', 'uma lista'], 1, 'É um valor lógico.'],
    ['`print(7 >= 8)` imprime…', ['True', 'False', '1', 'Erro'], 1, '7 não é maior nem igual a 8.'],
    ['O que o if faz?', ['Repete comandos', 'Executa comandos somente se a condição for verdadeira', 'Sempre executa', 'Declara uma variável'], 1, 'É a base das decisões.'],
    ['Qual linha de if está escrita corretamente?', ['if x > 3', 'if x > 3:', 'if x > 3;', 'if: x > 3'], 1, 'Condição seguida de dois-pontos.'],
    ['Os comandos que dependem do if ficam…', ['colados na margem', 'recuados em relação ao if', 'entre aspas', 'na linha de cima'], 1, 'O recuo define o bloco.'],
    ['Com `moedas = 3`, o programa `if moedas < 5: moedas = 0` seguido de `print(moedas)` imprime…', ['3', '0', '5', 'Erro'], 1, '3 < 5 é verdadeiro: moedas vira 0.'],
    ['Com `moedas = 8`, o mesmo programa imprime…', ['8', '0', '5', 'Erro'], 0, '8 < 5 é falso: o if é ignorado.'],
    ['Qual condição é verdadeira para x = 10?', ['x < 10', 'x != 10', 'x >= 10', 'x == 11'], 2, '10 é maior ou igual a 10.'],
    ['Para "nota 85 ou mais vira 100", o correto é `if nota ___ 85:`', ['>', '>=', '==', '<'], 1, 'O 85 também entra.'],
    ['Qual a diferença entre `=` e `==`?', ['Nenhuma', '`=` atribui valor; `==` compara', '`==` atribui; `=` compara', '`=` soma'], 1, 'São operações diferentes.'],
    ['`valor = 250`; `if valor >= 100: valor = valor - 10`; `if valor >= 200: valor = valor - 20`. O valor final é…', ['250', '240', '220', '230'], 2, '250 → 240 → 220.'],
    ['No Blockly, o bloco "se" fica no menu…', ['Entrada/Saída', 'Lógica', 'Laços', 'Texto'], 1, 'Menu Lógica.'],
    ['Com x = 5, em um programa que tem `print("A")` DENTRO do `if x > 10` e `print("B")` FORA dele, a saída é…', ['A e B', 'só B', 'só A', 'nada'], 1, 'A condição é falsa; só o print de fora executa.'],
    ['Qual condição testa "P2 menor ou igual a 30"?', ['P2 < 30', 'P2 <= 30', 'P2 => 30', 'P2 = 30'], 1, '`<=` inclui o 30.'],
    ['Qual linha causa erro de sintaxe?', ['if x == 5:', 'if x = 5:', 'if x != 5:', 'if x >= 5:'], 1, 'Falta o segundo `=`.'],
    ['O que acontece se a condição do if é falsa?', ['Erro', 'Os comandos do if são ignorados', 'O programa para', 'O programa reinicia'], 1, 'O programa segue para a linha seguinte ao bloco.']
  ],
  vf: [
    ['A comparação `5 == 5` resulta em True.', true, 'Os valores são iguais.'],
    ['O sinal `=` compara dois valores.', false, '`=` atribui; comparar é `==`.'],
    ['Os comandos que dependem do if devem estar recuados.', true, 'O recuo define o que pertence ao if.'],
    ['Se a condição do if for falsa, o Python dá erro.', false, 'Nada de errado: os comandos do if apenas não são executados.'],
    ['A linha do `if` termina com dois-pontos.', true, 'Sem eles, SyntaxError.'],
    ['`!=` significa "maior ou igual".', false, '`!=` é "diferente de"; "maior ou igual" é `>=`.'],
    ['O resultado de `x < 5` é sempre um número.', false, 'É True ou False.'],
    ['Dois if seguidos são avaliados independentemente, um depois do outro.', true, 'A segunda condição já vê o valor atualizado pela primeira.'],
    ['Em `if nota >= 85:`, a nota 85 faz a condição ser verdadeira.', true, '`>=` inclui o próprio 85.'],
    ['No Blockly, o bloco de comparação tem um seletor para escolher o tipo de comparação.', true, 'Mesmo bloco, vários símbolos.'],
    ['Comparar um texto lido por `input()` (sem `int`) com um número funciona normalmente.', false, 'Dá TypeError: texto e número não se comparam com < ou >.'],
    ['Um programa pode ter vários if.', true, 'Quantos forem necessários.']
  ],
  pred: [
    { code: R`x = int(input())
if x > 10:
    print("grande")
print("fim")`, stdin: '12', out: 'grande\nfim', expl: '12 > 10 é verdadeiro: imprime grande e depois fim.' },
    { code: R`x = int(input())
if x > 10:
    print("grande")
print("fim")`, stdin: '5', out: 'fim', expl: 'A condição é falsa. O `print("fim")` está fora do if e sempre executa.' },
    { code: R`n = int(input())
if n < 0:
    n = 0
print(n)`, stdin: '-7', out: '0', expl: '-7 < 0: n vira 0.' },
    { code: R`a = 85
b = 30
if a >= 85:
    a = 100
if b <= 30:
    b = 0
print(a)
print(b)`, out: '100\n0', expl: 'As duas condições são verdadeiras (o limite entra por causa de >= e <=).' },
    { code: R`valor = int(input())
if valor >= 100:
    valor = valor - 10
if valor >= 200:
    valor = valor - 20
print(valor)`, stdin: '120', out: '110', expl: '120 ≥ 100 → 110. Depois 110 ≥ 200 é falso.' },
    { code: R`print(3 == 3)
print(3 != 3)
print(4 <= 2)`, out: 'True\nFalse\nFalse', expl: 'Cada comparação vira True ou False.' }
  ],
  caderno: [
    { q: 'Diga True ou False: (a) <code>7 &gt; 7</code> (b) <code>7 &gt;= 7</code> (c) <code>4 != 5</code> (d) <code>3 + 2 == 5</code>', a: '(a) False · (b) True · (c) True · (d) True.' },
    { q: 'Escreva em Python: "se a idade for menor que 12, o preço vira 0".', a: '<code>if idade &lt; 12:</code> e, na linha de baixo, recuado, <code>preco = 0</code>.' },
    { q: 'Acompanhe: <code>n = -3</code>; <code>if n &lt; 0: n = 0</code>; <code>if n == 0: n = 10</code>; <code>print(n)</code>. O que imprime? Por quê?', a: 'Imprime <b>10</b>. O primeiro if muda n para 0; o segundo if enxerga o novo valor (0 == 0) e muda n para 10.' },
    { q: 'Conserte: (a) <code>if x &gt; 5 print("oi")</code> (b) <code>if x = 5:</code> (c) o <code>print</code> sem recuo logo abaixo de um <code>if x &gt; 5:</code>.', a: '(a) faltam os dois-pontos e a quebra de linha: <code>if x &gt; 5:</code> e, embaixo, recuado, <code>print("oi")</code>. (b) use <code>==</code>. (c) recue o print com 4 espaços.' }
  ],
  pbl: {
    titulo: 'Bônus de pontos',
    cenario: '<p>Num jogo educativo, o aluno que fizer <b>100 pontos ou mais</b> numa fase ganha um <b>bônus de 50 pontos</b>. Escreva um programa que lê a pontuação (um número inteiro) e imprime a pontuação final, já com o bônus quando houver.</p>',
    etapas: ['Leia a pontuação em uma variável.', 'Escreva a condição: a pontuação é 100 ou mais?', 'Dentro do if, some 50 à variável.', 'Imprima a pontuação (fora do if).'],
    dicas: ['O limite inclui o 100: use `>=`.', 'O print vem depois do if, sem recuo, para valer nos dois casos.'],
    starter: '# Bônus de pontos\n',
    solucao: R`pontos = int(input())
if pontos >= 100:
    pontos = pontos + 50
print(pontos)`,
    tests: [['120', '170'], ['99', '99'], ['100', '150'], ['0', '0']]
  },
  desafios: [
    {
      titulo: 'Nota 100, nota 0',
      enun: '<p>Dona Vilma aplica dois critérios: se a nota da <b>Prova 1</b> for <b>maior ou igual a 85</b>, ela passa a valer <b>100</b>; se a nota da <b>Prova 2</b> for <b>menor ou igual a 30</b>, ela passa a valer <b>0</b>. Leia as duas notas e imprima as notas ajustadas.</p>',
      entrada: 'Duas linhas: `P1` e `P2`, com 0 ≤ P1, P2 ≤ 100.', saida: 'Duas linhas: a nota 1 e a nota 2 após o ajuste.',
      exemplos: [['30\n85', '30\n85'], ['90\n25', '100\n0'], ['50\n50', '50\n50']],
      starter: '# Aula 6 - Nota 100, nota 0\n',
      solucao: R`nota1 = int(input())
nota2 = int(input())
if nota1 >= 85:
    nota1 = 100
if nota2 <= 30:
    nota2 = 0
print(nota1)
print(nota2)`,
      tests: [['30\n85', '30\n85'], ['90\n25', '100\n0'], ['50\n50', '50\n50'], ['85\n30', '100\n0'], ['84\n31', '84\n31']],
      dicas: ['Dois ifs independentes: um para cada prova.', 'Os limites entram: `>= 85` e `<= 30`.', 'Imprima as duas notas no final, uma por linha.']
    }
  ]
});
