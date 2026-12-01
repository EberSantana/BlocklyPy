(window.MODULES = window.MODULES || []).push({
  id: 11, titulo: 'Par/ímpar e interromper o laço', icone: '⛔', tempo: '50 min',
  saci: 'https://olimpiada.ic.unicamp.br/saci/cursos/python/11/', visual: 'break',
  objetivos: [
    'Usar o operador % (resto da divisão) para testar se um número é par ou ímpar',
    'Interromper um laço com break quando já se achou a resposta',
    'Combinar for, if e break em problemas de busca',
    'Saber o que acontece com os dados que sobram na entrada'
  ],
  resumo: `<h3>Resto da divisão e parada antecipada</h3>
<p>O operador <code>%</code> devolve o <b>resto</b> da divisão inteira: <code>10 % 3</code> é 1, pois 10 = 3·3 + 1. Se <code>x % 2 == 0</code>, o número é <b>par</b>; senão é <b>ímpar</b>.</p>
<p>Às vezes, no meio de um laço, já descobrimos a resposta e não faz sentido continuar. O comando <code>break</code> <b>interrompe o laço</b> imediatamente; o programa segue para a linha depois do laço.</p>`,
  passos: [
    { t: 'O operador %', h: '<p>Calcule alguns restos:</p>', code: R`print(10 % 3)
print(8 % 2)
print(7 % 7)
print(4 % 10)`, nota: 'Resultado 0 significa que a divisão é exata. Quando o primeiro número é menor que o segundo, o resto é ele mesmo (4 % 10 = 4).' },
    { t: 'Par ou ímpar', h: '<p>Todo número par tem resto 0 na divisão por 2.</p>', code: R`x = int(input())
if x % 2 == 0:
    print("par")
else:
    print("impar")`, stdin: '7' },
    { t: 'Imprimindo só os pares', h: '<p>O if dentro do for filtra os valores.</p>', code: R`for i in range(10):
    if i % 2 == 0:
        print(i)`, nota: 'Troque <code>% 2 == 0</code> por <code>% 3 == 0</code> e veja os múltiplos de 3.' },
    { t: 'Interrompendo com break', h: '<p>Quando <code>i</code> chega a 3, o laço é encerrado. Os valores 3 a 9 nunca são impressos.</p>', code: R`for i in range(10):
    if i == 3:
        break
    print(i)
print("fim")`, nota: 'O "fim" é impresso, pois está fora do laço.' },
    { t: 'Busca: o primeiro par', h: '<p>Lemos até N valores, mas paramos assim que achar o primeiro par. Se nenhum for par, o resultado fica -1.</p>', code: R`n = int(input())
primeiro = -1
for i in range(n):
    x = int(input())
    if x % 2 == 0:
        primeiro = x
        break
print(primeiro)`, stdin: '4\n3\n5\n8\n10', nota: 'O 10 nem chega a ser lido. Em muitos problemas isso não atrapalha, pois o programa termina logo em seguida.' },
    { t: 'break no Blockly', h: '<p>No menu <b>Laços</b> há o bloco <b>interromper laço</b> (<i>break</i>). Ele só pode ser usado <b>dentro</b> de um bloco de repetição, normalmente envolvido por um <b>se</b>.</p>' }
  ],
  erros: [
    ['Confundir <code>%</code> com porcentagem', 'Em programação, <code>%</code> é o resto da divisão.'],
    ['Usar <code>x % 2 = 0</code> (um só <code>=</code>)', '<code>SyntaxError</code>: para comparar, use <code>==</code>.'],
    ['Escrever <code>break</code> fora de qualquer laço', '<code>SyntaxError</code>.'],
    ['Colocar o <code>print</code> do resultado dentro do laço depois do break', 'Esse print nunca roda na volta em que o break é executado. Imprima depois do laço.'],
    ['Esquecer de dar um valor inicial para o resultado da busca', 'Se nada for encontrado, a variável não existe: <code>NameError</code>. Comece com -1, por exemplo.']
  ],
  flash: [
    ['O que faz o operador `%`?', 'Devolve o resto da divisão inteira.'],
    ['Quanto é `10 % 3`?', '1'],
    ['Como testar se `x` é par?', '`x % 2 == 0`'],
    ['Como testar se `x` é múltiplo de 5?', '`x % 5 == 0`'],
    ['O que faz o `break`?', 'Interrompe o laço imediatamente.'],
    ['Depois do break, o programa…', 'Continua na linha logo após o laço.'],
    ['Onde se usa o break?', 'Só dentro de um laço, geralmente dentro de um if.'],
    ['Em uma busca, por que dar um valor inicial como -1?', 'Para ter uma resposta caso nada seja encontrado.'],
    ['`4 % 10` vale…', '4 (o resto é o próprio 4).'],
    ['Bloco Blockly do break', '"interromper laço" no menu Laços.']
  ],
  mc: [
    ['O operador `%` calcula…', ['a porcentagem', 'o resto da divisão', 'a divisão', 'a multiplicação'], 1, 'Resto da divisão inteira.'],
    ['`10 % 3` vale…', ['0', '1', '3', '3.33'], 1, '10 = 3·3 + 1.'],
    ['Qual condição testa se x é par?', ['x % 2 == 1', 'x % 2 == 0', 'x / 2 == 0', 'x % 2 = 0'], 1, 'Resto 0 na divisão por 2.'],
    ['`8 % 2` vale…', ['0', '1', '2', '4'], 0, 'A divisão é exata.'],
    ['`4 % 10` vale…', ['0', '4', '10', '2.5'], 1, 'O resto é o próprio 4.'],
    ['O que faz o `break`?', ['Reinicia o laço', 'Interrompe o laço', 'Pula só uma volta', 'Encerra o Python'], 1, 'Sai do laço.'],
    ['Depois do break, a execução continua…', ['no início do laço', 'na linha após o laço', 'no fim do programa sempre', 'em lugar nenhum'], 1, 'Depois do laço.'],
    ['`for i in range(10): if i == 3: break; print(i)` imprime…', ['0 1 2', '0 1 2 3', '3', '0 a 9'], 0, 'Para quando i vale 3, antes do print.'],
    ['Quantos valores imprime `for i in range(10): if i % 2 == 0: print(i)`?', ['3', '5', '10', '0'], 1, '0, 2, 4, 6 e 8.'],
    ['Em quais lugares o break pode aparecer?', ['Em qualquer lugar do programa', 'Dentro de um laço', 'Só dentro de if', 'Só no começo'], 1, 'Apenas dentro de laços.'],
    ['Na busca do primeiro par, entrada 4, 3, 5, 8, 10: o resultado é…', ['3', '8', '10', '-1'], 1, '8 é o primeiro par.'],
    ['Na mesma busca, entrada 3, 1, 3, 5: o resultado é…', ['-1', '0', '5', 'Erro'], 0, 'Nenhum par: fica o valor inicial.'],
    ['Por que a variável de resultado começa em -1?', ['Por obrigação do Python', 'Para ter uma resposta caso nada seja achado', 'Para acelerar o laço', 'Não há motivo'], 1, 'Valor de "não encontrado".'],
    ['Qual condição testa "x é múltiplo de 3"?', ['x % 3 == 0', 'x / 3 == 0', 'x % 3 == 3', 'x == 3'], 0, 'Resto 0 na divisão por 3.'],
    ['`7 % 7` vale…', ['0', '1', '7', '49'], 0, 'Divisão exata.'],
    ['No Blockly, o break ("interromper laço") deve ficar…', ['fora de qualquer laço', 'dentro de um bloco de repetição', 'no início do programa', 'dentro do bloco imprima'], 1, 'Só tem efeito dentro de laços.'],
    ['`print(15 % 4)` imprime…', ['3', '4', '1', '0'], 0, '15 = 4·3 + 3.'],
    ['Qual das situações pede break?', ['Somar todos os valores', 'Parar assim que achar o primeiro valor desejado', 'Contar todos os pares', 'Imprimir uma tabela'], 1, 'A busca antecipada.']
  ],
  vf: [
    ['`10 % 3` é igual a 1.', true, 'O resto de 10 por 3.'],
    ['`x % 2 == 0` é verdadeiro para números ímpares.', false, 'É verdadeiro para pares.'],
    ['O break interrompe o laço em que está.', true, 'E o programa continua depois do laço.'],
    ['O break pode ser usado fora de laços.', false, 'Causa SyntaxError.'],
    ['Depois de um break, o programa termina totalmente.', false, 'Só o laço termina.'],
    ['O zero é par.', true, '0 % 2 == 0.'],
    ['Em `for` + `if` + `break`, o break costuma ficar dentro do if.', true, 'Para parar só quando a condição for verdadeira.'],
    ['`5 % 10` vale 0.', false, 'Vale 5.'],
    ['Um valor inicial como -1 ajuda a indicar "não encontrado".', true, 'É uma convenção comum.'],
    ['`%` é o símbolo da porcentagem em Python.', false, 'É o resto da divisão.'],
    ['Quando o break é executado, as voltas restantes do laço não acontecem.', true, 'O laço é encerrado.'],
    ['O Blockly não possui bloco de break.', false, 'Existe o bloco "interromper laço".']
  ],
  pred: [
    { code: R`print(10 % 3)
print(8 % 2)
print(7 % 7)`, out: '1\n0\n0', expl: 'Restos: 1, 0, 0.' },
    { code: R`for i in range(10):
    if i == 3:
        break
    print(i)`, out: '0\n1\n2', expl: 'Na volta i=3, o break corta o laço antes do print.' },
    { code: R`for i in range(5):
    if i % 2 == 0:
        print(i)`, out: '0\n2\n4', expl: 'Só os pares.' },
    { code: R`n = int(input())
for i in range(n):
    x = int(input())
    if x % 2 == 0:
        print(x)
        break`, stdin: '3\n5\n8\n9', out: '8', expl: '5 é ímpar; 8 é par: imprime e para.' },
    { code: R`print(15 % 4)
print(4 % 10)`, out: '3\n4', expl: '15 = 4·3 + 3; 4 < 10, então o resto é 4.' },
    { code: R`for i in range(3):
    print(i)
    break
print("fim")`, out: '0\nfim', expl: 'O break age na primeira volta, depois do print.' }
  ],
  caderno: [
    { q: 'Calcule: (a) <code>17 % 5</code> (b) <code>20 % 4</code> (c) <code>3 % 8</code> (d) <code>100 % 7</code>', a: '(a) 2 · (b) 0 · (c) 3 · (d) 2.' },
    { q: 'Escreva um programa que lê um número e imprime <code>multiplo</code> se for múltiplo de 5, ou <code>nao</code> caso contrário.', a: '<code>x = int(input())</code> / <code>if x % 5 == 0:</code> print("multiplo") / <code>else:</code> print("nao").' },
    { q: 'Faça o teste de mesa: <code>for i in range(6): if i % 3 == 0: print(i)</code>. Quais valores são impressos?', a: '0 e 3.' },
    { q: 'Explique, com suas palavras, quando usar <code>break</code> e dê um exemplo.', a: 'Quando já se achou a resposta e continuar seria desperdício. Exemplo: procurar o primeiro número par em uma lista de valores lidos.' }
  ],
  pbl: {
    titulo: 'Alarme de temperatura',
    cenario: '<p>Um sensor mede a temperatura de uma máquina <b>N</b> vezes. Se alguma medição chegar a <b>50 graus ou mais</b>, o alarme deve disparar na hora e o programa deve parar de ler. Leia N e as N medições (uma por linha). Imprima <code>ALARME</code> se alguma medição foi ≥ 50; caso contrário, imprima <code>OK</code>.</p>',
    etapas: ['Leia N.', 'Crie uma variável de resultado valendo "OK".', 'No for, leia cada medição.', 'Se for ≥ 50, mude o resultado para "ALARME" e use break.', 'Imprima o resultado depois do laço.'],
    dicas: ['O resultado começa como `"OK"` e só muda se houver alarme.', 'O print vem depois do laço, sem recuo.'],
    starter: '# Alarme de temperatura\n',
    solucao: R`n = int(input())
resultado = "OK"
for i in range(n):
    t = int(input())
    if t >= 50:
        resultado = "ALARME"
        break
print(resultado)`,
    tests: [['3\n20\n30\n40', 'OK'], ['3\n20\n50\n10', 'ALARME'], ['2\n60\n10', 'ALARME'], ['1\n49', 'OK']]
  },
  desafios: [
    {
      titulo: 'Parada Ordenada',
      enun: '<p>Uma esteira entrega <b>N</b> caixas numeradas e elas deveriam chegar em ordem <b>não decrescente</b> (cada número maior ou igual ao anterior). Leia N e os N números, um por linha. Assim que encontrar um número <b>menor</b> que o anterior, pare de ler e imprima <code>desordenado</code>. Se chegar ao final sem problemas, imprima <code>ordenado</code>.</p>',
      entrada: 'Primeira linha: `N` (N ≥ 1). Depois, N inteiros, um por linha.', saida: '`ordenado` ou `desordenado`.',
      exemplos: [['4\n1\n2\n3\n4', 'ordenado'], ['4\n1\n3\n2\n4', 'desordenado']],
      starter: '# Aula 11 - Parada Ordenada\n',
      solucao: R`n = int(input())
anterior = int(input())
resultado = "ordenado"
for i in range(n - 1):
    x = int(input())
    if x < anterior:
        resultado = "desordenado"
        break
    anterior = x
print(resultado)`,
      tests: [['4\n1\n2\n3\n4', 'ordenado'], ['4\n1\n3\n2\n4', 'desordenado'], ['1\n5', 'ordenado'], ['3\n5\n5\n6', 'ordenado'], ['3\n9\n1\n2', 'desordenado']],
      dicas: ['Leia o primeiro número antes do laço; ele é o "anterior".', 'O laço roda N-1 vezes, comparando cada novo número com o anterior.', 'Não esqueça de atualizar o anterior no fim de cada volta.']
    },
    {
      titulo: 'O primeiro par',
      enun: '<p>Leia <b>N</b> e depois <b>N</b> inteiros (um por linha). Imprima o <b>primeiro número par</b> que aparecer, parando a leitura assim que ele for encontrado. Se não houver nenhum par, imprima <code>-1</code>.</p>',
      entrada: 'Primeira linha: `N`. Depois, N inteiros não negativos.', saida: 'O primeiro par, ou -1.',
      exemplos: [['4\n3\n5\n8\n10', '8'], ['3\n1\n3\n5', '-1']],
      starter: '# Aula 11 - O primeiro par\n',
      solucao: R`n = int(input())
primeiro = -1
for i in range(n):
    x = int(input())
    if x % 2 == 0:
        primeiro = x
        break
print(primeiro)`,
      tests: [['4\n3\n5\n8\n10', '8'], ['3\n1\n3\n5', '-1'], ['1\n2', '2'], ['2\n0\n3', '0']],
      dicas: ['Comece com `primeiro = -1`.', 'Use `x % 2 == 0` para testar o par.', 'O break fica dentro do if, junto com a atribuição.']
    }
  ]
});
