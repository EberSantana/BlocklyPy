(window.MODULES = window.MODULES || []).push({
  id: 7, titulo: 'Ainda sobre execução condicional', icone: '⚖️', tempo: '45 min',
  saci: 'https://olimpiada.ic.unicamp.br/saci/cursos/python/7/', visual: 'senao',
  objetivos: [
    'Diferenciar o se-então (faz ou ignora) do se-então-senão (escolhe entre dois caminhos)',
    'Escrever if / else corretamente, com dois-pontos e recuo',
    'Escolher entre dois resultados com base numa comparação',
    'Testar valores de fronteira (>, >=, <, <=)'
  ],
  resumo: `<h3>Dois caminhos possíveis</h3>
<p>O <b>se-então</b> executa uma ação só quando a condição é verdadeira; quando é falsa, nada acontece. Já o <b>se-então-senão</b> executa uma ação se a condição é verdadeira <b>e outra</b> se for falsa. Exemplo clássico: um carro autônomo <b>acelera</b> se a velocidade está abaixo da desejada e <b>desacelera</b> caso contrário.</p>
<p>Em Python, o "senão" é o <code>else</code>. Ele <b>não tem condição própria</b>: vale exatamente para "todo o resto".</p>`,
  passos: [
    { t: 'if e else', h: '<p>O programa lê a nota do exame e escreve "Aprovado" se ela for 65 ou mais; senão, escreve "Reprovado". O <code>else</code> fica alinhado com o <code>if</code> e também termina com dois-pontos.</p>', code: R`exame = int(input())
if exame >= 65:
    print("Aprovado")
else:
    print("Reprovado")`, stdin: '70', nota: 'Teste com 70, 65 e 64. O 65 é o valor de fronteira: aprova ou reprova?' },
    { t: 'O else não tem condição', h: '<p>O mesmo programa poderia ser escrito com dois if de condições opostas. Funciona, mas é mais fácil errar — por exemplo, usar <code>exame &lt;= 65</code> no segundo e deixar o 65 ser impresso nas duas vezes.</p>', code: R`exame = int(input())
if exame >= 65:
    print("Aprovado")
if exame < 65:
    print("Reprovado")`, stdin: '60', nota: 'Com <code>else</code> é impossível esquecer um caso ou executar os dois: um, e só um, dos caminhos roda.' },
    { t: 'Escolhendo entre dois valores', h: '<p>O if/else também serve para <b>guardar</b> um valor diferente em cada caso. Exemplo: o frete é grátis para compras de 100 ou mais; senão custa 15.</p>', code: R`valor = int(input())
if valor >= 100:
    frete = 0
else:
    frete = 15
print(frete)`, stdin: '80' },
    { t: 'Cuidado com a fronteira', h: '<p>A diferença entre <code>&gt;</code> e <code>&gt;=</code> só aparece no valor exato do limite. Antes de entregar, teste sempre: um valor abaixo, o limite e um valor acima.</p>', code: R`temp = int(input())
if temp > 30:
    print("calor")
else:
    print("agradavel")`, stdin: '30', nota: '30 não é maior que 30, então cai no <code>else</code>. Para incluir o 30 no calor, a condição seria <code>&gt;=</code>.' },
    { t: 'Adicionando o "senão" no Blockly', h: '<ol><li>Clique no botão de configuração (a engrenagem) do bloco <b>se</b>.</li><li>No painel que abre, arraste o bloco <b>senão</b> e encaixe-o embaixo do bloco <b>se</b>.</li><li>O bloco ganha uma abertura "senão" para os comandos do caso falso.</li><li>Clique de novo na engrenagem para fechar o painel.</li></ol><p>Tente no <a href="#/lab">Laboratório</a> com o exemplo do exame.</p>' }
  ],
  erros: [
    ['<code>else</code> sem um <code>if</code> antes', '<code>SyntaxError</code>. O else sempre acompanha um if.'],
    ['Escrever condição no else: <code>else x &lt; 3:</code>', '<code>SyntaxError</code>. O else não tem condição; use <code>elif</code> (aula seguinte) se precisar de outra.'],
    ['Esquecer os dois-pontos depois do else', 'A linha é só <code>else:</code>.'],
    ['<code>else</code> fora de alinhamento com o <code>if</code>', 'Os dois precisam começar na mesma coluna.'],
    ['Trocar <code>&gt;=</code> por <code>&gt;</code> no valor limite', 'Teste o valor exato da fronteira (por exemplo, 37 graus, 65 pontos).']
  ],
  flash: [
    ['Diferença entre **se-então** e **se-então-senão**?', 'O primeiro faz ou ignora; o segundo escolhe entre dois caminhos.'],
    ['Quando o `else` é executado?', 'Quando a condição do `if` é falsa.'],
    ['O `else` tem condição?', 'Não: ele vale para todo o resto.'],
    ['Como escrever o else?', '`else:` alinhado com o `if`, com os comandos recuados embaixo.'],
    ['Quantos ramos de um if/else executam por vez?', 'Exatamente um.'],
    ['Oposto de `x >= 10`', '`x < 10`'],
    ['Oposto de `x > 10`', '`x <= 10`'],
    ['Exemplo de se-então-senão no mundo real', 'Carro autônomo: acelera se abaixo da velocidade desejada, senão desacelera.'],
    ['Como adicionar o senão no Blockly?', 'Engrenagem do bloco se → arrastar senão para dentro.'],
    ['Que valores testar numa condição?', 'Abaixo do limite, o limite exato e acima do limite.']
  ],
  mc: [
    ['Qual a diferença entre se-então e se-então-senão?', ['Nenhuma', 'O segundo escolhe entre dois caminhos', 'O primeiro repete comandos', 'O segundo não tem condição'], 1, 'Com senão sempre um dos dois caminhos é executado.'],
    ['O `else` é executado quando…', ['a condição do if é verdadeira', 'a condição do if é falsa', 'sempre', 'nunca'], 1, 'Ele cobre o caso contrário.'],
    ['Qual é a forma correta de escrever o else?', ['else x > 3:', 'else:', 'else if:', 'else x:'], 1, 'O else não tem condição.'],
    ['Com `exame >= 65` → "Aprovado" / senão "Reprovado" e entrada 70, a saída é…', ['Aprovado', 'Reprovado', 'Nada', 'Erro'], 0, '70 ≥ 65.'],
    ['No mesmo programa, entrada 65 resulta em…', ['Aprovado', 'Reprovado', 'Os dois', 'Erro'], 0, '`>=` inclui o 65.'],
    ['No mesmo programa, entrada 64 resulta em…', ['Aprovado', 'Reprovado', 'Os dois', 'Nada'], 1, '64 não é ≥ 65.'],
    ['Quantos ramos de um if/else são executados em cada passagem?', ['0', '1', '2', 'Depende do computador'], 1, 'Exatamente um.'],
    ['No termômetro (`T >= 37` → febre, senão normal), T = 37 resulta em…', ['normal', 'febre', 'Erro', 'Nada'], 1, '37 ≥ 37.'],
    ['O else precisa estar alinhado com…', ['o print de dentro', 'o if correspondente', 'a margem sempre', 'o final do programa'], 1, 'Mesma coluna do if.'],
    ['Como adicionar o "senão" ao bloco se do Blockly?', ['Arrastando do menu Texto', 'Pelo botão de configuração (engrenagem) do bloco se', 'Digitando', 'Não é possível'], 1, 'A engrenagem abre o painel com o bloco senão.'],
    ['Qual a vantagem do else sobre dois if com condições contrárias?', ['É sempre mais rápido', 'Garante que um dos caminhos roda, sem precisar escrever a condição oposta', 'Permite três caminhos', 'Nenhuma'], 1, 'Evita esquecer ou repetir um caso.'],
    ['Com `valor >= 100` → frete 0, senão 15, e valor = 80, o frete é…', ['0', '15', '80', 'Erro'], 1, '80 < 100: cai no else.'],
    ['Com `temp > 30` → "calor", senão "agradavel", e temp = 30, a saída é…', ['calor', 'agradavel', 'Erro', 'Nada'], 1, '30 não é maior que 30.'],
    ['Qual condição é o oposto de `x >= 10`?', ['x <= 10', 'x > 10', 'x < 10', 'x != 10'], 2, 'O oposto de "maior ou igual" é "menor".'],
    ['"Se a velocidade < desejada, acelera; senão, desacelera" é um exemplo de…', ['se-então', 'se-então-senão', 'laço', 'variável'], 1, 'Duas ações para dois casos.'],
    ['Em `if a > b: … else: …`, com a == b, o que executa?', ['O ramo do if', 'O ramo do else', 'Os dois', 'Nenhum'], 1, '`a > b` é falso.'],
    ['Quantas condições escrevemos num if/else simples?', ['0', '1', '2', '3'], 1, 'Só o if tem condição.'],
    ['Qual é o erro de `if x > 0: … else x < 0: …`?', ['Faltam aspas', 'O else não leva condição', 'Falta variável', 'Nenhum'], 1, 'Use apenas `else:`.']
  ],
  vf: [
    ['O se-então-senão executa exatamente um dos dois caminhos.', true, 'Ou o do if, ou o do else.'],
    ['O `else` precisa de uma condição.', false, 'O else vale para todo o resto.'],
    ['Num if/else, os dois blocos podem ser executados na mesma passagem.', false, 'Apenas um deles é executado.'],
    ['`else:` termina com dois-pontos.', true, 'Assim como a linha do if.'],
    ['O oposto de `x > 5` é `x < 5`.', false, 'O oposto é `x <= 5`; o 5 também cai no caso contrário.'],
    ['Dá para guardar valores diferentes numa variável conforme a condição, usando if/else.', true, 'Exemplo do frete.'],
    ['Um `else` pode aparecer sem nenhum `if`.', false, 'Causa SyntaxError.'],
    ['Testar o valor de fronteira ajuda a descobrir se `>` ou `>=` é o correto.', true, 'A diferença só aparece no limite exato.'],
    ['No Blockly, o bloco se-então-senão é um bloco separado, sem relação com o se.', false, 'É o mesmo bloco se, ao qual se adiciona o senão pela engrenagem.'],
    ['O else deve ficar alinhado com o if.', true, 'Mesma coluna.'],
    ['Dois if com condições contrárias fazem exatamente o mesmo que if/else, sem nenhum risco.', false, 'Funcionam, mas é fácil errar a condição oposta.'],
    ['Com T = 37, o termômetro `if T >= 37` mostra "febre".', true, '37 ≥ 37 é verdadeiro.']
  ],
  pred: [
    { code: R`n = int(input())
if n >= 0:
    print("zero ou mais")
else:
    print("negativo")`, stdin: '-5', out: 'negativo', expl: '-5 não é ≥ 0: vai para o else.' },
    { code: R`n = int(input())
if n >= 0:
    print("zero ou mais")
else:
    print("negativo")`, stdin: '0', out: 'zero ou mais', expl: '0 ≥ 0 é verdadeiro.' },
    { code: R`exame = int(input())
if exame >= 65:
    print("Aprovado")
else:
    print("Reprovado")
print("fim")`, stdin: '64', out: 'Reprovado\nfim', expl: '64 vai para o else; o print("fim") está fora e sempre roda.' },
    { code: R`valor = int(input())
if valor >= 100:
    frete = 0
else:
    frete = 15
print(frete)`, stdin: '80', out: '15', expl: '80 < 100: o else guarda 15.' },
    { code: R`a = 4
b = 4
if a > b:
    print("a")
else:
    print("b")`, out: 'b', expl: '4 > 4 é falso, então vale o else.' },
    { code: R`t = int(input())
if t < 37:
    print("normal")
else:
    print("febre")`, stdin: '37', out: 'febre', expl: '37 < 37 é falso: else.' }
  ],
  caderno: [
    { q: 'Escreva um programa que lê a idade e imprime <code>maior</code> se for 18 ou mais; senão, <code>menor</code>.', a: '<code>idade = int(input())</code> / <code>if idade &gt;= 18:</code> / <code>    print("maior")</code> / <code>else:</code> / <code>    print("menor")</code>.' },
    { q: 'Dê o <b>oposto</b> de cada condição: (a) <code>x &gt; 10</code> (b) <code>x &lt;= 3</code> (c) <code>x == 7</code> (d) <code>x &gt;= 0</code>.', a: '(a) <code>x &lt;= 10</code> · (b) <code>x &gt; 3</code> · (c) <code>x != 7</code> · (d) <code>x &lt; 0</code>.' },
    { q: 'Para o termômetro (<code>T &gt;= 37</code> = febre), quais três valores você testaria e qual saída esperaria?', a: 'Um abaixo (36 → normal), o limite (37 → febre) e um acima (40 → febre). O limite é o que revela se o sinal está certo.' },
    { q: 'Explique por que <code>else x &lt; 3:</code> está errado e como consertar.', a: 'O else não tem condição: ele vale para tudo que o if não cobriu. Se for preciso testar outra condição, use <code>elif x &lt; 3:</code> (próxima aula) ou apenas <code>else:</code>.' }
  ],
  pbl: {
    titulo: 'Ingresso do cinema',
    cenario: '<p>O cinema do bairro cobra <b>meia-entrada</b> de quem tem <b>menos de 12 anos</b> e <b>entrada inteira</b> das demais pessoas. Escreva um programa que lê a idade e imprime <code>meia</code> ou <code>inteira</code>.</p>',
    etapas: ['Leia a idade.', 'Decida o que é "menos de 12" (cuidado com o 12!).', 'Escreva o if para o caso da meia e o else para o resto.', 'Teste 11, 12 e um valor bem alto.'],
    dicas: ['A condição da meia é `idade < 12`.', 'Quem tem exatamente 12 anos paga inteira.'],
    starter: '# Ingresso do cinema\n',
    solucao: R`idade = int(input())
if idade < 12:
    print("meia")
else:
    print("inteira")`,
    tests: [['11', 'meia'], ['12', 'inteira'], ['60', 'inteira'], ['0', 'meia']]
  },
  desafios: [
    {
      titulo: 'Termômetro Digital',
      enun: '<p>Escreva um programa que simula um termômetro digital: ele lê a temperatura e diz se a pessoa está com febre. Imprima <code>normal</code> se a temperatura for <b>menor que 37</b> e <code>febre</code> se for <b>37 ou mais</b>.</p>',
      entrada: 'Uma linha com um inteiro `T` (32 ≤ T ≤ 45).', saida: 'Uma linha: `normal` ou `febre`.',
      exemplos: [['36', 'normal'], ['37', 'febre'], ['40', 'febre']],
      starter: '# Aula 7 - Termômetro Digital\n',
      solucao: R`temperatura = int(input())
if temperatura >= 37:
    print("febre")
else:
    print("normal")`,
      tests: [['36', 'normal'], ['37', 'febre'], ['40', 'febre'], ['32', 'normal'], ['45', 'febre']],
      dicas: ['Leia T com int(input()).', 'Use if/else: um caminho para febre, outro para normal.', 'Atenção ao 37: ele conta como febre.']
    }
  ]
});
