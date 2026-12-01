(window.MODULES = window.MODULES || []).push({
  id: 4, titulo: 'Variáveis', icone: '📦', tempo: '50 min',
  saci: 'https://olimpiada.ic.unicamp.br/saci/cursos/python/4/', visual: 'caixas',
  objetivos: [
    'Criar variáveis e dar valores a elas com a atribuição (=)',
    'Escolher nomes válidos para variáveis',
    'Usar variáveis em expressões e no print, e atualizá-las (pontos = pontos + 10)',
    'Guardar números e textos em variáveis e trocar o valor de duas variáveis'
  ],
  resumo: `<h3>Dando nome à memória</h3>
<p>Num jogo, a quantidade de moedas muda o tempo todo: a cada moeda coletada, soma-se um. O programa precisa <b>guardar</b> esse número e <b>atualizá-lo</b>. Fazemos isso com uma <b>variável</b>: um espaço na memória com um nome, que guarda um valor durante a execução do programa.</p>
<p>Pense numa <b>caixa etiquetada</b>: a etiqueta é o nome (<code>pontos</code>), o conteúdo é o valor (<code>1000</code>). Quando guardamos um valor novo, o antigo é descartado.</p>`,
  passos: [
    { t: 'Criando uma variável e usando seu valor', h: '<p>Escrevemos o nome, o sinal <code>=</code> e o valor. Depois, usamos o nome sempre que precisarmos do valor — inclusive dentro de contas.</p>', code: R`pontos = 1000
print(pontos)
print(pontos + 275)
print(pontos)`, nota: 'Repare: <code>pontos + 275</code> só <b>mostra</b> 1275; a variável continua valendo 1000. Para guardar o novo valor, é preciso atribuir.' },
    { t: 'A atribuição não é a igualdade da matemática', h: '<p>O sinal <code>=</code> em programação significa: <b>calcule o lado direito e guarde na variável do lado esquerdo</b>. Por isso <code>moedas = moedas + 3</code> faz sentido: lê o valor atual, soma 3 e guarda de novo.</p>', code: R`moedas = 5
moedas = moedas + 3
print(moedas)` },
    { t: 'Regras para nomes de variáveis', h: '<table class="t"><thead><tr><th>Regra</th><th>Válidos</th><th>Inválidos</th></tr></thead><tbody><tr><td>Só letras, dígitos e sublinhado <code>_</code></td><td><code>var1</code>, <code>ValorMaximo</code>, <code>valor_max</code></td><td><code>media final</code> (espaço), <code>a-b</code></td></tr><tr><td>Não começa com dígito</td><td><code>x</code>, <code>var2</code></td><td><code>2var</code></td></tr><tr><td>Sem acentos (regra do curso)</td><td><code>media</code></td><td><code>Média</code></td></tr><tr><td>Não pode ser palavra reservada</td><td><code>total</code></td><td><code>if</code>, <code>for</code></td></tr></tbody></table><p>Maiúsculas importam: <code>Pontos</code> e <code>pontos</code> são variáveis diferentes.</p>', code: R`var1 = 10
media = 7
ValorMaximo = 99
print(var1 + media + ValorMaximo)`, nota: 'O Python 3 até aceita acentos em nomes, mas o curso (e muitas linguagens) pedem sem acento. Siga a regra para evitar surpresas — o Blockly, por exemplo, troca letras acentuadas por sublinhados.' },
    { t: 'Variáveis guardam números e textos', h: '<p>A mesma forma de criar serve para texto (entre aspas) e para número (sem aspas).</p>', code: R`nome = "Luna"
idade = 12
print(nome)
print(idade * 2)` },
    { t: 'Trocando o valor de duas variáveis', h: '<p>Se você fizer <code>a = b</code> e depois <code>b = a</code>, os dois ficam com o mesmo valor — o valor original de <code>a</code> foi perdido! A saída é guardar um dos valores numa <b>variável auxiliar</b>.</p>', code: R`a = 3
b = 8
aux = a
a = b
b = aux
print(a)
print(b)`, nota: 'Imagine trocar o conteúdo de dois copos: você precisa de um terceiro copo para despejar um deles temporariamente.' },
    { t: 'Variáveis no Blockly', h: '<p>No menu <b>Variáveis</b>, clique em <b>Criar variável…</b> e escolha o nome (sem acentos!). Surgem dois blocos: o <b>bloco da variável</b> (representa o valor guardado; encaixa em contas e no imprima) e o <b>bloco de atribuição</b> (define um novo valor, descartando o anterior). Experimente no <a href="#/lab">Laboratório</a>.</p>' }
  ],
  erros: [
    ['Usar uma variável antes de dar valor a ela', '<code>NameError</code>: o nome ainda não existe. Atribua (<code>total = 0</code>) antes de usar.'],
    ['Nome começando com dígito: <code>2var = 5</code>', '<code>SyntaxError</code>. Comece com letra ou sublinhado.'],
    ['Nome com espaço: <code>media final = 7</code>', 'Use sublinhado: <code>media_final</code>.'],
    ['Digitar <code>pontos</code> e depois <code>Pontos</code>', 'São nomes diferentes. Capriche na consistência (e use sempre o mesmo padrão).'],
    ['Achar que <code>print(pontos + 275)</code> mudou <code>pontos</code>', 'Só mostrou o resultado. Para guardar: <code>pontos = pontos + 275</code>.'],
    ['Usar uma palavra reservada como nome: <code>for = 3</code>', '<code>SyntaxError</code>. Troque o nome.']
  ],
  flash: [
    ['O que é uma **variável**?', 'Um espaço na memória com nome que guarda um valor e pode ser atualizado.'],
    ['O que faz o sinal `=` em Python?', 'Atribuição: calcula o lado direito e guarda na variável da esquerda.'],
    ['O que faz `x = x + 1`?', 'Lê o valor de x, soma 1 e guarda o resultado de novo em x.'],
    ['Um nome de variável pode começar com dígito?', 'Não. `2var` é inválido.'],
    ['Pode usar espaço no nome de uma variável?', 'Não. Use sublinhado: `media_final`.'],
    ['`Pontos` e `pontos` são a mesma variável?', 'Não: maiúsculas e minúsculas diferenciam.'],
    ['O que acontece com o valor antigo ao atribuir um novo?', 'É descartado.'],
    ['Uma variável guarda só números?', 'Não: também guarda textos (entre aspas) e, adiante, listas.'],
    ['Como trocar o valor de duas variáveis?', 'Com uma variável auxiliar: `aux = a`, `a = b`, `b = aux`.'],
    ['Como criar variável no **Blockly**?', 'Menu Variáveis → Criar variável…; surgem o bloco da variável e o de atribuição.']
  ],
  mc: [
    ['O que é uma variável?', ['Um valor que nunca muda', 'Um espaço de memória com nome que guarda um valor e pode ser atualizado', 'Um comando de repetição', 'Uma linha em branco'], 1, 'É a "caixa etiquetada" do programa.'],
    ['Qual nome de variável é válido?', ['2var', 'media final', 'Media_final', 'for'], 2, 'Letras, dígitos e sublinhado; não começa com dígito; sem espaço; não reservada.'],
    ['Qual nome de variável é inválido?', ['var1', 'x', 'ValorMaximo', '2var'], 3, 'Nomes não podem começar com dígito.'],
    ['Após `pontos = 1000`, `pontos = pontos + 275`, `print(pontos)`, a saída é…', ['1000', '275', '1275', '1000275'], 2, 'O valor atual (1000) é somado a 275 e guardado de novo.'],
    ['Após `x = 4`, `y = x + 1`, `x = 10`, o que `print(y)` mostra?', ['5', '11', '10', '4'], 0, 'y guardou o resultado (5) na hora da atribuição; mudar x depois não altera y.'],
    ['O sinal `=` em Python significa…', ['igualdade matemática', 'guardar o valor da direita na variável da esquerda', 'comparar dois valores', 'somar'], 1, 'É atribuição, não comparação.'],
    ['Qual comando guarda o texto Beta na variável gama?', ['gama == Beta', 'gama = "Beta"', '"Beta" = gama', 'gama = Beta'], 1, 'Texto entre aspas; variável à esquerda.'],
    ['O que acontece com o valor antigo quando atribuímos um novo?', ['É somado ao novo', 'É descartado', 'Fica guardado ao lado', 'Vira texto'], 1, 'A caixa guarda um valor por vez.'],
    ['Para trocar os valores de `a` e `b` sem perder nenhum, usamos…', ['nada: basta a = b e b = a', 'uma variável auxiliar', 'dois print', 'um laço'], 1, 'aux guarda um dos valores temporariamente.'],
    ['`print(pontos + 275)` altera o valor de `pontos`?', ['Sim', 'Não: só mostra o resultado', 'Só se for texto', 'Depende do computador'], 1, 'Para alterar é preciso atribuir.'],
    ['O que acontece com `print(total)` se `total` nunca foi criada?', ['Imprime 0', 'Dá NameError', 'Imprime vazio', 'Imprime None'], 1, 'O nome não existe ainda.'],
    ['Uma variável pode guardar um texto?', ['Não, só números', 'Sim', 'Só no Blockly', 'Só com aspas simples'], 1, 'Texto (str) e número (int) são ambos possíveis.'],
    ['No Blockly, onde se cria uma variável?', ['Menu Texto', 'Menu Variáveis → Criar variável…', 'Menu Lógica', 'Menu Laços'], 1, 'É o menu Variáveis.'],
    ['Quais dois blocos aparecem ao criar uma variável no Blockly?', ['imprima e leia', 'bloco da variável e bloco de atribuição', 'se e senão', 'número e texto'], 1, 'Um representa o valor; o outro define um novo valor.'],
    ['`x = 5`, `x = x * 2`, `print(x)` imprime…', ['5', '10', '25', '52'], 1, '5 × 2 = 10 e guarda de novo em x.'],
    ['Com `media = 7` e `Media = 9`, o que `print(media)` imprime?', ['7', '9', '16', 'Erro'], 0, '`media` e `Media` são variáveis diferentes.'],
    ['Com `nome = "Luna"` e `idade = 12`, o que `print(idade * 2)` imprime?', ['24', '1212', 'Luna', 'Erro'], 0, 'idade é número: 12 × 2 = 24.'],
    ['Por que usamos variáveis?', ['Para o programa ficar mais lento', 'Para guardar valores que mudam ou serão reutilizados', 'Para evitar o print', 'Porque o Python obriga a usar'], 1, 'Elas dão memória ao programa.']
  ],
  vf: [
    ['Variáveis guardam informações na memória enquanto o programa executa.', true, 'Esse é o papel delas.'],
    ['O nome de uma variável pode começar com dígito.', false, 'Isso gera SyntaxError (ex.: `2var`).'],
    ['`Pontos` e `pontos` são variáveis diferentes.', true, 'Python diferencia maiúsculas de minúsculas.'],
    ['Em `x = x + 1`, a variável x aumenta uma unidade.', true, 'Lê x, soma 1 e guarda de novo.'],
    ['O sinal `=` em Python afirma que os dois lados são iguais, como na matemática.', false, 'É atribuição: guarda o valor do lado direito na variável da esquerda.'],
    ['Palavras reservadas, como `for`, podem ser nomes de variáveis.', false, 'São reservadas pela linguagem e causam SyntaxError.'],
    ['Uma variável pode guardar um texto.', true, 'Basta usar aspas: `nome = "Luna"`.'],
    ['Depois de `a = 3` e `b = a`, se fizermos `a = 10`, o valor de `b` também vira 10.', false, 'b recebeu uma cópia do valor 3 e continua 3.'],
    ['Para trocar o valor de duas variáveis é útil uma terceira variável.', true, 'A auxiliar evita perder um dos valores.'],
    ['`print(pontos + 1)` altera a variável `pontos`.', false, 'Só mostra o resultado; não guarda.'],
    ['Nomes de variáveis podem conter sublinhado (_).', true, 'Ex.: `valor_max`.'],
    ['Ao atribuir um novo valor a uma variável, o antigo é descartado.', true, 'A variável guarda um valor por vez.']
  ],
  pred: [
    { code: R`x = 5
y = x + 2
x = 1
print(x)
print(y)`, out: '1\n7', expl: 'y foi calculado quando x valia 5 (5 + 2 = 7). Depois x virou 1, mas y continuou 7.' },
    { code: R`a = 3
b = 8
aux = a
a = b
b = aux
print(a)
print(b)`, out: '8\n3', expl: 'Os valores foram trocados com a ajuda de aux.' },
    { code: R`pontos = 10
pontos = pontos * 3
pontos = pontos - 4
print(pontos)`, out: '26', expl: '10 → 30 → 26.' },
    { code: R`nome = "Ana"
print(nome)
print("nome")`, out: 'Ana\nnome', expl: 'Sem aspas é a variável (Ana); com aspas é só o texto "nome".' },
    { code: R`a = 2
b = a
a = a + 5
print(a)
print(b)`, out: '7\n2', expl: 'b ficou com a cópia do valor 2.' },
    { code: R`total = 0
total = total + 5
total = total + 5
total = total * 2
print(total)`, out: '20', expl: '0 → 5 → 10 → 20.' }
  ],
  caderno: [
    { q: 'Quais destes nomes são válidos? <code>nota1</code>, <code>2nota</code>, <code>valor_max</code>, <code>media final</code>, <code>if</code>, <code>Total</code>. Explique os inválidos.', a: '<b>Válidos:</b> nota1, valor_max, Total. <b>Inválidos:</b> 2nota (começa com dígito), media final (tem espaço), if (palavra reservada).' },
    { q: 'Acompanhe no papel, fazendo uma tabela: <code>a = 4</code>; <code>b = a + 1</code>; <code>a = b * 2</code>; <code>b = a - 3</code>. Quais os valores finais de a e b?', a: 'a=4 → b=5 → a=10 → b=7. Valores finais: <b>a = 10</b> e <b>b = 7</b>.' },
    { q: 'Escreva o programa que guarda 15 em <code>pontos</code>, soma 40 e imprime o resultado.', a: '<code>pontos = 15</code> / <code>pontos = pontos + 40</code> / <code>print(pontos)</code> → imprime 55.' },
    { q: 'Descreva como trocar os valores de <code>x</code> e <code>y</code>. Por que sem uma variável auxiliar perderíamos um valor?', a: '<code>aux = x</code>, <code>x = y</code>, <code>y = aux</code>. Sem a auxiliar, <code>x = y</code> apagaria o valor original de x antes de guardá-lo em outro lugar.' }
  ],
  pbl: {
    titulo: 'Placar do jogo de arcade',
    cenario: '<p>Num jogo de arcade, você começa com <b>0 pontos</b>. Primeiro coleta uma moeda dourada (<b>+150</b>), depois abre um baú (<b>+350</b>) e, por fim, ativa o poder "pontuação em dobro" (<b>×2</b>). Escreva o programa usando <b>uma variável <code>pontos</code></b> e imprima o placar depois de cada evento (três linhas).</p>',
    etapas: ['Crie a variável `pontos` com o valor inicial.', 'Some 150, atribuindo de volta à variável, e imprima.', 'Some 350 e imprima.', 'Multiplique por 2 e imprima.'],
    dicas: ['O padrão é `pontos = pontos + 150`.', 'Para dobrar: `pontos = pontos * 2`.', 'Três eventos = três print (um depois de cada atualização).'],
    starter: '# Placar do arcade\npontos = 0\n',
    solucao: R`pontos = 0
pontos = pontos + 150
print(pontos)
pontos = pontos + 350
print(pontos)
pontos = pontos * 2
print(pontos)`,
    tests: [['', '150\n500\n1000']]
  },
  desafios: [
    {
      titulo: 'Alfa, Delta e Gama',
      enun: '<p>Crie <b>três variáveis</b>: <code>alfa</code> com o valor <code>1234</code>, <code>delta</code> com o valor <code>5678</code> e <code>gama</code> com o texto <code>Beta</code>. Escreva um programa que imprima <b>duas linhas</b>: o resultado de <code>alfa × delta</code> (número inteiro) e o valor de <code>gama</code>.</p>',
      entrada: 'Não há entrada.', saida: 'Duas linhas: o produto e o texto.',
      exemplos: [['', '7006652\nBeta']],
      starter: '# Aula 4 - Alfa, Delta e Gama\n',
      solucao: R`alfa = 1234
delta = 5678
gama = "Beta"
print(alfa * delta)
print(gama)`,
      tests: [['', '7006652\nBeta']],
      dicas: ['Crie as três variáveis primeiro, uma por linha.', 'O texto Beta vai entre aspas; os números, não.', 'Imprima `alfa * delta` e depois `gama`.']
    }
  ]
});
