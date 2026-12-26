# Próxima Senha

Jogo de estudo em 3D para Escriturário (Agente Comercial), com base no edital de 2022. O edital novo ainda não saiu. Jogue em https://letslytherin.github.io/proxima-senha/ ou baixe `proxima-senha.html`, que funciona sem internet.

- Prontos: os 12 expedientes, os quatro finais, Mural de Pendências, Modo Treino, Modo Prova, redação e Painel.
- Sala de Estudos: plano do dia (15 min a 2 h), 43 aulas curtas, 352 questões e, para cada assunto que aparece na história, o expediente que ajuda a fixar. A ordem sai de `fonte/config-edital.js`. O código está em `fonte/estudo.js`.
- `fonte/aulas.js` e `fonte/questoesPal.js` vêm do jogo Palácio do Ipê. Não edite aqui: corrija lá e rode `node traz_do_palacio.js`.
- Rádio da Praça: toca um link do YouTube ou do Spotify que a pessoa colar, no quadro oficial de cada site, ou uma voz que lê a revisão do que você já respondeu.
- Pelo site, dá para instalar como aplicativo e jogar sem internet. O ícone sai de `fonte/icone/gera.py`.
- Fontes em `fonte`. Para montar: `python -X utf8 monta.py` dentro dessa pasta. Isso grava `proxima-senha.html`, `index.html` e `versao.txt`, que avisa o jogo aberto de que há versão nova.
- As questões deste repositório são criadas para treino, não são de prova real. O jogo aceita um arquivo particular de questões reais, que não fica aqui.
- O banco, a cidade e as pessoas são inventados. O jogo não tem ligação com o Banco do Brasil.
- Este repositório é público: nunca colocar aqui enunciado de prova real nem dado pessoal.
