(window.MODULES = window.MODULES || []).push({
  id: 8, titulo: 'Execuções condicionais encadeadas', icone: '🪜', tempo: '55 min',
  saci: 'https://olimpiada.ic.unicamp.br/saci/cursos/python/8/', visual: 'elif',
  objetivos: [
    'Reconhecer quando as condições dependem uma da outra (mesma variável, várias faixas)',
    'Escrever if / elif / else e explicar por que só um ramo é executado',
    'Perceber que a ordem das condições pode mudar o resultado',
    'Resolver problemas com faixas de valores e com comparações entre variáveis'
  ],
  resumo: `<h3>Faixas de valores</h3>
<p>Muitos problemas têm <b>mais de dois caminhos</b>: conceito A, B ou C; 1, 2 ou 3 pontos; frete por faixa de peso. Como todas as condições olham para a <b>mesma variável</b>, elas são <b>encadeadas</b>: ao escolher um ramo, os outros devem ser ignorados.</p>
<p>Por isso <b>não se escrevem vários if seguidos</b>: uma nota 85 imprimiria "A" e também "B". A solução é encadear — um if/else dentro do outro, ou a forma abreviada do Python: <code>if / elif / else</code> (<i>elif</i> = "senão se").</p>`,
  passos: [
    { t: 'O problema dos if separados', h: '<p>Conceito A para média ≥ 80, B para média ≥ 50. Com dois if seguidos, quem tem 85 passa nos dois testes:</p>', code: R`nota = int(input())
if nota >= 80:
    print("A")
if nota >= 50:
    print("B")`, stdin: '85', nota: 'Saída: A e B. Ninguém tem dois conceitos! Os testes estão independentes, mas as faixas dependem uma da outra.' },
    { t: 'Solução 1: if dentro do else', h: '<p>Se não for A, aí sim testamos se é B; se também não for, só pode ser C. Cada if/else fica dentro do else anterior.</p>', code: R`nota = int(input())
if nota >= 80:
    print("A")
else:
    if nota >= 50:
        print("B")
    else:
        print("C")`, stdin: '85' },
    { t: 'Solução 2: elif (a forma abreviada)', h: '<p>O <code>elif</code> faz exatamente o mesmo, com menos recuos. As condições são testadas <b>de cima para baixo</b> e, assim que uma é verdadeira, o resto é ignorado.</p>', code: R`nota = int(input())
if nota >= 80:
    print("A")
elif nota >= 50:
    print("B")
else:
    print("C")`, stdin: '62', nota: 'Pode haver quantos <code>elif</code> forem necessários. O <code>else</code> final é opcional e cobre "todo o resto".' },
    { t: 'A ordem das condições importa', h: '<p>Como o primeiro teste verdadeiro vence, é preciso começar pela condição <b>mais restritiva</b>. Veja o que acontece ao inverter:</p>', code: R`nota = int(input())
if nota >= 50:
    print("B")
elif nota >= 80:
    print("A")
else:
    print("C")`, stdin: '90', nota: 'Erro de lógica: 90 ≥ 50 já é verdadeiro, então o programa nunca chega ao <code>nota &gt;= 80</code>. O Python não avisa — o resultado simplesmente fica errado.' },
    { t: 'Faixas com limites nos dois lados', h: '<p>Frete por peso (em gramas): até 1000 g custa 10; até 5000 g custa 25; acima disso custa 60. Cada <code>elif</code> só é testado se o anterior falhou, então basta o limite superior.</p>', code: R`peso = int(input())
if peso <= 1000:
    print(10)
elif peso <= 5000:
    print(25)
else:
    print(60)`, stdin: '3000' },
    { t: 'No Blockly: senão se', h: '<p>O bloco <b>se</b> tem a engrenagem de configuração. Arraste o bloco <b>senão se</b> para baixo do <b>se</b>: aparecem um novo encaixe de condição e uma nova abertura "então". Dá para encadear quantos forem necessários.</p>' }
  ],
  erros: [
    ['Usar vários <code>if</code> em vez de <code>elif</code> para faixas', 'Mais de uma condição pode ser verdadeira e várias respostas saem. Use <code>elif</code>.'],
    ['Começar pela condição menos restritiva', '<code>if nota &gt;= 50</code> antes de <code>nota &gt;= 80</code> faz o A nunca aparecer. Comece pela mais específica.'],
    ['Errar a fronteira entre faixas (<code>&lt;</code> × <code>&lt;=</code>)', 'Teste os valores exatos: 800, 801, 1400, 1401…'],
    ['<code>elif</code> sem <code>if</code> antes, ou fora de alinhamento', '<code>SyntaxError</code>. Alinhe if, elif e else na mesma coluna.'],
    ['Esquecer o <code>else</code> e deixar um valor sem tratamento', 'Pergunte: "e se nenhuma condição for verdadeira?"']
  ],
  flash: [
    ['O que são condições **encadeadas**?', 'Condições que dependem umas das outras: todas olham a mesma variável.'],
    ['Por que não usar vários `if` seguidos para faixas?', 'Mais de uma condição pode ser verdadeira ao mesmo tempo.'],
    ['O que significa `elif`?', '"Senão se": testa outra condição só se as anteriores falharam.'],
    ['Quantos ramos de um if/elif/else executam?', 'Só um: o primeiro cuja condição for verdadeira (ou o else).'],
    ['Em que ordem o Python testa if/elif?', 'De cima para baixo, parando no primeiro verdadeiro.'],
    ['Por onde começar a lista de condições?', 'Pela mais restritiva (ex.: `>= 80` antes de `>= 50`).'],
    ['O `else` final é obrigatório?', 'Não, mas é útil para cobrir "todo o resto".'],
    ['Como encadear no Blockly?', 'Engrenagem do bloco se → arrastar “senão se”.'],
    ['Como testar faixas?', 'Com os valores nas fronteiras: abaixo, exato e acima.'],
    ['`elif` equivale a…', 'Um `if` dentro de um `else`, com menos recuos.']
  ],
  mc: [
    ['Qual problema há em dois `if` seguidos para dar conceito A (≥ 80) e B (≥ 50)?', ['Dá erro de sintaxe', 'Uma nota 85 imprime A e B', 'Nada imprime', 'Só imprime B'], 1, 'As duas condições são verdadeiras para 85.'],
    ['O que significa `elif`?', ['Fim do if', 'Senão se', 'Repita enquanto', 'Escreva na tela'], 1, 'Testa outra condição se as anteriores falharam.'],
    ['Quantos ramos de um if/elif/else são executados?', ['Todos', 'Dois', 'Só um', 'Nenhum'], 2, 'O primeiro verdadeiro (ou o else).'],
    ['Com `nota >= 80`→A, `elif nota >= 50`→B, `else`→C, nota 62 imprime…', ['A', 'B', 'C', 'A e B'], 1, '62 < 80, mas ≥ 50.'],
    ['Mesmo programa, nota 80 imprime…', ['A', 'B', 'C', 'Nada'], 0, '80 ≥ 80.'],
    ['Mesmo programa, nota 49 imprime…', ['A', 'B', 'C', 'Nada'], 2, 'Nenhuma condição é verdadeira: else.'],
    ['Em `if nota >= 50: B / elif nota >= 80: A / else: C`, nota 90 imprime…', ['A', 'B', 'C', 'A e B'], 1, '90 ≥ 50 é verdadeiro primeiro; o elif nem é testado.'],
    ['Por que a ordem das condições importa?', ['Porque o Python lê de baixo para cima', 'Porque o primeiro teste verdadeiro encerra a escolha', 'Não importa', 'Por estética'], 1, 'Os testes são feitos de cima para baixo.'],
    ['Frete: `peso <= 1000` → 10; `elif peso <= 5000` → 25; `else` → 60. Para 3000, o frete é…', ['10', '25', '60', '0'], 1, '3000 > 1000, mas ≤ 5000.'],
    ['Mesmo frete: para 1000, o resultado é…', ['10', '25', '60', 'Erro'], 0, '1000 <= 1000 é verdadeiro.'],
    ['Mesmo frete: para 5001, o resultado é…', ['10', '25', '60', 'Erro'], 2, 'Cai no else.'],
    ['Para "800 < D ≤ 1400", depois de testar `D <= 800` primeiro, basta escrever…', ['elif D <= 1400', 'elif D > 1400', 'else', 'if D == 1400'], 0, 'O `elif` só é testado se D > 800.'],
    ['Como encadear condições no Blockly?', ['Usando o bloco repita', 'Engrenagem do bloco se → arrastar "senão se"', 'Criando variável', 'Não é possível'], 1, 'Dá para adicionar vários "senão se".'],
    ['O `elif` pode aparecer várias vezes numa mesma estrutura?', ['Não, só uma', 'Sim, quantas forem necessárias', 'Só duas', 'Só com else'], 1, 'Uma estrutura pode ter muitos elif.'],
    ['Para achar a carta que falta, com A == B, o número que falta é…', ['A', 'B', 'C', 'A + B'], 2, 'A e B formam um par; a carta solitária é C.'],
    ['Num jogo de memória com 2 pares (N e M) e cartas 8, 8, 96 viradas, a que falta é…', ['8', '96', '104', '0'], 1, 'O 8 já tem par; falta o par do 96.'],
    ['Qual estrutura cobre "tudo o que não foi tratado antes"?', ['elif', 'else', 'if', 'print'], 1, 'O else final.'],
    ['Qual alinhamento está correto?', ['if e elif na mesma coluna', 'elif mais recuado que o if', 'elif na margem e if recuado', 'tanto faz'], 0, 'if, elif e else começam na mesma coluna.']
  ],
  vf: [
    ['Para dar um único conceito (A, B ou C) devemos encadear as condições.', true, 'As faixas dependem uma da outra.'],
    ['Dois `if` seguidos nunca podem imprimir duas respostas para o mesmo valor.', false, 'Podem: se as condições se sobrepõem, as duas executam.'],
    ['`elif` é a forma abreviada de um `if` dentro de um `else`.', true, 'Menos recuos, mesmo efeito.'],
    ['O Python testa as condições de baixo para cima.', false, 'Testa de cima para baixo e para no primeiro verdadeiro.'],
    ['Num if/elif/else, vários ramos podem ser executados.', false, 'Só um é executado.'],
    ['A ordem dos `elif` pode mudar o resultado do programa.', true, 'O primeiro verdadeiro decide.'],
    ['O `else` final é obrigatório numa estrutura com `elif`.', false, 'É opcional.'],
    ['Num programa com `if nota >= 80`, `elif nota >= 50`, a nota 80 cai no primeiro ramo.', true, '`>=` inclui o 80.'],
    ['O Python avisa quando as condições estão na ordem errada.', false, 'Não: o programa roda, só dá resposta errada.'],
    ['Podemos usar mais de um `elif`.', true, 'Quantos precisar.'],
    ['No Blockly, o "senão se" é adicionado pela engrenagem do bloco se.', true, 'Igual ao "senão".'],
    ['Num jogo de memória com quatro cartas (dois pares), se A == B, a carta que falta tem o número de C.', true, 'A e B já formam um par; C é o que sobrou.']
  ],
  pred: [
    { code: R`nota = int(input())
if nota >= 80:
    print("A")
elif nota >= 50:
    print("B")
else:
    print("C")`, stdin: '85', out: 'A', expl: '85 ≥ 80: ramo A.' },
    { code: R`nota = int(input())
if nota >= 80:
    print("A")
elif nota >= 50:
    print("B")
else:
    print("C")`, stdin: '79', out: 'B', expl: '79 < 80, mas ≥ 50.' },
    { code: R`nota = int(input())
if nota >= 80:
    print("A")
elif nota >= 50:
    print("B")
else:
    print("C")`, stdin: '49', out: 'C', expl: 'Nenhuma condição é verdadeira: else.' },
    { code: R`nota = int(input())
if nota >= 50:
    print("B")
elif nota >= 80:
    print("A")
else:
    print("C")`, stdin: '90', out: 'B', expl: 'Ordem errada: 90 ≥ 50 já é verdadeiro e encerra a escolha.' },
    { code: R`nota = int(input())
if nota >= 80:
    print("A")
if nota >= 50:
    print("B")`, stdin: '85', out: 'A\nB', expl: 'Dois if independentes: ambos são verdadeiros.' },
    { code: R`peso = int(input())
if peso <= 1000:
    print(10)
elif peso <= 5000:
    print(25)
else:
    print(60)`, stdin: '5000', out: '25', expl: '5000 > 1000; 5000 <= 5000 é verdadeiro.' }
  ],
  caderno: [
    { q: 'Escreva um programa que lê a idade e imprime <code>crianca</code> (até 11), <code>adolescente</code> (12 a 17) ou <code>adulto</code> (18 ou mais).', a: '<code>idade = int(input())</code> / <code>if idade &lt;= 11:</code> print("crianca") / <code>elif idade &lt;= 17:</code> print("adolescente") / <code>else:</code> print("adulto"). O elif só é testado se idade &gt; 11.' },
    { q: 'O que o programa imprime para as notas 100, 80, 79, 50 e 49? <code>if nota &gt;= 80: A</code> / <code>elif nota &gt;= 50: B</code> / <code>else: C</code>', a: '100 → A · 80 → A · 79 → B · 50 → B · 49 → C.' },
    { q: 'Por que não podemos trocar o <code>elif</code> por um segundo <code>if</code> no programa dos conceitos? Dê um exemplo de nota que mostra o problema.', a: 'Com dois if, a nota 85 passa nas duas condições e imprime A e B. Com elif, só o primeiro ramo verdadeiro é executado.' },
    { q: 'Uma pontuação vale 1 ponto até 800 cm, 2 pontos até 1400 cm e 3 acima disso. Escreva os testes (D) e diga qual ponto vale 1400.', a: '<code>if D &lt;= 800: 1</code> / <code>elif D &lt;= 1400: 2</code> / <code>else: 3</code>. O 1400 vale <b>2</b> pontos (o limite entra na segunda faixa).' }
  ],
  pbl: {
    titulo: 'Classificação de desempenho',
    cenario: '<p>Uma plataforma de estudos classifica o desempenho do aluno a partir da nota (0 a 100): <b>90 ou mais</b>: <code>Excelente</code>; <b>70 a 89</b>: <code>Bom</code>; <b>50 a 69</b>: <code>Regular</code>; <b>abaixo de 50</b>: <code>Insuficiente</code>. Leia a nota e imprima a classificação.</p>',
    etapas: ['Leia a nota.', 'Liste as faixas da maior para a menor.', 'Escreva if / elif / elif / else seguindo essa ordem.', 'Teste as fronteiras: 90, 89, 70, 69, 50, 49.'],
    dicas: ['Comece pela faixa mais alta (`nota >= 90`).', 'Como o elif só roda se o anterior falhou, basta o limite inferior de cada faixa.'],
    starter: '# Classificação de desempenho\n',
    solucao: R`nota = int(input())
if nota >= 90:
    print("Excelente")
elif nota >= 70:
    print("Bom")
elif nota >= 50:
    print("Regular")
else:
    print("Insuficiente")`,
    tests: [['95', 'Excelente'], ['90', 'Excelente'], ['89', 'Bom'], ['70', 'Bom'], ['69', 'Regular'], ['50', 'Regular'], ['49', 'Insuficiente'], ['0', 'Insuficiente']]
  },
  desafios: [
    {
      titulo: 'Basquete de robôs',
      enun: '<p>A olimpíada de robótica quer um placar automático para as cestas. A pontuação depende da distância <b>D</b>, em centímetros, entre o robô e o início da quadra, que tem 2000 cm: <b>D ≤ 800</b>: 1 ponto; <b>800 &lt; D ≤ 1400</b>: 2 pontos; <b>1400 &lt; D ≤ 2000</b>: 3 pontos.</p>',
      entrada: 'Uma linha com o inteiro `D` (0 ≤ D ≤ 2000).', saida: 'Uma linha com 1, 2 ou 3.',
      exemplos: [['1720', '3'], ['250', '1'], ['1400', '2']],
      starter: '# Aula 8 - Basquete de robôs\n',
      solucao: R`d = int(input())
if d <= 800:
    print(1)
elif d <= 1400:
    print(2)
else:
    print(3)`,
      tests: [['1720', '3'], ['250', '1'], ['1400', '2'], ['800', '1'], ['801', '2'], ['0', '1'], ['2000', '3'], ['1401', '3']],
      dicas: ['Três faixas = if / elif / else.', 'Comece pela menor faixa (`D <= 800`).', 'Confira os valores exatos: 800, 801, 1400 e 1401.'],
      porque: 'No exemplo oficial, D = 1400 vale 2 pontos, então o limite superior da faixa do meio é <b>incluído</b> (<code>&lt;=</code>).'
    },
    {
      titulo: 'Cartas',
      enun: '<p>Num mini-game de memória há <b>quatro cartas</b>: dois pares, um com o número N e outro com o número M (N ≠ M). Três cartas já foram viradas, com os números A, B e C. Descubra o número da carta que ainda falta virar (a que forma par com a carta que está sozinha).</p>',
      entrada: 'Três linhas, com os inteiros `A`, `B` e `C` (0 ≤ A, B, C ≤ 100).', saida: 'Uma linha com o número da carta que falta.',
      exemplos: [['40\n11\n40', '11'], ['8\n8\n96', '96']],
      starter: '# Aula 8 - Cartas\n',
      solucao: R`a = int(input())
b = int(input())
c = int(input())
if a == b:
    print(c)
elif a == c:
    print(b)
else:
    print(a)`,
      tests: [['40\n11\n40', '11'], ['8\n8\n96', '96'], ['5\n7\n7', '5'], ['7\n5\n7', '5'], ['3\n9\n9', '3']],
      dicas: ['Duas das três cartas viradas formam um par; a terceira está sozinha.', 'Se A == B, o par é A e B, e a carta sozinha é C. Teste os outros casos com elif.', 'O número que falta é igual ao da carta sozinha.']
    }
  ]
});
