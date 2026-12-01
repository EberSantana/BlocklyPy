(window.MODULES = window.MODULES || []).push({
  id: 12, titulo: 'Repetição controlada por variável', icone: '🔢', tempo: '50 min',
  saci: 'https://olimpiada.ic.unicamp.br/saci/cursos/python/12/', visual: 'for',
  objetivos: [
    'Usar a variável do laço (i) dentro do corpo, não só para contar',
    'Controlar o início, o fim e o passo com range(início, fim, passo)',
    'Percorrer de 1 até N com range(1, N + 1)',
    'Resolver problemas de soma, contagem e busca usando o valor de i'
  ],
  resumo: `<h3>A variável do laço trabalha para você</h3>
<p>Até agora, o <code>i</code> do <code>for</code> só servia para contar voltas. Mas ele é uma variável de verdade: podemos <b>usá-la nas contas</b> dentro do laço. Isso permite somar 1+2+3+…+N, montar tabuadas e achar a <b>posição</b> em que algo acontece.</p>
<p>O <code>range</code> aceita até três valores: <code>range(início, fim, passo)</code>. O <b>fim nunca entra</b>. Para ir de 1 até N, escrevemos <code>range(1, N + 1)</code>.</p>`,
  passos: [
    { t: 'range(início, fim)', h: '<p>Com dois valores, o laço começa em <b>início</b> e vai até <b>fim - 1</b>.</p>', code: R`for i in range(1, 5):
    print(i)`, nota: 'Imprime 1, 2, 3, 4. O 5 não entra.' },
    { t: 'Do 1 até N', h: '<p>Para incluir o N, o fim é <code>N + 1</code>. Veja a soma 1 + 2 + … + N.</p>', code: R`n = int(input())
soma = 0
for i in range(1, n + 1):
    soma = soma + i
print(soma)`, stdin: '4', nota: 'Para N = 4: 1+2+3+4 = 10.' },
    { t: 'Usando o i na conta (tabuada)', h: '<p>Multiplicamos o número lido por cada valor de i.</p>', code: R`n = int(input())
for i in range(1, 11):
    print(n * i)`, stdin: '3' },
    { t: 'O passo', h: '<p>O terceiro valor é o <b>passo</b>: de quanto em quanto o i varia. Passo negativo faz contagem regressiva.</p>', code: R`for i in range(0, 10, 3):
    print(i)
print("---")
for i in range(5, 0, -1):
    print(i)`, nota: 'Primeiro: 0, 3, 6, 9. Depois: 5, 4, 3, 2, 1 (o 0 não entra).' },
    { t: 'Guardando a posição', h: '<p>Para saber <b>em qual posição</b> algo acontece, use o i (começando em 1) e guarde-o numa variável. Aqui buscamos a posição do primeiro par:</p>', code: R`n = int(input())
posicao = 0
for i in range(1, n + 1):
    x = int(input())
    if x % 2 == 0:
        posicao = i
        break
print(posicao)`, stdin: '4\n3\n5\n8\n10', nota: 'O 8 é o terceiro valor, então a posição é 3.' },
    { t: 'No Blockly: contar com', h: '<p>No menu <b>Laços</b>, o bloco <b>contar com i de 1 até 10 por 1</b> faz o mesmo que <code>range(1, 11)</code>. Atenção: no Blockly o valor final <b>entra</b> (de 1 até 10 vai até o 10). Por isso, ao converter para Python, o gerador escreve <code>range(1, 11)</code>.</p>' }
  ],
  erros: [
    ['Esquecer o <code>+ 1</code>: <code>range(1, n)</code> querendo incluir o n', 'O último valor nunca entra. Escreva <code>range(1, n + 1)</code>.'],
    ['Passo negativo com início menor que o fim: <code>range(1, 5, -1)</code>', 'Não gera nenhum valor. Na contagem regressiva, o início deve ser maior que o fim.'],
    ['Usar o i fora do laço esperando o valor da primeira volta', 'Depois do laço, o i guarda o valor da <b>última</b> volta.'],
    ['Alterar o i dentro do laço (<code>i = i + 1</code>)', 'Não muda o número de voltas: na próxima volta, o for sobrescreve o i.'],
    ['Confundir posição (1, 2, 3…) com valor lido', 'Posição vem do i; valor vem do input.']
  ],
  flash: [
    ['O que faz `range(1, 5)`?', 'Gera 1, 2, 3, 4.'],
    ['Como ir do 1 até N (inclusive)?', '`range(1, N + 1)`'],
    ['Qual o significado de `range(a, b, p)`?', 'De a até antes de b, de p em p.'],
    ['`range(0, 10, 3)` gera…', '0, 3, 6, 9.'],
    ['`range(5, 0, -1)` gera…', '5, 4, 3, 2, 1.'],
    ['O valor final do range entra?', 'Nunca (no Python).'],
    ['Como guardar a posição de um achado?', 'Atribuir o i a uma variável quando a condição for verdadeira.'],
    ['Soma de 1 até N: o que usar?', 'Acumulador + `range(1, N + 1)` somando i.'],
    ['Depois do laço, quanto vale o i?', 'O valor da última volta.'],
    ['Bloco Blockly equivalente ao for', '"contar com i de … até … por …".']
  ],
  mc: [
    ['`range(1, 5)` gera…', ['1, 2, 3, 4, 5', '1, 2, 3, 4', '0, 1, 2, 3, 4', '2, 3, 4'], 1, 'O fim não entra.'],
    ['Para percorrer de 1 até N inclusive, usamos…', ['range(N)', 'range(1, N)', 'range(1, N + 1)', 'range(0, N + 1)'], 2, 'Fim = N + 1.'],
    ['`range(0, 10, 3)` gera…', ['0, 3, 6, 9', '3, 6, 9', '0, 3, 6', '0, 10, 3'], 0, 'De 3 em 3, antes do 10.'],
    ['`range(5, 0, -1)` gera…', ['5, 4, 3, 2, 1, 0', '5, 4, 3, 2, 1', '0, 1, 2, 3, 4', 'Nada'], 1, 'O 0 não entra.'],
    ['Qual a soma impressa para N = 4 em `for i in range(1, n+1): soma = soma + i`?', ['6', '10', '4', '24'], 1, '1+2+3+4.'],
    ['`range(1, 5, -1)` gera…', ['1, 2, 3, 4', 'Nada', '5, 4, 3, 2', 'Erro'], 1, 'Passo negativo com início < fim.'],
    ['Na tabuada do 3 (`print(n * i)` com i de 1 a 10), o terceiro valor impresso é…', ['3', '6', '9', '12'], 2, '3 × 3.'],
    ['Quantos valores gera `range(2, 7)`?', ['4', '5', '6', '7'], 1, '2, 3, 4, 5, 6.'],
    ['Depois de `for i in range(3): pass`, quanto vale i?', ['0', '2', '3', 'Não existe'], 1, 'Valor da última volta.'],
    ['Na busca da posição do primeiro par (entrada 4, 3, 5, 8, 10), a posição é…', ['2', '3', '8', '4'], 1, 'O 8 é o terceiro valor.'],
    ['Na mesma busca com entrada 3, 1, 3, 5 (nenhum par), a posição impressa é…', ['0', '-1', '3', 'Erro'], 0, 'O valor inicial permanece.'],
    ['Alterar o i dentro do laço (`i = i + 1`) faz o que com o número de voltas?', ['Pula voltas', 'Nada: o for sobrescreve o i', 'Dá erro', 'Cria laço infinito'], 1, 'O for atribui o próximo valor.'],
    ['`range(2, 2)` gera…', ['2', 'Nada', '0, 1', 'Erro'], 1, 'Início = fim: sem voltas.'],
    ['Qual `range` gera 2, 4, 6, 8?', ['range(2, 8, 2)', 'range(2, 9, 2)', 'range(1, 8, 2)', 'range(2, 10)'], 1, 'Fim 9 para incluir o 8.'],
    ['No Blockly, o bloco "contar com i de 1 até 10" inclui o 10?', ['Não', 'Sim', 'Só com passo 2', 'Depende do navegador'], 1, 'No bloco, o limite final entra; o gerador converte para range(1, 11).'],
    ['O que a variável posição guarda em `posicao = i`?', ['O valor lido', 'O número da volta', 'O total', 'O resto'], 1, 'i é o número da volta.'],
    ['Qual laço imprime 10, 20, 30?', ['for i in range(1, 4): print(i * 10)', 'for i in range(3): print(i * 10)', 'for i in range(10, 31): print(i)', 'for i in range(1, 3): print(i * 10)'], 0, 'i = 1, 2, 3 vezes 10.'],
    ['Para uma contagem regressiva de 10 a 1 usamos…', ['range(10, 0, -1)', 'range(1, 10, -1)', 'range(10, 1)', 'range(10, 0)'], 0, 'Início maior, passo negativo.']
  ],
  vf: [
    ['`range(1, 5)` inclui o número 5.', false, 'O fim nunca entra.'],
    ['`range(1, n + 1)` percorre de 1 até n.', true, 'Fim = n + 1.'],
    ['O terceiro valor de range é o passo.', true, 'range(início, fim, passo).'],
    ['`range(5, 0, -1)` faz uma contagem regressiva.', true, '5, 4, 3, 2, 1.'],
    ['Podemos usar o i dentro de contas no corpo do laço.', true, 'Ele é uma variável normal.'],
    ['Alterar o i dentro do laço muda quantas voltas o for dá.', false, 'A próxima volta sobrescreve o i.'],
    ['`range(1, 5, -1)` gera os valores 5, 4, 3, 2.', false, 'Não gera nada.'],
    ['Depois do laço, o i guarda o valor da última volta.', true, 'Existe depois do laço.'],
    ['A soma de 1 até 4 é 10.', true, '1+2+3+4.'],
    ['O Blockly usa o mesmo laço "repita N vezes" para fazer contagens com passo.', false, 'Existe o bloco "contar com i de … até … por …".'],
    ['`range(3)` equivale a `range(0, 3)`.', true, 'O início padrão é 0.'],
    ['Para achar a posição do primeiro par, guardamos o i quando acharmos o par.', true, 'Com o break logo depois.']
  ],
  pred: [
    { code: R`for i in range(1, 5):
    print(i)`, out: '1\n2\n3\n4', expl: 'O fim (5) não entra.' },
    { code: R`for i in range(3, 6):
    print(i)`, out: '3\n4\n5', expl: 'De 3 a 5.' },
    { code: R`n = int(input())
soma = 0
for i in range(1, n + 1):
    soma = soma + i
print(soma)`, stdin: '4', out: '10', expl: '1+2+3+4.' },
    { code: R`for i in range(0, 10, 3):
    print(i)`, out: '0\n3\n6\n9', expl: 'Passo 3.' },
    { code: R`for i in range(5, 0, -1):
    print(i)`, out: '5\n4\n3\n2\n1', expl: 'Contagem regressiva; o 0 não entra.' },
    { code: R`for i in range(2, 2):
    print("x")
print("ok")`, out: 'ok', expl: 'Início = fim: nenhuma volta.' }
  ],
  caderno: [
    { q: 'Escreva o <code>range</code> que gera: (a) 1 a 10 (b) 0 a 9 (c) 2, 4, 6, 8, 10 (d) 10, 9, …, 1.', a: '(a) <code>range(1, 11)</code> · (b) <code>range(10)</code> · (c) <code>range(2, 11, 2)</code> · (d) <code>range(10, 0, -1)</code>.' },
    { q: 'Faça o teste de mesa: <code>s = 0</code>; <code>for i in range(1, 5): s = s + i * i</code>; <code>print(s)</code>.', a: 'i=1 → 1; i=2 → 5; i=3 → 14; i=4 → 30. Imprime <b>30</b>.' },
    { q: 'Escreva um programa que lê N e imprime a soma dos números pares de 1 até N.', a: '<code>n = int(input())</code>; <code>s = 0</code>; <code>for i in range(1, n + 1):</code> / <code>    if i % 2 == 0:</code> / <code>        s = s + i</code>; <code>print(s)</code>.' },
    { q: 'Por que, ao buscar a posição de algo, é melhor usar <code>range(1, n + 1)</code> do que <code>range(n)</code>?', a: 'Porque as pessoas contam posições a partir de 1; assim o próprio i já é a posição. Com range(n) seria preciso somar 1.' }
  ],
  pbl: {
    titulo: 'Tabuada',
    cenario: '<p>Um professor quer gerar a <b>tabuada</b> de um número. Leia um inteiro <b>N</b> e imprima, um por linha, os resultados de N × 1, N × 2, …, N × 10.</p>',
    etapas: ['Leia N.', 'Use for i in range(1, 11).', 'Dentro do laço, imprima N * i.', 'Teste com 1, 3 e 10.'],
    dicas: ['O laço vai de 1 a 10: `range(1, 11)`.', 'Imprima só o resultado da conta, sem texto.'],
    starter: '# Tabuada\n',
    solucao: R`n = int(input())
for i in range(1, 11):
    print(n * i)`,
    tests: [['3', '3\n6\n9\n12\n15\n18\n21\n24\n27\n30'], ['1', '1\n2\n3\n4\n5\n6\n7\n8\n9\n10'], ['10', '10\n20\n30\n40\n50\n60\n70\n80\n90\n100']]
  },
  desafios: [
    {
      titulo: 'Prêmio do milhão',
      enun: '<p>Num programa de auditório, o prêmio acumulado cresce a cada dia: no dia <b>k</b> são acrescentados <b>k</b> reais (1 no primeiro dia, 2 no segundo, e assim por diante). O programa dura <b>N</b> dias. Dada a meta <b>L</b>, imprima o <b>primeiro dia</b> em que o prêmio acumulado chega a <b>L ou mais</b>. Se isso não acontecer em N dias, imprima <code>0</code>.</p>',
      entrada: 'Duas linhas: `N` e `L`.', saida: 'Uma linha com o dia, ou 0.',
      exemplos: [['10\n15', '5'], ['3\n100', '0']],
      starter: '# Aula 12 - Prêmio do milhão\n',
      solucao: R`n = int(input())
meta = int(input())
total = 0
dia_meta = 0
for dia in range(1, n + 1):
    total = total + dia
    if total >= meta:
        dia_meta = dia
        break
print(dia_meta)`,
      tests: [['10\n15', '5'], ['3\n100', '0'], ['1\n1', '1'], ['4\n10', '4'], ['4\n11', '0']],
      dicas: ['O acumulado do dia k é a soma 1 + 2 + … + k: some o dia ao total a cada volta.', 'Quando o total chegar à meta, guarde o dia e use break.', 'Comece com resposta 0.']
    },
    {
      titulo: 'Posição do primeiro par',
      enun: '<p>Leia <b>N</b> e depois <b>N</b> inteiros (um por linha). Imprima a <b>posição</b> (a partir de 1) do primeiro número par. Se não houver nenhum, imprima <code>0</code>.</p>',
      entrada: 'Primeira linha: `N`. Depois, N inteiros.', saida: 'A posição do primeiro par, ou 0.',
      exemplos: [['4\n3\n5\n8\n10', '3'], ['3\n1\n3\n5', '0']],
      starter: '# Aula 12 - Posição do primeiro par\n',
      solucao: R`n = int(input())
posicao = 0
for i in range(1, n + 1):
    x = int(input())
    if x % 2 == 0:
        posicao = i
        break
print(posicao)`,
      tests: [['4\n3\n5\n8\n10', '3'], ['3\n1\n3\n5', '0'], ['1\n2', '1'], ['2\n1\n4', '2']],
      dicas: ['Use `range(1, n + 1)` para o i já ser a posição.', 'Guarde o i quando x % 2 == 0.', 'Comece com posição 0.']
    }
  ]
});
