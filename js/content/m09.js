(window.MODULES = window.MODULES || []).push({
  id: 9, titulo: 'Operadores Lógicos', icone: '🧠', tempo: '55 min',
  saci: 'https://olimpiada.ic.unicamp.br/saci/cursos/python/9/', visual: 'logica',
  objetivos: [
    'Combinar duas ou mais comparações com and (e) e or (ou)',
    'Montar a tabela-verdade de and e or',
    'Escrever condições compostas, como "entre dois valores"',
    'Evitar erros clássicos como x == 1 or 2'
  ],
  resumo: `<h3>Decisões com mais de um critério</h3>
<p>Às vezes uma decisão depende de <b>mais de uma comparação</b>: para ser aprovado, o aluno precisa de nota mínima em <b>cada</b> prova <b>e</b> de uma soma mínima; para receber parabéns, basta tirar 100 na <b>primeira ou</b> na segunda prova. Para isso, o Python tem os <b>operadores lógicos</b>:</p>
<ul><li><code>and</code> (e-lógico): é verdadeiro <b>somente se os dois lados forem verdadeiros</b>;</li><li><code>or</code> (ou-lógico): é verdadeiro se <b>pelo menos um</b> dos lados for verdadeiro.</li></ul>
<p>Cada lado precisa ser algo que resulte em True/False (uma comparação, por exemplo). Não confunda o bloco de operação lógica com o bloco de comparação, no Blockly.</p>`,
  passos: [
    { t: 'A tabela-verdade', h: '<p>Veja as combinações de dois valores lógicos A e B:</p><table class="t"><thead><tr><th>A</th><th>B</th><th>A and B</th><th>A or B</th></tr></thead><tbody><tr><td>True</td><td>True</td><td>True</td><td>True</td></tr><tr><td>True</td><td>False</td><td>False</td><td>True</td></tr><tr><td>False</td><td>True</td><td>False</td><td>True</td></tr><tr><td>False</td><td>False</td><td>False</td><td>False</td></tr></tbody></table><p>Confirme no código:</p>', code: R`print(True and False)
print(True or False)
print(False or False)
print(True and True)`, nota: 'Memorize assim: <b>and</b> = "todos têm que ser verdade"; <b>or</b> = "basta um".' },
    { t: 'and: todas as condições verdadeiras', h: '<p>Critério de aprovação: as <b>duas</b> provas com nota ≥ 50 <b>e</b> soma ≥ 140.</p>', code: R`P1 = int(input())
P2 = int(input())
if P1 >= 50 and P2 >= 50 and P1 + P2 >= 140:
    print("Aprovado")
else:
    print("Reprovado")`, stdin: '70\n75', nota: 'Tente 90 e 40 (a soma é 130) e 60 e 80 (a soma é 140): qual a saída em cada caso?' },
    { t: 'or: basta uma', h: '<p>Imprimir "Parabens" se a prova 1 <b>ou</b> a prova 2 for 100.</p>', code: R`P1 = int(input())
P2 = int(input())
if P1 == 100 or P2 == 100:
    print("Parabens")`, stdin: '80\n100' },
    { t: 'Entre dois valores', h: '<p>Para verificar se <code>x</code> está entre 1 e 10 (inclusive), as duas comparações precisam valer <b>ao mesmo tempo</b>: use <code>and</code>.</p>', code: R`x = int(input())
if x >= 1 and x <= 10:
    print("dentro")
else:
    print("fora")`, stdin: '11' },
    { t: 'Misturando and e or', h: '<p>O <code>and</code> tem prioridade sobre o <code>or</code> (como × sobre + na matemática). Na dúvida, use <b>parênteses</b>.</p>', code: R`a = 5
print(a > 1 and a < 10)
print(a < 1 or a > 3)
print(a < 1 or a > 3 and a < 4)`, nota: 'A terceira linha é <code>a &lt; 1 or (a &gt; 3 and a &lt; 4)</code> → False or (True and False) → False.' },
    { t: 'Operadores lógicos no Blockly', h: '<p>No menu <b>Lógica</b>, use o bloco de <b>operação lógica</b>: ele tem dois espaços e um seletor para escolher <b>e</b> ou <b>ou</b>. Os espaços aceitam blocos de comparação ou outras operações lógicas. Monte o critério de aprovação no <a href="#/lab">Laboratório</a>.</p>' }
  ],
  erros: [
    ['<code>if x == 1 or 2:</code> (querendo "x é 1 ou 2")', 'O <code>2</code> sozinho conta como verdadeiro: a condição vale sempre! Escreva <code>x == 1 or x == 2</code>.'],
    ['<code>if x &gt; 1 and &lt; 10:</code>', '<code>SyntaxError</code>: cada lado do and precisa ser uma comparação completa: <code>x &gt; 1 and x &lt; 10</code>.'],
    ['Usar <code>&amp;&amp;</code> ou <code>||</code> (de outras linguagens)', 'Em Python são <code>and</code> e <code>or</code>.'],
    ['Condição impossível: <code>x &lt; 1 and x &gt; 10</code>', 'Nenhum número satisfaz as duas ao mesmo tempo. Quer "fora do intervalo"? Use <code>or</code>.'],
    ['Misturar <code>and</code> e <code>or</code> sem parênteses', 'Prioridade pode surpreender. Parênteses deixam a intenção clara.']
  ],
  flash: [
    ['Quando `A and B` é verdadeiro?', 'Só quando A e B são verdadeiros.'],
    ['Quando `A or B` é verdadeiro?', 'Quando pelo menos um deles é verdadeiro.'],
    ['`True and False` vale…', '`False`'],
    ['`True or False` vale…', '`True`'],
    ['`False or False` vale…', '`False`'],
    ['Como testar "x entre 1 e 10"?', '`x >= 1 and x <= 10`'],
    ['Quem tem prioridade: `and` ou `or`?', '`and` (use parênteses para deixar claro).'],
    ['Por que `x == 1 or 2` está errado?', 'O `2` sozinho é verdadeiro; a condição vale sempre. Use `x == 1 or x == 2`.'],
    ['Cada lado de `and`/`or` precisa ser…', 'Uma expressão que resulte em True/False (ex.: uma comparação completa).'],
    ['Operadores lógicos no Blockly', 'Bloco de operação lógica (menu Lógica) com seletor e/ou.']
  ],
  mc: [
    ['`True and False` resulta em…', ['True', 'False', 'Erro', '1'], 1, 'and exige os dois verdadeiros.'],
    ['`True or False` resulta em…', ['True', 'False', 'Erro', '0'], 0, 'Basta um verdadeiro.'],
    ['`False or False` resulta em…', ['True', 'False', 'Erro', 'None'], 1, 'Nenhum lado é verdadeiro.'],
    ['Para "x entre 1 e 10 (inclusive)" a condição correta é…', ['x >= 1 or x <= 10', 'x >= 1 and x <= 10', 'x > 1 and < 10', 'x == 1 and 10'], 1, 'As duas precisam valer ao mesmo tempo.'],
    ['Com `P1 >= 50 and P2 >= 50 and P1 + P2 >= 140`, entrada 70 e 75 resulta em…', ['Aprovado', 'Reprovado', 'Erro', 'Nada'], 0, '70 ≥ 50, 75 ≥ 50 e 145 ≥ 140.'],
    ['Com o mesmo critério, entrada 90 e 40 resulta em…', ['Aprovado', 'Reprovado', 'Erro', 'Nada'], 1, '40 < 50.'],
    ['Com o mesmo critério, entrada 60 e 80 resulta em…', ['Aprovado', 'Reprovado', 'Erro', 'Nada'], 0, '60 ≥ 50, 80 ≥ 50 e 140 ≥ 140.'],
    ['Com `P1 == 100 or P2 == 100`, entrada 80 e 100 resulta em…', ['Parabéns', 'Nada', 'Erro', 'Reprovado'], 0, 'P2 == 100 é verdadeiro.'],
    ['O que está errado em `if x == 1 or 2:`?', ['Nada', 'O 2 sozinho é sempre verdadeiro', 'Falta and', 'Falta else'], 1, 'Escreva `x == 1 or x == 2`.'],
    ['Qual operador tem prioridade?', ['or', 'and', 'Nenhum', 'Depende do valor'], 1, 'and antes de or.'],
    ['Com `a = 5`, `print(a < 1 or a > 3)` imprime…', ['True', 'False', 'Erro', '5'], 0, 'a > 3 é verdadeiro.'],
    ['Com `a = 5`, `print(a > 1 and a < 4)` imprime…', ['True', 'False', 'Erro', '4'], 1, 'a < 4 é falso.'],
    ['No Blockly, o bloco de operação lógica tem…', ['um seletor com e / ou', 'só o "e"', 'só o "ou"', 'nenhum seletor'], 0, 'Dois espaços e um seletor.'],
    ['Qual condição é impossível de ser verdadeira?', ['x < 1 or x > 10', 'x < 1 and x > 10', 'x >= 1 and x <= 10', 'x == 1 or x == 2'], 1, 'Nenhum número é menor que 1 e maior que 10.'],
    ['Móbile equilibrado: A = B + C e B = C. Para A = 12, B = 6, C = 6, o móbile está…', ['equilibrado', 'desequilibrado', 'sem peso', 'impossível'], 0, '12 = 6 + 6 e 6 = 6.'],
    ['Para A = 10, B = 6, C = 4 o móbile está…', ['equilibrado', 'desequilibrado', 'sem peso', 'impossível'], 1, 'A = B + C vale, mas B ≠ C.'],
    ['Qual das alternativas escreve "x é 3 ou 5"?', ['x == 3 or 5', 'x == 3 or x == 5', 'x == 3 and x == 5', 'x = 3 or x = 5'], 1, 'Cada lado é uma comparação completa.'],
    ['Quando usamos `or` em vez de `and` para "fora do intervalo 1–10"?', ['Nunca', 'x < 1 or x > 10', 'x < 1 and x > 10', 'x == 1'], 1, 'Basta estar fora por um dos lados.']
  ],
  vf: [
    ['`A and B` só é verdadeiro se A e B forem verdadeiros.', true, 'Essa é a regra do and.'],
    ['`A or B` só é verdadeiro se os dois lados forem verdadeiros.', false, 'Basta um deles ser verdadeiro.'],
    ['`False or True` resulta em True.', true, 'Um lado verdadeiro basta.'],
    ['`if x == 1 or 2:` testa se x é 1 ou 2.', false, 'O 2 sozinho é verdadeiro, então a condição vale sempre.'],
    ['`and` e `or` podem combinar comparações ou outras operações lógicas.', true, 'Qualquer expressão True/False.'],
    ['Em Python se escreve `&&` para "e".', false, 'É `and`.'],
    ['`x >= 1 and x <= 10` verifica se x está entre 1 e 10, inclusive.', true, 'Ambos limites entram.'],
    ['O `and` tem prioridade sobre o `or`.', true, 'Use parênteses para deixar claro.'],
    ['`x < 1 and x > 10` é verdadeira para x = 0.', false, '0 < 1 é verdadeiro, mas 0 > 10 é falso.'],
    ['O bloco de operação lógica do Blockly é o mesmo bloco de comparação.', false, 'São blocos diferentes.'],
    ['Um móbile está equilibrado se A = B + C e B = C.', true, 'As duas condições precisam valer: use and.'],
    ['Num critério com `or`, se o primeiro lado já for verdadeiro, a condição inteira é verdadeira.', true, 'O segundo lado não muda mais o resultado.']
  ],
  pred: [
    { code: R`print(True and False)
print(True or False)
print(False or False)`, out: 'False\nTrue\nFalse', expl: 'Aplique a tabela-verdade linha a linha.' },
    { code: R`P1 = int(input())
P2 = int(input())
if P1 >= 50 and P2 >= 50 and P1 + P2 >= 140:
    print("Aprovado")
else:
    print("Reprovado")`, stdin: '90\n40', out: 'Reprovado', expl: 'P2 = 40 não é ≥ 50, então o and falha.' },
    { code: R`P1 = int(input())
P2 = int(input())
if P1 >= 50 and P2 >= 50 and P1 + P2 >= 140:
    print("Aprovado")
else:
    print("Reprovado")`, stdin: '60\n80', out: 'Aprovado', expl: '60 ≥ 50, 80 ≥ 50 e 140 ≥ 140.' },
    { code: R`x = int(input())
if x >= 1 and x <= 10:
    print("dentro")
else:
    print("fora")`, stdin: '10', out: 'dentro', expl: '10 está no limite superior (inclusive).' },
    { code: R`a = 5
print(a < 1 or a > 3 and a < 4)`, out: 'False', expl: 'and primeiro: (a > 3 and a < 4) = False; então False or False.' },
    { code: R`x = 2
if x == 1 or x == 2:
    print("um ou dois")
else:
    print("outro")`, out: 'um ou dois', expl: 'x == 2 é verdadeiro e basta para o or.' }
  ],
  caderno: [
    { q: 'Complete a tabela-verdade no papel para <code>A and B</code> e <code>A or B</code>, com A e B variando entre V e F.', a: 'and: V,V→V; V,F→F; F,V→F; F,F→F. or: V,V→V; V,F→V; F,V→V; F,F→F.' },
    { q: 'Escreva a condição: "a idade está entre 12 e 17 anos (inclusive)" e "o aluno é menor de 12 ou maior de 17".', a: 'Entre: <code>idade &gt;= 12 and idade &lt;= 17</code>. Fora: <code>idade &lt; 12 or idade &gt; 17</code>.' },
    { q: 'Por que <code>if x == 5 or 6:</code> é um erro? Reescreva corretamente.', a: 'O <code>6</code> sozinho é considerado verdadeiro, então o if sempre executa. Correto: <code>if x == 5 or x == 6:</code>.' },
    { q: 'Escreva a condição do móbile (A, B e C são pesos) equilibrado e teste com 12, 6, 6 e com 12, 7, 5.', a: '<code>A == B + C and B == C</code>. Com 12, 6, 6 → verdadeiro. Com 12, 7, 5: A = B + C vale, mas B ≠ C → falso.' }
  ],
  pbl: {
    titulo: 'Acesso ao laboratório de informática',
    cenario: '<p>O laboratório só libera a entrada de quem for <b>professor</b> (valor 1), <b>ou</b> de quem tiver <b>14 anos ou mais e autorização</b> dos responsáveis (valor 1). Leia três números, um por linha: a <b>idade</b>, a <b>autorização</b> (0 ou 1) e se é <b>professor</b> (0 ou 1). Imprima <code>Entrada liberada</code> ou <code>Entrada negada</code>.</p>',
    etapas: ['Leia os três valores em variáveis.', 'Escreva a condição do aluno: idade >= 14 and autorização == 1.', 'Combine com o professor usando or (e parênteses).', 'Teste: professor sem autorização; aluno de 13 anos autorizado; aluno de 14 com autorização.'],
    dicas: ['A condição completa: `professor == 1 or (idade >= 14 and autorizacao == 1)`.', 'Os parênteses deixam claro o que é "aluno".'],
    starter: '# Acesso ao laboratório\n',
    solucao: R`idade = int(input())
autorizacao = int(input())
professor = int(input())
if professor == 1 or (idade >= 14 and autorizacao == 1):
    print("Entrada liberada")
else:
    print("Entrada negada")`,
    tests: [['40\n0\n1', 'Entrada liberada'], ['13\n1\n0', 'Entrada negada'], ['14\n1\n0', 'Entrada liberada'], ['16\n0\n0', 'Entrada negada'], ['20\n1\n0', 'Entrada liberada']]
  },
  desafios: [
    {
      titulo: 'Móbile',
      enun: '<p>Um móbile tem três bolas de pesos <b>A</b>, <b>B</b> e <b>C</b>. Ele está <b>equilibrado</b> quando duas condições valem ao mesmo tempo: <b>A = B + C</b> e <b>B = C</b>. Leia A, B e C e diga se o móbile está equilibrado.</p>',
      entrada: 'Três linhas, com os inteiros `A`, `B` e `C` (1 ≤ A, B, C ≤ 1000), nessa ordem.', saida: '`S` se estiver equilibrado, `N` caso contrário.',
      exemplos: [['12\n6\n6', 'S'], ['2002\n1002\n1000', 'N']],
      starter: '# Aula 9 - Móbile\n',
      solucao: R`A = int(input())
B = int(input())
C = int(input())
if A == B + C and B == C:
    print("S")
else:
    print("N")`,
      tests: [['12\n6\n6', 'S'], ['2002\n1002\n1000', 'N'], ['10\n5\n5', 'S'], ['10\n6\n4', 'N'], ['3\n1\n2', 'N']],
      dicas: ['Leia A, B e C nessa ordem.', 'As duas condições precisam valer juntas: `and`.', 'Cuidado: `==` compara, `=` atribui.']
    },
    {
      titulo: 'Impedido!',
      enun: '<p>Em um campo de futebol de 100 metros, um jogador lança a bola da posição <b>L</b> para um companheiro na posição <b>R</b>; <b>D</b> é a posição do último defensor adversário. Segundo a regra do desafio, há impedimento quando <b>as três condições valem ao mesmo tempo</b>: o receptor está na metade de ataque (<code>R &gt; 50</code>), à frente de quem lançou (<code>L &lt; R</code>) e à frente do último defensor (<code>R &gt; D</code>). Imprima se há impedimento.</p><p><i>Obs.: a figura do enunciado original não está reproduzida aqui; confira-a na aula do Saci.</i></p>',
      entrada: 'Três linhas, com os inteiros `L`, `R` e `D` (0 ≤ L, R, D ≤ 100), nessa ordem.', saida: '`S` se houver impedimento, `N` caso contrário.',
      exemplos: [['35\n60\n75', 'N'], ['55\n68\n67', 'S'], ['66\n80\n80', 'N']],
      starter: '# Aula 9 - Impedido!\n',
      solucao: R`L = int(input())
R = int(input())
D = int(input())
if R > 50 and L < R and R > D:
    print("S")
else:
    print("N")`,
      tests: [['35\n60\n75', 'N'], ['55\n68\n67', 'S'], ['66\n80\n80', 'N'], ['70\n90\n80', 'S'], ['95\n90\n80', 'N'], ['30\n40\n20', 'N']],
      dicas: ['Três comparações ligadas por `and`.', 'Leia na ordem L, R, D.', 'Teste o caso em que R está exatamente no meio (50) e o caso em que R == D.']
    }
  ]
});
