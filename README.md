# Lara & Vlad · 12.09.2027

Website do casamento: informações do dia, viagem, perguntas frequentes e o botão para confirmar presença (formulário Tally, com as respostas a irem para o Notion).

Publicado com GitHub Pages a partir do ramo `main`.

## Segurança

- Sem scripts nem estilos dentro da página: `app.js` e `styles.css`. A política de conteúdo (CSP) está numa etiqueta `meta` no `index.html`, porque o GitHub Pages não deixa definir cabeçalhos; só deixa carregar ficheiros do próprio site.
- As letras são servidas pelo próprio site (`fonts/`): os convidados já não passam pelo Google ao abrir o convite.
- Se mudares o `app.js` ou o `styles.css`, nada mais é preciso. Se acrescentares um serviço de fora (mapa embebido, vídeo, estatísticas), tens de o juntar à CSP.
- A ação Segurança procura chaves esquecidas no histórico em cada PR.
