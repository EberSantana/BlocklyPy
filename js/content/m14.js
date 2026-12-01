(window.MODULES = window.MODULES || []).push({
  id: 14, titulo: 'Introdução a listas', icone: '📋', tempo: '60 min',
  saci: 'https://olimpiada.ic.unicamp.br/saci/cursos/python/14/', visual: 'lista',
  objetivos: [
    'Entender uma lista como uma coleção ordenada de valores guardada em uma única variável',
    'Criar listas, acrescentar itens com append e consultar o tamanho com len',
    'Acessar elementos pelo índice (começando em 0)',
    'Percorrer listas com for e filtrar valores'
  ],
  resumo: `<h3>Uma variável, vários valores</h3>
<p>Imagine guardar as notas de 30 alunos: seriam 30 variáveis? Para isso existem as <b>listas</b>: uma única variável que guarda uma <b>sequência de valores</b>, cada um numa posição chamada <b>índice</b>. O primeiro índice é o <b>0</b>.</p>
<p>Principais ferramentas: <code>[]</code> cria uma lista vazia; <code>lista.append(x)</code> acrescenta no final; <code>len(lista)</code> diz o tamanho; <code>lista[i]</code> consulta a posição i; e <code>for x in lista:</code> percorre todos os itens.</p>`,
  passos: [
    { t: 'Criando e consultando', h: '<p>Colchetes e valores separados por vírgula. Cada valor tem um índice, a partir de 0.</p>', code: R`notas = [80, 60, 90]
print(notas[0])
print(notas[2])
print(len(notas))`, nota: 'Três itens: índices 0, 1 e 2. O tamanho é 3, mas o último índice é 2.' },
    { t: 'Começando vazia e acrescentando', h: '<p>Uma lista vazia cresce com <code>append</code>. Cada append coloca o item no <b>final</b>.</p>', code: R`xs = []
xs.append(4)
xs.append(9)
xs.append(1)
print(xs)
print(len(xs))`, nota: 'A lista tem 3 itens: [4, 9, 1].' },
    { t: 'Percorrendo com for', h: '<p>Na forma <code>for x in lista</code>, a variável x recebe cada item, na ordem.</p>', code: R`precos = [10, 20, 30]
total = 0
for p in precos:
    total = total + p
print(total)`, nota: 'Soma = 60. Não é preciso usar índices.' },
    { t: 'Lendo N valores e guardando', h: '<p>Combinando o que já vimos: ler N, criar a lista vazia e acrescentar cada valor lido.</p>', code: R`n = int(input())
notas = []
for i in range(n):
    notas.append(int(input()))
print(notas)`, stdin: '3\n80\n60\n90', nota: 'Agora os valores continuam disponíveis depois do laço, e podemos usá-los várias vezes.' },
    { t: 'Filtrando: criando outra lista', h: '<p>Um laço com <code>if</code> pode montar uma <b>nova lista</b> só com os itens que interessam.</p>', code: R`notas = [80, 60, 70, 90, 10]
honra = []
for nota in notas:
    if nota >= 70:
        honra.append(nota)
print(len(honra))
print(honra)`, nota: 'Foram 3 notas ≥ 70.' },
    { t: 'Acessando pelo índice: ordem inversa', h: '<p>Com <code>range</code> e índices, podemos andar em qualquer ordem. O último item da lista de tamanho <code>n</code> é <code>lista[n - 1]</code>.</p>', code: R`xs = [1, 2, 3, 4]
n = len(xs)
for i in range(n):
    print(xs[n - 1 - i])`, nota: 'Imprime 4, 3, 2, 1.' },
    { t: 'Listas no Blockly', h: '<p>No menu <b>Listas</b> há blocos para criar uma lista vazia, acrescentar um item, obter o tamanho e consultar a posição. No laboratório, o bloco <b>acrescente à lista</b> gera o <code>append</code>. Lembre: o Blockly conta a partir de 1 em alguns blocos, enquanto o Python conta do 0.</p>' }
  ],
  erros: [
    ['Usar o índice igual ao tamanho: <code>lista[len(lista)]</code>', '<code>IndexError</code>: o último índice é <code>len(lista) - 1</code>.'],
    ['Esperar que o primeiro item seja <code>lista[1]</code>', 'Em Python, o primeiro é o índice 0.'],
    ['Esquecer de criar a lista antes do <code>append</code>', '<code>NameError</code>. Crie com <code>[]</code> antes do laço.'],
    ['Criar a lista vazia DENTRO do laço', 'Ela é esvaziada a cada volta e só sobra o último item.'],
    ['Escrever <code>lista = lista.append(x)</code>', 'O append não devolve a lista: ela vira <code>None</code>. Só escreva <code>lista.append(x)</code>.']
  ],
  flash: [
    ['O que é uma lista?', 'Uma variável que guarda uma sequência ordenada de valores.'],
    ['Como criar uma lista vazia?', '`[]`'],
    ['Como acrescentar um item no final?', '`lista.append(x)`'],
    ['Como saber o tamanho?', '`len(lista)`'],
    ['Qual o índice do primeiro item?', '0'],
    ['Qual o índice do último item?', '`len(lista) - 1`'],
    ['Como percorrer todos os itens?', '`for x in lista:`'],
    ['O que é `IndexError`?', 'Tentar usar um índice que não existe na lista.'],
    ['Onde criar a lista vazia?', 'Antes do laço.'],
    ['Como filtrar itens?', 'for + if + append numa nova lista.']
  ],
  mc: [
    ['Uma lista serve para…', ['guardar vários valores numa só variável', 'repetir comandos', 'tomar decisões', 'ler números'], 0, 'Coleção ordenada.'],
    ['Qual é o índice do primeiro elemento de uma lista?', ['0', '1', '-1', 'Depende'], 0, 'Em Python, começa em 0.'],
    ['`notas = [80, 60, 90]`; `print(notas[2])` imprime…', ['60', '90', '80', 'Erro'], 1, 'Índice 2 é o terceiro item.'],
    ['`len([4, 9, 1])` vale…', ['2', '3', '4', '9'], 1, 'Três itens.'],
    ['Como se acrescenta um item no final?', ['lista.add(x)', 'lista.append(x)', 'lista + x', 'lista.insert(x)'], 1, 'append.'],
    ['Como criar uma lista vazia?', ['{}', '()', '[]', 'vazia'], 2, 'Colchetes vazios.'],
    ['`for p in [10, 20, 30]: total = total + p` com total = 0 resulta em…', ['30', '60', '10', '0'], 1, '10+20+30.'],
    ['Qual erro ocorre com `xs = [1, 2]; print(xs[2])`?', ['SyntaxError', 'IndexError', 'NameError', 'TypeError'], 1, 'Índice 2 não existe.'],
    ['O último índice de uma lista com 5 itens é…', ['4', '5', '6', '0'], 0, 'len - 1.'],
    ['Onde deve ser criada a lista vazia ao ler N valores?', ['Antes do laço', 'Dentro do laço', 'Depois do laço', 'Não é preciso criar'], 0, 'Se criar dentro, ela é esvaziada a cada volta.'],
    ['Depois de `xs = []; xs.append(4); xs.append(9)`, `len(xs)` vale…', ['1', '2', '4', '9'], 1, 'Dois appends.'],
    ['`[1, 2, 3].append(10)` seguido de print da lista mostra…', ['[1, 2, 3]', '[1, 2, 3, 10]', '[10, 1, 2, 3]', 'Erro'], 1, 'Vai para o fim.'],
    ['Qual código monta a lista dos valores ≥ 70?', ['for x in notas: if x >= 70: honra.append(x)', 'for x in notas: honra = x', 'honra = notas >= 70', 'honra.append(notas)'], 0, 'Filtro com append.'],
    ['Com `xs = [1, 2, 3, 4]` e `n = len(xs)`, `xs[n - 1]` vale…', ['3', '4', '1', 'Erro'], 1, 'Último item.'],
    ['O que o `lista = lista.append(x)` faz?', ['Funciona normalmente', 'Faz lista virar None', 'Duplica o item', 'Apaga o item'], 1, 'append devolve None.'],
    ['Quantas vezes executa `for x in [5, 6, 7, 8]`?', ['3', '4', '5', '8'], 1, 'Uma volta por item.'],
    ['`notas = [80, 60, 70, 90, 10]`: quantas são ≥ 70?', ['2', '3', '4', '5'], 1, '80, 70 e 90.'],
    ['Qual das alternativas lê N números e guarda na lista?', ['for i in range(n): lista.append(int(input()))', 'lista = int(input())', 'lista = [n]', 'for i in lista: input()'], 0, 'Padrão de leitura.']
  ],
  vf: [
    ['O primeiro elemento de uma lista tem índice 0.', true, 'Em Python.'],
    ['`len(lista)` devolve o último índice.', false, 'Devolve o tamanho; o último índice é len - 1.'],
    ['`lista.append(x)` acrescenta x ao final.', true, 'Sempre no fim.'],
    ['Uma lista guarda apenas um valor por vez.', false, 'Guarda vários.'],
    ['`for x in lista:` percorre os itens na ordem.', true, 'Do primeiro ao último.'],
    ['`lista = lista.append(x)` é a forma correta de acrescentar.', false, 'O append devolve None.'],
    ['Acessar um índice inexistente causa IndexError.', true, 'Ex.: lista de 2 itens e lista[2].'],
    ['A lista vazia é criada com `[]`.', true, 'Colchetes.'],
    ['Criar a lista vazia dentro do laço de leitura é a melhor prática.', false, 'Ela é esvaziada a cada volta.'],
    ['É possível guardar em uma lista os valores lidos com input.', true, 'Com int(input()) e append.'],
    ['Com `for x in lista`, precisamos conhecer o índice de x.', false, 'O x já recebe cada item.'],
    ['Um filtro pode criar uma nova lista usando for, if e append.', true, 'Padrão muito usado.']
  ],
  pred: [
    { code: R`xs = [3, 5, 7]
print(xs[0])
print(xs[2])`, out: '3\n7', expl: 'Índices 0 e 2.' },
    { code: R`xs = []
xs.append(4)
xs.append(9)
print(len(xs))`, out: '2', expl: 'Dois appends.' },
    { code: R`xs = [2, 4, 6]
for x in xs:
    print(x * 2)`, out: '4\n8\n12', expl: 'Cada item dobrado.' },
    { code: R`xs = [1, 2, 3]
xs.append(10)
print(xs)`, out: '[1, 2, 3, 10]', expl: 'append coloca no fim; print mostra a lista.' },
    { code: R`n = int(input())
lista = []
for i in range(n):
    lista.append(int(input()))
print(lista[1])`, stdin: '3\n5\n6\n7', out: '6', expl: 'Índice 1 é o segundo valor lido.' },
    { code: R`xs = [10, 20, 30]
total = 0
for x in xs:
    total = total + x
print(total)`, out: '60', expl: '10+20+30.' }
  ],
  caderno: [
    { q: 'Para <code>L = [5, 8, 13, 21]</code>, diga: (a) <code>L[0]</code> (b) <code>L[3]</code> (c) <code>len(L)</code> (d) o que dá <code>L[4]</code>.', a: '(a) 5 · (b) 21 · (c) 4 · (d) IndexError, pois o último índice é 3.' },
    { q: 'Escreva um programa que lê N números, guarda numa lista e imprime a soma.', a: '<code>n = int(input())</code>; <code>xs = []</code>; <code>for i in range(n):</code> / <code>    xs.append(int(input()))</code>; <code>s = 0</code>; <code>for x in xs:</code> / <code>    s = s + x</code>; <code>print(s)</code>.' },
    { q: 'Teste de mesa: <code>xs = []</code>; <code>for i in range(1, 5): xs.append(i * i)</code>; <code>print(xs)</code>.', a: '<code>[1, 4, 9, 16]</code>.' },
    { q: 'Escreva um programa que, dada uma lista de notas, monta outra lista só com as notas menores que 60.', a: '<code>baixas = []</code>; <code>for nota in notas:</code> / <code>    if nota &lt; 60:</code> / <code>        baixas.append(nota)</code>.' }
  ],
  pbl: {
    titulo: 'Lista dos aprovados',
    cenario: '<p>Numa turma, <b>aprovado</b> é quem tem nota <b>60 ou mais</b>. Leia <b>N</b> e as <b>N</b> notas (uma por linha), guarde-as numa lista e imprima, na ordem em que foram lidas, apenas as notas dos aprovados (uma por linha).</p>',
    etapas: ['Leia N e crie a lista vazia.', 'Leia as notas e use append.', 'Percorra a lista com for.', 'Imprima as notas ≥ 60.'],
    dicas: ['Dá para fazer em um só laço, mas o exercício pede guardar a lista.', 'O limite entra: `>= 60`.'],
    starter: '# Lista dos aprovados\n',
    solucao: R`n = int(input())
notas = []
for i in range(n):
    notas.append(int(input()))
for nota in notas:
    if nota >= 60:
        print(nota)`,
    tests: [['4\n70\n50\n60\n10', '70\n60'], ['3\n60\n61\n62', '60\n61\n62'], ['3\n10\n90\n20', '90'], ['2\n100\n0', '100']]
  },
  desafios: [
    {
      titulo: 'Lista de Honra',
      enun: '<p>A escola divulga a <b>Lista de Honra</b> com as notas <b>70 ou mais</b>. Leia <b>N</b> e as <b>N</b> notas (uma por linha). Imprima, na primeira linha, <b>quantas</b> notas entram na lista de honra e, nas linhas seguintes, essas notas, na ordem em que foram lidas.</p>',
      entrada: 'Primeira linha: `N`. Depois, N inteiros entre 0 e 100.', saida: 'A quantidade, e depois as notas da lista de honra, uma por linha.',
      exemplos: [['5\n80\n60\n70\n90\n10', '3\n80\n70\n90'], ['2\n10\n20', '0']],
      starter: '# Aula 14 - Lista de Honra\n',
      solucao: R`n = int(input())
notas = []
for i in range(n):
    notas.append(int(input()))
honra = []
for nota in notas:
    if nota >= 70:
        honra.append(nota)
print(len(honra))
for h in honra:
    print(h)`,
      tests: [['5\n80\n60\n70\n90\n10', '3\n80\n70\n90'], ['2\n10\n20', '0'], ['1\n100', '1\n100'], ['3\n70\n70\n69', '2\n70\n70']],
      dicas: ['Guarde as notas lidas numa lista e crie outra lista para a honra.', 'Imprima primeiro `len(honra)`.', 'Depois percorra a lista de honra imprimindo cada nota.']
    },
    {
      titulo: 'Do fim para o começo',
      enun: '<p>Leia <b>N</b> e depois <b>N</b> inteiros (um por linha). Imprima os números em <b>ordem inversa</b> à da leitura, um por linha.</p>',
      entrada: 'Primeira linha: `N` (N ≥ 1). Depois, N inteiros.', saida: 'Os N números, do último para o primeiro.',
      exemplos: [['3\n1\n2\n3', '3\n2\n1'], ['1\n9', '9']],
      starter: '# Aula 14 - Do fim para o começo\n',
      solucao: R`n = int(input())
xs = []
for i in range(n):
    xs.append(int(input()))
for i in range(n):
    print(xs[n - 1 - i])`,
      tests: [['3\n1\n2\n3', '3\n2\n1'], ['1\n9', '9'], ['4\n5\n5\n6\n7', '7\n6\n5\n5']],
      dicas: ['Primeiro guarde todos os valores numa lista.', 'O último item está no índice `n - 1`.', 'No laço, o índice do item a imprimir é `n - 1 - i`.']
    }
  ]
});
