# Programação para Iniciantes (Blockly + Python)

Ambiente interativo e guiado, em português, para quem nunca programou. Cobre as 14 aulas do curso
**Programação para Iniciantes (Blockly+Python)** do SACI/Unicamp (OBI) e inclui um laboratório
prático (item 15 do curso) rodando direto no navegador.

Autoria do ambiente: Prof. Eber Santana (@prof.ebersantana).
Conteúdo-base: curso SACI/Unicamp — https://olimpiada.ic.unicamp.br/saci/cursos/python/ (textos reescritos; exercícios e soluções próprios).

## O que tem em cada aula
Guia passo a passo com código executável · erros comuns · flashcards · quiz (18 questões, respostas só depois de tentar) ·
Verdadeiro/Falso com justificativa · "o que este código imprime?" · atividades de caderno · PBL · desafios com testes automáticos e dicas progressivas.
Também: trilha em linha do tempo, mapa de conceitos interativo, laboratório (Blocos ⇄ Python), progresso e relatório .txt.

## Como publicar (GitHub Pages)
1. Crie um repositório (ex.: `programacao-iniciantes`) e envie **todo o conteúdo desta pasta** para a raiz.
2. Em *Settings → Pages*, escolha a branch `main` e a pasta `/ (root)`.
3. O site abre em `https://SEU-USUARIO.github.io/programacao-iniciantes/`.
4. No hub "Disciplinas do Prof. Eber", adicione um cartão apontando para essa URL.

## Requisitos e observações
- O Python no navegador usa **Pyodide 0.26.4 via CDN**: é preciso internet na primeira carga (depois fica em cache). Para uso offline, baixe o Pyodide e ajuste a URL em `js/lab.js`.
- O Blockly está incluído em `js/vendor/` (sem dependência externa).
- O progresso fica no `localStorage` do navegador do aluno (não é enviado a servidor). Em *Progresso* há um relatório .txt para entregar ao professor.
- O editor oficial do Saci (https://olimpiada.ic.unicamp.br/saci/cursos/python/15/) é aberto em nova aba; a incorporação em iframe depende de o site permitir.

## Como adicionar ou editar uma aula
Cada aula é um arquivo `js/content/mNN.js` que faz `MODULES.push({...})`. Copie `m06.js` como modelo e inclua o novo arquivo em `index.html`.

## Verificação
```
node tools/verify.js   # roda todos os códigos, saídas previstas, soluções e testes com python3
node tools/smoke.js    # carrega o site em jsdom e visita todas as rotas (precisa do pacote jsdom)
```
