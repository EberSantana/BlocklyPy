(window.MODULES = window.MODULES || []).push({
  id: 13, titulo: 'Repetindo a repetição', icone: '🧱', tempo: '60 min',
  saci: 'https://olimpiada.ic.unicamp.br/saci/cursos/python/13/', visual: 'grade',
  objetivos: [
    'Colocar um laço dentro de outro (laços aninhados)',
    'Contar quantas vezes o corpo interno executa (linhas × colunas)',
    'Usar print(..., end="") para escrever na mesma linha',
    'Desenhar figuras em grade: retângulos, escadas, listras e tabuleiros'
  ],
  resumo: `<h3>Laço dentro de laço</h3>
<p>Para desenhar uma figura em linhas e colunas, precisamos de dois níveis de repetição: um <b>laço externo</b> para as <b>linhas</b> e um <b>laço interno</b> para as <b>colunas</b> de cada linha. A cada volta do externo, o interno roda <b>inteiro</b>.</p>
<p>Normalmente <code>print</code> pula de linha. Para escrever vários símbolos na mesma linha, usamos <code>print("*", end="")</code>, que não pula; e um <code>print()</code> vazio, no fim de cada linha, para descer.</p>`,
  passos: [
    { t: 'print sem pular linha', h: '<p>O parâmetro <code>end=""</code> troca o "pular linha" por "nada". Um <code>print()</code> vazio faz o pulo.</p>', code: R`for i in range(3):
    print("*", end="")
print()
print("fim")`, nota: 'Saída: *** e depois fim, na linha de baixo.' },
    { t: 'Uma linha de cada vez', h: '<p>O laço externo repete a linha; o interno desenha as colunas. Ao final de cada linha (ainda dentro do externo), o <code>print()</code> vazio desce.</p>', code: R`for linha in range(3):
    for coluna in range(4):
        print("#", end="")
    print()`, nota: '3 linhas × 4 colunas: um retângulo de #.' },
    { t: 'Contando as execuções', h: '<p>O corpo interno roda <b>linhas × colunas</b> vezes. Prove com um contador:</p>', code: R`vezes = 0
for i in range(3):
    for j in range(5):
        vezes = vezes + 1
print(vezes)`, nota: '3 × 5 = 15.' },
    { t: 'O laço interno depende do externo: escada', h: '<p>Se o limite do laço interno usa o valor do laço externo, cada linha fica diferente: a linha i ganha i símbolos.</p>', code: R`n = int(input())
for i in range(1, n + 1):
    for j in range(i):
        print("*", end="")
    print()`, stdin: '4' },
    { t: 'Alternando símbolos (listras)', h: '<p>Usando o resto da divisão, alternamos o símbolo por linha: linhas pares com #, ímpares com ponto.</p>', code: R`for i in range(4):
    for j in range(5):
        if i % 2 == 0:
            print("#", end="")
        else:
            print(".", end="")
    print()` },
    { t: 'Tabuleiro: dependendo de linha e coluna', h: '<p>A condição pode misturar as duas variáveis. Ao somar linha e coluna, as posições vizinhas alternam: um tabuleiro de xadrez.</p>', code: R`for i in range(3):
    for j in range(4):
        if (i + j) % 2 == 0:
            print("#", end="")
        else:
            print(".", end="")
    print()` },
    { t: 'No Blockly', h: '<p>Encaixe um bloco <b>repita</b> dentro de outro. Para imprimir sem pular linha, use o bloco <b>imprima (sem pular linha)</b> disponível no laboratório; e coloque um <b>imprima</b> vazio ao final de cada linha.</p>' }
  ],
  erros: [
    ['Esquecer o <code>print()</code> vazio no fim de cada linha', 'Todos os símbolos saem numa linha só.'],
    ['Colocar o <code>print()</code> vazio dentro do laço interno', 'Cada símbolo fica em uma linha: pula a cada coluna.'],
    ['Usar o mesmo nome (<code>i</code>) nos dois laços', 'O interno sobrescreve o externo. Use nomes diferentes (i e j).'],
    ['Recuo errado do laço interno', 'Ele precisa estar recuado dentro do externo; o corpo do interno, recuado mais um nível.'],
    ['Usar <code>print("#", end=)</code> sem as aspas', 'É <code>end=""</code>, com duas aspas.']
  ],
  flash: [
    ['O que são laços aninhados?', 'Um laço dentro de outro.'],
    ['Quantas vezes o corpo interno executa em 3 × 5?', '15 vezes.'],
    ['Para que serve `end=""`?', 'Não pular linha depois do print.'],
    ['Para que serve o `print()` vazio?', 'Pular para a linha seguinte.'],
    ['Onde fica o `print()` vazio?', 'No corpo do laço externo, depois do laço interno.'],
    ['Quem varia mais rápido: o laço externo ou o interno?', 'O interno.'],
    ['Como fazer uma escada de `*`?', 'O interno vai de 0 até i (depende da linha).'],
    ['Como alternar símbolos por linha?', '`i % 2 == 0`.'],
    ['Como fazer o padrão de xadrez?', '`(i + j) % 2 == 0`.'],
    ['Por que usar nomes diferentes nos dois laços?', 'Para o interno não sobrescrever o externo.']
  ],
  mc: [
    ['Laços aninhados são…', ['dois laços em sequência', 'um laço dentro de outro', 'um laço sem corpo', 'um laço infinito'], 1, 'O interno fica dentro do corpo do externo.'],
    ['Quantas vezes o corpo interno executa em `for i in range(3): for j in range(5): ...`?', ['8', '15', '5', '3'], 1, '3 × 5.'],
    ['`print("*", end="")` faz…', ['imprime e pula linha', 'imprime sem pular linha', 'não imprime', 'dá erro'], 1, 'end="" troca o pulo por nada.'],
    ['Para pular para a próxima linha depois do laço interno usamos…', ['print("")', 'print()', 'end=""', 'break'], 1, 'Um print vazio.'],
    ['Onde fica o `print()` vazio num retângulo?', ['Dentro do laço interno', 'No corpo do externo, depois do interno', 'Antes dos dois laços', 'Fora dos dois laços'], 1, 'Uma vez por linha.'],
    ['O que imprime `for i in range(3): print("*", end="")` seguido de `print()`?', ['*', '***', '* * *', 'Nada'], 1, 'Três asteriscos na mesma linha.'],
    ['Na escada (`for j in range(i)` com i de 1 a 4), a terceira linha tem…', ['2 asteriscos', '3 asteriscos', '4 asteriscos', '1 asterisco'], 1, 'A linha i tem i asteriscos.'],
    ['Qual condição alterna o símbolo a cada linha?', ['i % 2 == 0', 'j == 0', 'i == j', 'i > j'], 0, 'Par/ímpar da linha.'],
    ['`(i + j) % 2 == 0` é verdadeira em…', ['posições vizinhas sempre', 'posições alternadas, como num tabuleiro', 'todas as posições', 'nenhuma posição'], 1, 'Padrão de xadrez.'],
    ['Para i = 0 e j = 1, `(i + j) % 2 == 0` é…', ['verdadeira', 'falsa', 'erro', 'indefinida'], 1, '1 % 2 = 1.'],
    ['Se os dois laços usarem `i`, o que acontece?', ['Nada', 'O interno sobrescreve o externo', 'Dá erro de sintaxe', 'Os dois funcionam em paralelo'], 1, 'Mesma variável.'],
    ['Quantos asteriscos tem no total uma escada com N = 4?', ['4', '8', '10', '16'], 2, '1+2+3+4.'],
    ['Um laço externo com 2 voltas e interno com 3 voltas imprime quantos símbolos (um por volta interna)?', ['5', '6', '2', '3'], 1, '2 × 3.'],
    ['Qual é a função do laço externo no desenho em grade?', ['Percorrer as colunas', 'Percorrer as linhas', 'Pular linha', 'Ler a entrada'], 1, 'Cada volta é uma linha.'],
    ['Num desenho de L linhas e C colunas, o laço interno geralmente repete…', ['L vezes', 'C vezes por linha', 'L + C vezes', 'uma vez'], 1, 'Uma volta por coluna.'],
    ['`for i in range(2): for j in range(2): print(i*j, end="")` com `print()` depois do interno imprime…', ['00 e 00', '00 e 01', '01 e 01', '11 e 11'], 1, 'i=0 → 0,0; i=1 → 0,1.'],
    ['O que imprime `print(1, end="")`, `print(2, end="")`, `print()`?', ['1 2', '12', '1\n2', 'Nada'], 1, 'Os dois ficam juntos.'],
    ['Para uma grade 3 × 4 de #, o programa deve ler L e C ou fixar valores?', ['Só fixar', 'Pode ler L e C com input', 'Não pode ler', 'Só C'], 1, 'As dimensões podem vir da entrada.']
  ],
  vf: [
    ['No laço aninhado, o interno executa por completo a cada volta do externo.', true, 'É a característica dos aninhados.'],
    ['`print("*", end="")` pula a linha após imprimir.', false, 'Não pula.'],
    ['O `print()` vazio serve para descer uma linha.', true, 'Imprime só a quebra de linha.'],
    ['Podemos usar `i` como variável dos dois laços sem problemas.', false, 'O interno sobrescreve o externo.'],
    ['Em 3 × 4 o corpo interno executa 12 vezes.', true, '3 × 4.'],
    ['Numa escada, o laço interno tem sempre o mesmo número de voltas.', false, 'Depende do valor de i.'],
    ['O `print()` vazio deve ficar dentro do laço interno.', false, 'Fica no externo, depois do interno.'],
    ['`(i + j) % 2` alterna entre 0 e 1 em posições vizinhas.', true, 'Base do tabuleiro.'],
    ['Os laços aninhados só funcionam com `range`.', false, 'Mas é o uso mais comum para figuras.'],
    ['No Blockly, é possível colocar um bloco repita dentro de outro.', true, 'Encaixe normal.'],
    ['O laço mais interno é o que varia mais rápido.', true, 'Roda inteiro a cada volta do externo.'],
    ['Um desenho com 5 linhas e 5 colunas executa o corpo interno 10 vezes.', false, '5 × 5 = 25.']
  ],
  pred: [
    { code: R`for i in range(3):
    print("*", end="")
print()`, out: '***', expl: 'Três asteriscos na mesma linha.' },
    { code: R`for i in range(2):
    for j in range(3):
        print(j, end="")
    print()`, out: '012\n012', expl: 'Cada linha imprime 0, 1, 2.' },
    { code: R`n = 3
for i in range(1, n + 1):
    for j in range(i):
        print("#", end="")
    print()`, out: '#\n##\n###', expl: 'A linha i tem i símbolos.' },
    { code: R`for i in range(2):
    for j in range(2):
        print("x")`, out: 'x\nx\nx\nx', expl: '2 × 2 = 4 voltas; cada print pula linha.' },
    { code: R`for i in range(3):
    print(i, end=" ")
print("fim")`, out: '0 1 2 fim', expl: 'end=" " deixa um espaço depois de cada número.' },
    { code: R`for i in range(2):
    for j in range(2):
        print(i * j, end="")
    print()`, out: '00\n01', expl: 'i=0: 0·0 e 0·1; i=1: 1·0 e 1·1.' }
  ],
  caderno: [
    { q: 'Quantas vezes o corpo interno executa em: (a) 2 × 6 (b) 4 × 4 (c) 1 × 9 (d) 0 × 5?', a: '(a) 12 · (b) 16 · (c) 9 · (d) 0.' },
    { q: 'Desenhe no caderno a saída de: <code>for i in range(3): for j in range(3): print("#" if j &lt;= i else ".", end="")</code> seguido de <code>print()</code> por linha.', a: 'Linha 0: <code>#..</code>; linha 1: <code>##.</code>; linha 2: <code>###</code>.' },
    { q: 'Escreva um programa que lê L e C e imprime um retângulo de * com L linhas e C colunas.', a: '<code>l = int(input())</code>; <code>c = int(input())</code>; <code>for i in range(l):</code> / <code>    for j in range(c):</code> / <code>        print("*", end="")</code> / <code>    print()</code>.' },
    { q: 'Por que o <code>print()</code> vazio precisa estar com o recuo do laço externo e não do interno?', a: 'Porque ele deve rodar uma vez por linha (depois que o interno terminar), e não uma vez por coluna.' }
  ],
  pbl: {
    titulo: 'Escada de asteriscos',
    cenario: '<p>Um professor quer exibir uma <b>escada</b> na tela: a primeira linha com 1 asterisco, a segunda com 2, e assim até a linha <b>N</b>. Leia N e imprima a escada.</p>',
    etapas: ['Leia N.', 'Laço externo: i de 1 a N (linhas).', 'Laço interno: imprima i asteriscos sem pular linha.', 'Depois do interno, um print() vazio.'],
    dicas: ['O interno é `for j in range(i):`.', 'Não esqueça `end=""` no print do asterisco.'],
    starter: '# Escada de asteriscos\n',
    solucao: R`n = int(input())
for i in range(1, n + 1):
    for j in range(i):
        print("*", end="")
    print()`,
    tests: [['3', '*\n**\n***'], ['1', '*'], ['5', '*\n**\n***\n****\n*****'], ['2', '*\n**']]
  },
  desafios: [
    {
      titulo: 'Bandeira Mudante',
      enun: '<p>Uma bandeira é desenhada em <b>L</b> linhas e <b>C</b> colunas de símbolos. As linhas numeradas de 1 em diante alternam: a primeira, a terceira, a quinta… (linhas de número ímpar) são preenchidas com <code>#</code>, e a segunda, a quarta… com <code>.</code>. Leia L e C e imprima a bandeira.</p>',
      entrada: 'Duas linhas: `L` e `C`, ambos entre 1 e 20.', saida: 'L linhas com C caracteres cada.',
      exemplos: [['3\n4', '####\n....\n####'], ['1\n1', '#']],
      starter: '# Aula 13 - Bandeira Mudante\n',
      solucao: R`l = int(input())
c = int(input())
for i in range(l):
    for j in range(c):
        if i % 2 == 0:
            print("#", end="")
        else:
            print(".", end="")
    print()`,
      tests: [['3\n4', '####\n....\n####'], ['1\n1', '#'], ['2\n3', '###\n...'], ['4\n2', '##\n..\n##\n..']],
      dicas: ['Dois laços: linhas por fora, colunas por dentro.', 'Com i começando em 0, a primeira linha é a de índice 0 (par): #.', 'O print() vazio fica depois do laço interno.']
    },
    {
      titulo: 'Bandeira Radical',
      enun: '<p>Agora a bandeira é um <b>tabuleiro</b>: o símbolo da primeira posição (primeira linha, primeira coluna) é <code>#</code> e, a partir dele, os símbolos <b>alternam</b> entre <code>#</code> e <code>.</code> tanto ao andar na linha quanto na coluna. Leia L e C e imprima o tabuleiro.</p>',
      entrada: 'Duas linhas: `L` e `C`, ambos entre 1 e 20.', saida: 'L linhas com C caracteres cada.',
      exemplos: [['3\n4', '#.#.\n.#.#\n#.#.'], ['2\n2', '#.\n.#']],
      starter: '# Aula 13 - Bandeira Radical\n',
      solucao: R`l = int(input())
c = int(input())
for i in range(l):
    for j in range(c):
        if (i + j) % 2 == 0:
            print("#", end="")
        else:
            print(".", end="")
    print()`,
      tests: [['3\n4', '#.#.\n.#.#\n#.#.'], ['2\n2', '#.\n.#'], ['1\n3', '#.#'], ['2\n5', '#.#.#\n.#.#.']],
      dicas: ['Use a soma i + j: se for par, #; se for ímpar, ponto.', 'Mesma estrutura da bandeira anterior, só muda a condição.']
    }
  ]
});
