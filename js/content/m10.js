(window.MODULES = window.MODULES || []).push({
  id: 10, titulo: 'Comandos de repetição', icone: '🔁', tempo: '55 min',
  saci: 'https://olimpiada.ic.unicamp.br/saci/cursos/python/10/', visual: 'laco',
  objetivos: [
    'Entender por que repetir comandos com um laço é melhor do que copiar e colar',
    'Usar for i in range(N) para repetir N vezes',
    'Acumular valores (soma e contagem) dentro de um laço',
    'Ler N valores com input() dentro do laço'
  ],
  resumo: `<h3>Repetir sem copiar e colar</h3>
<p>Para escrever "Olá" três vezes, bastam três <code>print</code>. Mas e mil vezes? E se o número de vezes só for conhecido quando o programa rodar? Para isso existem os <b>comandos de repetição</b>, ou <b>laços</b>.</p>
<p>O laço mais usado quando sabemos <b>quantas vezes</b> repetir é o <code>for</code>: <code>for i in range(N):</code> executa os comandos recuados <b>N vezes</b>. A variável <code>i</code> conta as voltas, começando em 0.</p>`,
  passos: [
    { t: 'Repetindo N vezes', h: '<p>Os comandos <b>recuados</b> abaixo do <code>for</code> formam o <b>corpo do laço</b>: eles se repetem. O que está fora do recuo roda só uma vez, depois.</p>', code: R`for i in range(3):
    print("oi")
print("fim")`, nota: 'O "oi" aparece 3 vezes; o "fim", uma só.' },
    { t: 'A variável i conta as voltas', h: '<p>A cada volta, <code>i</code> recebe um valor novo: 0, 1, 2… até <code>N - 1</code>. Por isso <code>range(4)</code> gera 0, 1, 2, 3 (quatro valores, mas o 4 não entra).</p>', code: R`for i in range(4):
    print(i)`, nota: 'Comece a contar do zero: é assim em quase toda linguagem de programação.' },
    { t: 'Acumulando um total', h: '<p>Para somar, criamos uma variável <b>antes</b> do laço (valendo 0) e a atualizamos a cada volta.</p>', code: R`total = 0
for i in range(5):
    total = total + 2
print(total)`, nota: 'Cinco voltas somando 2: o total é 10. O print está fora do recuo, então só aparece no final.' },
    { t: 'Lendo N valores', h: '<p>Muito comum: a primeira linha diz <b>quantos</b> valores virão; depois, um laço lê um por volta.</p>', code: R`n = int(input())
soma = 0
for i in range(n):
    v = int(input())
    soma = soma + v
print(soma)`, stdin: '3\n10\n20\n5' },
    { t: 'Contando quantos atendem a uma condição', h: '<p>O laço pode conter um <code>if</code>: o contador só cresce quando a condição for verdadeira.</p>', code: R`n = int(input())
conta = 0
for i in range(n):
    v = int(input())
    if v >= 100:
        conta = conta + 1
print(conta)`, stdin: '4\n150\n20\n100\n99', nota: 'Atenção ao recuo duplo: o <code>conta = conta + 1</code> está dentro do if, que está dentro do for.' },
    { t: 'O bloco repita no Blockly', h: '<p>No menu <b>Laços</b>, use <b>repita N vezes</b>. Encaixe nele os comandos que devem se repetir. Para ler N valores, coloque o bloco de leitura dentro do laço. Monte o exemplo da soma no <a href="#/lab">Laboratório</a>.</p>' }
  ],
  erros: [
    ['Esquecer o recuo do corpo do laço', '<code>IndentationError</code>, ou o comando roda só uma vez, fora do laço.'],
    ['Esquecer os dois-pontos: <code>for i in range(3)</code>', '<code>SyntaxError</code>.'],
    ['Esperar que <code>range(5)</code> chegue ao 5', 'Ele vai de 0 a 4: são 5 valores.'],
    ['Esquecer de zerar o acumulador antes do laço', '<code>NameError</code>, ou o total sai errado.'],
    ['Colocar o <code>print(total)</code> dentro do laço', 'Imprime o total parcial a cada volta, em vez de só o final.']
  ],
  flash: [
    ['Para que servem os laços?', 'Para repetir comandos sem copiá-los várias vezes.'],
    ['`for i in range(N)` repete…', 'N vezes.'],
    ['Quais valores `range(4)` gera?', '0, 1, 2, 3.'],
    ['O que é o corpo do laço?', 'Os comandos recuados abaixo do for.'],
    ['Para que serve um acumulador?', 'Guardar um total (soma ou contagem) que muda a cada volta.'],
    ['Onde se inicia o acumulador?', 'Antes do laço, normalmente com 0.'],
    ['Como ler N números?', 'Ler N e, num for, ler um valor por volta.'],
    ['`print` dentro × fora do laço', 'Dentro: imprime a cada volta; fora: só uma vez no final.'],
    ['Bloco do Blockly para repetição', '"repita N vezes", no menu Laços.'],
    ['Quantas vezes roda um `for` com `range(0)`?', 'Nenhuma.']
  ],
  mc: [
    ['Para que servem os comandos de repetição?', ['Para decidir entre caminhos', 'Para repetir comandos sem copiá-los', 'Para guardar dados', 'Para escrever comentários'], 1, 'São os laços.'],
    ['`for i in range(3): print("oi")` imprime "oi" quantas vezes?', ['2', '3', '4', '0'], 1, 'range(3) dá três voltas.'],
    ['Quais valores `i` assume em `range(4)`?', ['1, 2, 3, 4', '0, 1, 2, 3', '0, 1, 2, 3, 4', '1, 2, 3'], 1, 'Começa em 0 e termina em N-1.'],
    ['Como o Python sabe quais comandos pertencem ao for?', ['Pelo recuo', 'Pelas aspas', 'Pelos parênteses', 'Pela ordem alfabética'], 0, 'Corpo do laço = recuado.'],
    ['Qual linha é a correta?', ['for i in range(3)', 'for i in range(3):', 'for (i in range(3))', 'for i = range(3):'], 1, 'Termina com dois-pontos.'],
    ['`total = 0`, depois `for i in range(5): total = total + 2`. O total final é…', ['5', '10', '2', '0'], 1, '5 voltas × 2.'],
    ['Onde deve ser iniciado o acumulador (total = 0)?', ['Dentro do laço', 'Antes do laço', 'Depois do laço', 'Não precisa'], 1, 'Se ficar dentro, zera a cada volta.'],
    ['Qual a saída de `for i in range(2): print(i)`?', ['1 e 2', '0 e 1', '0, 1 e 2', 'Nada'], 1, 'Dois valores a partir do 0.'],
    ['Como ler N números que vêm em linhas separadas?', ['N chamadas de input escritas à mão', 'int(input()) para N e depois um for com int(input()) dentro', 'range(input())', 'Não é possível'], 1, 'O padrão mais comum.'],
    ['Entrada 3, 10, 20, 5 no programa da soma: a saída é…', ['35', '30', '15', '3'], 0, '10+20+5.'],
    ['Num laço que conta valores ≥ 100, quando o contador cresce?', ['Em toda volta', 'Só quando a condição é verdadeira', 'Nunca', 'No final'], 1, 'O contador fica dentro do if.'],
    ['Entrada 4, 150, 20, 100, 99: quantos são ≥ 100?', ['1', '2', '3', '4'], 1, '150 e 100.'],
    ['Quantas vezes roda `for i in range(0)`?', ['0', '1', 'Infinitas', 'Dá erro'], 0, 'Nenhuma volta.'],
    ['Se o `print(total)` estiver DENTRO do laço, o que acontece?', ['Imprime o total só no final', 'Imprime o total parcial a cada volta', 'Dá erro', 'Não imprime'], 1, 'Repete o print a cada volta.'],
    ['Qual bloco do Blockly repete comandos N vezes?', ['se', 'repita N vezes', 'imprima', 'leia'], 1, 'Menu Laços.'],
    ['Em `for i in range(5): pass`, o valor de i na última volta é…', ['5', '4', '0', '1'], 1, 'Vai de 0 a 4.'],
    ['Qual erro causa `total = total + 1` antes de `total = 0`?', ['Nenhum', 'NameError', 'SyntaxError', 'ZeroDivisionError'], 1, 'A variável ainda não existe.'],
    ['`x = 1; for i in range(3): x = x * 2; print(x)` imprime…', ['6', '8', '2', '3'], 1, '1 → 2 → 4 → 8.']
  ],
  vf: [
    ['`for i in range(5)` repete os comandos do corpo 5 vezes.', true, 'Cinco voltas, de 0 a 4.'],
    ['`range(5)` produz os valores de 1 a 5.', false, 'Produz de 0 a 4.'],
    ['Os comandos do corpo do laço devem estar recuados.', true, 'O recuo define o corpo.'],
    ['Um acumulador deve ser zerado dentro do laço, a cada volta.', false, 'Seria apagado a cada volta: zere antes do laço.'],
    ['Podemos ler um número com `input()` dentro de um laço.', true, 'É a forma de ler N valores.'],
    ['Um `if` pode ficar dentro de um `for`.', true, 'Muito comum, por exemplo para contar.'],
    ['`print` dentro do laço aparece uma única vez.', false, 'Aparece a cada volta.'],
    ['A linha do for termina com dois-pontos.', true, 'Assim como if.'],
    ['`for i in range(0)` executa o corpo uma vez.', false, 'Nenhuma vez.'],
    ['A variável do laço (i) começa valendo 0.', true, 'No for com range(N).'],
    ['No Blockly, o bloco "repita" fica no menu Lógica.', false, 'Fica no menu Laços.'],
    ['Laços evitam copiar e colar comandos muitas vezes.', true, 'É a sua razão de existir.']
  ],
  pred: [
    { code: R`for i in range(3):
    print("oi")`, out: 'oi\noi\noi', expl: 'Três voltas.' },
    { code: R`for i in range(4):
    print(i)`, out: '0\n1\n2\n3', expl: 'De 0 a N-1.' },
    { code: R`n = int(input())
soma = 0
for i in range(n):
    soma = soma + 2
print(soma)`, stdin: '5', out: '10', expl: 'Cinco voltas somando 2.' },
    { code: R`total = 0
for i in range(3):
    v = int(input())
    total = total + v
print(total)`, stdin: '4\n5\n6', out: '15', expl: '4+5+6.' },
    { code: R`for i in range(0):
    print("x")
print("fim")`, out: 'fim', expl: 'range(0) não faz nenhuma volta.' },
    { code: R`x = 1
for i in range(3):
    x = x * 2
print(x)`, out: '8', expl: '1 → 2 → 4 → 8.' }
  ],
  caderno: [
    { q: 'Escreva um programa que imprime "Bom dia" 5 vezes.', a: '<code>for i in range(5):</code> e, recuado, <code>print("Bom dia")</code>.' },
    { q: 'Faça o teste de mesa: <code>t = 0</code>; <code>for i in range(4): t = t + i</code>; <code>print(t)</code>. Anote os valores de i e de t a cada volta.', a: 'i=0 → t=0; i=1 → t=1; i=2 → t=3; i=3 → t=6. Imprime <b>6</b>.' },
    { q: 'Escreva um programa que lê N e imprime a soma de N números lidos.', a: '<code>n = int(input())</code>; <code>soma = 0</code>; <code>for i in range(n):</code> / <code>    soma = soma + int(input())</code>; <code>print(soma)</code>.' },
    { q: 'Qual é a diferença entre colocar <code>print(soma)</code> dentro e fora do laço?', a: 'Dentro: aparece a soma parcial a cada volta. Fora (sem recuo): aparece só o total, no final.' }
  ],
  pbl: {
    titulo: 'Contagem de presença',
    cenario: '<p>O professor chama <b>N</b> alunos e anota: <code>1</code> para presente, <code>0</code> para ausente. Escreva um programa que lê N e depois as N anotações (uma por linha) e imprime <b>quantos alunos estavam presentes</b>.</p>',
    etapas: ['Leia N.', 'Crie o contador com 0.', 'Em um for, leia cada anotação.', 'Se for 1, some 1 ao contador.', 'Imprima o contador fora do laço.'],
    dicas: ['O contador começa em 0, antes do laço.', 'Como as anotações só valem 0 ou 1, também é possível somar o valor lido direto.'],
    starter: '# Contagem de presença\n',
    solucao: R`n = int(input())
presentes = 0
for i in range(n):
    marca = int(input())
    if marca == 1:
        presentes = presentes + 1
print(presentes)`,
    tests: [['4\n1\n0\n1\n1', '3'], ['3\n0\n0\n0', '0'], ['1\n1', '1'], ['5\n1\n1\n1\n1\n1', '5']]
  },
  desafios: [
    {
      titulo: 'Cofrinho',
      enun: '<p>Você guarda moedas num cofrinho. Leia a quantidade <b>N</b> de depósitos e, depois, o valor de cada depósito (um por linha). Imprima o <b>total</b> guardado.</p>',
      entrada: 'A primeira linha tem `N` (0 ≤ N ≤ 100). As N linhas seguintes têm os valores dos depósitos.', saida: 'Uma linha com a soma.',
      exemplos: [['3\n10\n20\n5', '35'], ['1\n7', '7']],
      starter: '# Aula 10 - Cofrinho\n',
      solucao: R`n = int(input())
total = 0
for i in range(n):
    valor = int(input())
    total = total + valor
print(total)`,
      tests: [['3\n10\n20\n5', '35'], ['1\n7', '7'], ['4\n1\n1\n1\n1', '4'], ['0', '0'], ['2\n100\n250', '350']],
      dicas: ['Zere o total antes do laço.', 'Dentro do laço, leia um valor e some ao total.', 'Imprima o total depois do laço (sem recuo).']
    },
    {
      titulo: 'Campeã de streaming',
      enun: '<p>Uma plataforma registra, durante <b>N</b> dias, a quantidade de visualizações de um vídeo. Um dia é considerado de <b>sucesso</b> quando o vídeo teve <b>100 ou mais</b> visualizações. Imprima em quantos dias houve sucesso.</p>',
      entrada: 'Primeira linha: `N`. Em seguida, N linhas com as visualizações de cada dia.', saida: 'Uma linha com a quantidade de dias de sucesso.',
      exemplos: [['5\n100\n99\n250\n10\n100', '3'], ['3\n1\n2\n3', '0']],
      starter: '# Aula 10 - Campeã de streaming\n',
      solucao: R`n = int(input())
sucessos = 0
for i in range(n):
    views = int(input())
    if views >= 100:
        sucessos = sucessos + 1
print(sucessos)`,
      tests: [['5\n100\n99\n250\n10\n100', '3'], ['3\n1\n2\n3', '0'], ['2\n500\n600', '2'], ['1\n100', '1']],
      dicas: ['Use um contador que começa em 0.', 'O if fica dentro do for.', 'O limite entra: `>= 100`.']
    }
  ]
});
