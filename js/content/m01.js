(window.MODULES = window.MODULES || []).push({
  id: 1, titulo: 'Introdução', icone: '🚀', tempo: '45 min',
  saci: 'https://olimpiada.ic.unicamp.br/saci/cursos/python/1/', visual: 'io',
  objetivos: [
    'Explicar com suas palavras o que é um algoritmo e o que é um programa',
    'Identificar entrada, programa e saída em situações do dia a dia',
    'Conhecer o ambiente do curso (Aula, Revisão, Desafio, Editor) e a troca entre Blockly e Python',
    'Escrever e executar seu primeiro programa usando print'
  ],
  resumo: `<h3>Antes de digitar qualquer coisa</h3>
<p>Programar é <b>resolver problemas</b> com a ajuda do computador. O computador é rápido e preciso, mas só faz o que mandamos, <i>exatamente</i> como mandamos. Por isso, o primeiro passo não é a linguagem: é pensar numa sequência de passos clara. Essa sequência é o <b>algoritmo</b>.</p>
<p>Quando escrevemos o algoritmo numa linguagem que o computador entende (aqui, o <b>Python</b>), temos um <b>programa</b>. No começo você vai montar programas com <b>blocos</b> (Blockly), que se encaixam como peças de quebra-cabeça e evitam erros de escrita. Aos poucos vamos passar para o texto em Python — as duas formas são o mesmo programa visto de jeitos diferentes.</p>`,
  passos: [
    { t: 'O que é um algoritmo?', h: `<p>Pense numa receita de bolo: ingredientes (<b>entrada</b>), passos na ordem certa (<b>algoritmo</b>) e o bolo pronto (<b>saída</b>). Um algoritmo precisa ser <b>preciso</b>: "misture um pouco" não serve; "misture por 2 minutos" serve.</p><p>Exemplo de algoritmo para trocar uma lâmpada: 1) desligue o interruptor; 2) tire a lâmpada queimada; 3) rosqueie a nova; 4) ligue o interruptor.</p>`, nota: 'Um bom algoritmo é <b>correto</b> (resolve o problema) e <b>eficiente</b> (sem passos desnecessários). A linguagem é só a ferramenta para escrevê-lo.' },
    { t: 'Entrada, programa e saída', h: `<p>Todo programa recebe algo, processa e devolve algo. Veja um programa real. Ele lê um <b>nome</b> e uma <b>pontuação</b>, dá um bônus de 150 pontos a quem fez 1500 ou mais, e mostra o resultado. Ainda não precisa entender cada linha — repare só no caminho: entrada → decisão → saída.</p>`, code: R`nome = input()
pontos = int(input())
if pontos >= 1500:
    pontos = pontos + 150
print(nome)
print(pontos)`, stdin: 'Ana\n1600', nota: 'Troque a entrada no laboratório por <code>Ana</code> e <code>1000</code> e veja a saída mudar: mesmo programa, entrada diferente, saída diferente.' },
    { t: 'Blockly e Python: duas faces do mesmo programa', h: `<p>No Blockly você encaixa blocos coloridos; no Python você escreve o texto. No laboratório deste curso (e no editor do Saci) um botão alterna entre as duas visões. Programar com blocos ajuda a pensar na <b>lógica</b> sem se preocupar com vírgulas e parênteses — mas o Python é a linguagem que você levará para a vida.</p><p>👉 Visite o <a href="#/lab">Laboratório</a> agora: clique em <b>🧱 Blocos</b>, abra a categoria <i>Entrada/Saída</i> e arraste o bloco <b>imprima</b> para a área de trabalho. Olhe o Python que aparece embaixo!</p>` },
    { t: 'Seu primeiro comando: print', h: `<p>O comando <code>print</code> escreve algo no <b>Painel de Saída</b>. O que você quer escrever vai entre parênteses. Se for um texto, ele vai <b>entre aspas</b>.</p>`, code: R`print("Dez gatos e um cachorro")`, nota: 'As aspas não aparecem na saída: elas só avisam ao Python "isto é um texto".' },
    { t: 'Linhas em branco e vários print', h: `<p>Cada <code>print</code> termina mudando de linha. Um <code>print()</code> vazio escreve só a mudança de linha — ou seja, uma <b>linha em branco</b>.</p>`, code: R`print("Olá!")
print()
print("Tchau!")` },
    { t: 'Executar × Submeter (e como usaremos aqui)', h: `<p>No Saci existem dois botões: <b>Executa</b> roda o programa e mostra o resultado; <b>Submete</b> testa sua solução com vários casos escondidos. Neste ambiente, <b>▶ Executar</b> faz o primeiro papel e <b>🧪 Rodar testes</b> imita o segundo. Quando passar nos testes aqui, vá ao Saci e submeta a solução oficial.</p>` }
  ],
  erros: [
    ['Escrever <code>print(Olá)</code> sem aspas', 'O Python acha que <code>Olá</code> é uma variável e dá <code>NameError</code>. Texto sempre entre aspas: <code>print("Olá")</code>.'],
    ['Escrever <code>Print("oi")</code> com P maiúsculo', 'O Python diferencia maiúsculas de minúsculas. O comando é <code>print</code>, tudo minúsculo.'],
    ['Esquecer de fechar as aspas: <code>print("oi)</code>', 'Dá <code>SyntaxError</code>. Toda aspa que abre precisa fechar.'],
    ['Copiar aspas “curvas” de um editor de texto', 'O Python só entende aspas retas <code>" "</code> ou <code>\' \'</code>. Digite as aspas direto no editor.'],
    ['Escrever <code>print "oi"</code> sem parênteses', 'Em Python 3 o print é uma função: <code>print("oi")</code>.']
  ],
  flash: [
    ['O que é um **algoritmo**?', 'Uma sequência precisa de instruções que transforma uma entrada em uma saída.'],
    ['O que é um **programa**?', 'Um algoritmo escrito em uma linguagem de programação.'],
    ['O que é **entrada** de dados?', 'Toda informação que o programa recebe do mundo exterior: teclado, mouse, arquivos, voz…'],
    ['O que é **saída**?', 'O resultado que o programa mostra, no curso, no Painel de Saída.'],
    ['O que é o **Blockly**?', 'Biblioteca do Google de programação por blocos; evita erros de sintaxe.'],
    ['Qual comando escreve algo na saída em Python?', '`print(...)`'],
    ['Por que textos vão entre **aspas**?', 'Para o Python saber que é texto, e não um comando ou o nome de uma variável.'],
    ['O que faz `print()` vazio?', 'Escreve uma linha em branco.'],
    ['Diferença entre **Executar** e **Submeter**?', 'Executar roda e mostra a saída; Submeter corrige com vários casos de teste.'],
    ['A linguagem é o mais importante?', 'Não. O essencial é um algoritmo correto e eficiente; a linguagem é a ferramenta.']
  ],
  mc: [
    ['O que é um algoritmo?', ['Um tipo de computador', 'Uma sequência precisa de instruções que transforma entrada em saída', 'Uma linguagem de programação', 'Um erro no programa'], 1, 'Algoritmo é o "passo a passo" correto. A linguagem só serve para escrevê-lo.'],
    ['Um programa é…', ['um algoritmo escrito em uma linguagem de programação', 'o mesmo que o computador', 'um vídeo da aula', 'somente blocos coloridos'], 0, 'Programa = algoritmo + linguagem (Blockly ou Python, por exemplo).'],
    ['Qual comando escreve na saída em Python?', ['write("oi")', 'echo("oi")', 'print("oi")', 'say("oi")'], 2, 'Em Python o comando é `print`.'],
    ['O que `print("Meu primeiro programa")` mostra?', ['"Meu primeiro programa" com aspas', 'Meu primeiro programa', 'print', 'Nada'], 1, 'As aspas só indicam que é texto; não aparecem na saída.'],
    ['Para que servem as aspas em `print("oi")`?', ['Enfeitar', 'Indicar que oi é um texto', 'Fechar o programa', 'Chamar uma variável'], 1, 'Sem aspas, o Python procuraria uma variável chamada oi.'],
    ['O que faz `print()` sem nada dentro?', ['Dá erro', 'Escreve uma linha em branco', 'Apaga a tela', 'Escreve a palavra None'], 1, 'Só muda de linha, produzindo uma linha em branco.'],
    ['Quantas linhas de saída produz um programa com três comandos `print` seguidos?', ['1', '2', '3', 'Depende do texto'], 2, 'Cada print escreve uma linha.'],
    ['Qual destes NÃO é uma forma de entrada de dados?', ['Digitar no teclado', 'Ler um arquivo', 'Clicar com o mouse', 'Mostrar o resultado na tela'], 3, 'Mostrar resultado é saída.'],
    ['No Saci, o que o botão Submete faz?', ['Só executa o programa', 'Verifica a solução com vários casos de teste', 'Apaga o código', 'Muda para Python'], 1, 'Executa só mostra a saída; Submete corrige.'],
    ['Qual a vantagem do Blockly para iniciantes?', ['Roda mais rápido', 'Evita erros de sintaxe ao encaixar blocos', 'Dispensa pensar na lógica', 'É a única linguagem'], 1, 'Os blocos só encaixam onde faz sentido.'],
    ['O botão Blockly/Python serve para…', ['mudar o tema', 'alternar entre ver o programa em blocos e em Python', 'acelerar o programa', 'trocar o idioma'], 1, 'São duas visões do mesmo programa.'],
    ['Qual escrita está correta em Python?', ['Print("oi")', 'print("oi")', 'print(oi)', 'print "oi"'], 1, 'Minúsculo, parênteses e aspas no texto.'],
    ['O que acontece com `print(Olá)` (sem aspas)?', ['Escreve Olá', 'Erro: o Python procura uma variável chamada Olá', 'Escreve "Olá"', 'Escreve uma linha em branco'], 1, 'NameError: o nome Olá não foi definido.'],
    ['Sobre a linguagem de programação, o curso diz que ela é…', ['a parte mais importante', 'só uma ferramenta para escrever o algoritmo', 'impossível de trocar', 'desnecessária'], 1, 'O essencial é o algoritmo correto e eficiente.'],
    ['Qual é a saída de `print("Dez gatos e um cachorro")`?', ['Dez gatos e um cachorro', '"Dez gatos e um cachorro"', 'print', 'Erro'], 0, 'Texto sem aspas, em uma linha.'],
    ['Qual é um exemplo de saída?', ['Texto digitado no teclado', 'Um arquivo lido', 'Palavras escritas no Painel de Saída', 'Um clique do mouse'], 2, 'Saída é o que o programa mostra.'],
    ['Qual é a ordem das etapas de um programa simples?', ['Saída → Programa → Entrada', 'Entrada → Programa → Saída', 'Programa → Saída → Entrada', 'Entrada → Saída → Programa'], 1, 'Recebe, processa, devolve.'],
    ['Dois comandos `print` em sequência escrevem…', ['na mesma linha', 'em linhas separadas', 'nada', 'só o último'], 1, 'Cada print termina com mudança de linha.']
  ],
  vf: [
    ['Um algoritmo só pode ser escrito em Python.', false, 'Algoritmo é a ideia; pode ser descrito em português, em fluxograma ou em qualquer linguagem.'],
    ['Um programa é um algoritmo escrito em uma linguagem de programação.', true, 'Essa é exatamente a definição.'],
    ['No Blockly é fácil esquecer um parêntese e causar erro de sintaxe.', false, 'Os blocos só encaixam onde faz sentido, o que evita erros de escrita.'],
    ['`print("oi")` mostra as aspas na saída.', false, 'As aspas delimitam o texto e não são impressas.'],
    ['`print()` sem nada dentro escreve uma linha em branco.', true, 'Só faz a mudança de linha.'],
    ['Em Python, `print` e `Print` são a mesma coisa.', false, 'Python diferencia maiúsculas e minúsculas; `Print` não existe.'],
    ['Textos em Python precisam estar entre aspas.', true, 'Sem aspas o Python pensa que é um nome (variável ou comando).'],
    ['Executar e Submeter fazem a mesma coisa.', false, 'Executar só roda; Submeter testa com vários casos.'],
    ['Saída é tudo o que o programa recebe do mundo exterior.', false, 'Isso é a entrada. Saída é o que o programa mostra.'],
    ['Dois `print` seguidos escrevem em duas linhas diferentes.', true, 'Cada print termina com mudança de linha.'],
    ['Para programar é preciso decorar todos os comandos antes de começar.', false, 'Não é preciso conhecer todos. Comece com poucos e vá resolvendo problemas.'],
    ['No ambiente do curso é possível alternar entre blocos e Python a qualquer momento.', true, 'O botão Blockly/Python mostra o mesmo programa nas duas formas.']
  ],
  pred: [
    { code: R`print("Olá")
print("mundo")`, out: 'Olá\nmundo', expl: 'Dois print, duas linhas.' },
    { code: R`print("1 + 1")`, out: '1 + 1', expl: 'Está entre aspas, então é só texto: o Python não calcula.' },
    { code: R`print("A")
print()
print("B")`, out: 'A\n\nB', expl: 'O print() vazio gera uma linha em branco no meio.' },
    { code: R`print("print")`, out: 'print', expl: 'Dentro das aspas, `print` é só uma palavra comum.' },
    { code: R`print("Linha 1")
print("Linha 2")
print()
print("Linha 4")`, out: 'Linha 1\nLinha 2\n\nLinha 4', expl: 'A terceira linha de saída ficou em branco por causa do print() vazio.' },
    { code: R`nome = input()
pontos = int(input())
if pontos >= 1500:
    pontos = pontos + 150
print(nome)
print(pontos)`, stdin: 'Bia\n1000', out: 'Bia\n1000', expl: '1000 não é maior ou igual a 1500, então o bônus não é somado.' }
  ],
  caderno: [
    { q: 'Escreva, com suas palavras, um algoritmo (passos numerados) para fazer um copo de suco de laranja. Depois diga qual é a <b>entrada</b> e qual é a <b>saída</b>.', a: 'Exemplo: 1) lave as laranjas; 2) corte ao meio; 3) esprema; 4) coe; 5) coloque no copo. <b>Entrada:</b> laranjas (e o copo). <b>Saída:</b> o suco pronto. O importante é que cada passo seja claro e esteja na ordem certa.' },
    { q: 'Diga se é <b>entrada</b> ou <b>saída</b>: (a) o jogador digita seu nome; (b) o programa mostra "Fim de jogo"; (c) o programa lê o arquivo de recordes; (d) o placar aparece na tela.', a: '(a) entrada · (b) saída · (c) entrada · (d) saída.' },
    { q: 'Escreva no papel os comandos <code>print</code> que produzem exatamente duas linhas: <code>Eu estou aprendendo</code> e <code>a programar</code>.', a: '<code>print("Eu estou aprendendo")</code> e, em seguida, <code>print("a programar")</code>.' },
    { q: 'Encontre o erro em cada linha: (1) <code>print("Olá)</code> (2) <code>Print("Olá")</code> (3) <code>print(Olá)</code>', a: '(1) falta fechar as aspas; (2) <code>Print</code> com P maiúsculo não existe, é <code>print</code>; (3) faltam aspas — sem elas o Python procura uma variável chamada Olá.' }
  ],
  pbl: {
    titulo: 'Cartão de apresentação do robô',
    cenario: '<p>A escola vai exibir um robô-mascote na feira de tecnologia. Ele precisa se apresentar em <b>três linhas</b>, exatamente assim:</p><pre class="code">Olá! Eu sou o Robô Tobias.\nEstudo Informática no IFS.\nVamos programar juntos!</pre><p>Escreva o programa que faz o robô falar.</p>',
    etapas: ['Releia as três linhas e conte quantos `print` serão necessários.', 'Escreva o primeiro `print` com o texto entre aspas.', 'Repita para as outras linhas, copiando o texto exatamente (letras, acentos e pontuação).', 'Execute e compare a saída com o modelo.'],
    dicas: ['Cada linha de saída exige um comando `print`.', 'Cuidado com o ponto de exclamação e os acentos: o teste compara caractere por caractere.', 'Tudo que é texto vai entre aspas retas.'],
    starter: '# Faça o robô se apresentar\n',
    solucao: R`print("Olá! Eu sou o Robô Tobias.")
print("Estudo Informática no IFS.")
print("Vamos programar juntos!")`,
    tests: [['', 'Olá! Eu sou o Robô Tobias.\nEstudo Informática no IFS.\nVamos programar juntos!']]
  },
  desafios: [
    {
      titulo: 'Primeiro programa',
      enun: '<p>Escreva um programa que produza <b>uma única linha</b> com as palavras <code>Meu primeiro programa</code>.</p>',
      entrada: 'Não há entrada.', saida: 'Uma linha: `Meu primeiro programa`',
      exemplos: [['', 'Meu primeiro programa']],
      starter: '# Aula 1 - Primeiro programa\n',
      solucao: R`print("Meu primeiro programa")`,
      tests: [['', 'Meu primeiro programa']],
      dicas: ['Use o comando `print`.', 'O texto vai entre aspas dentro dos parênteses.']
    }
  ]
});
