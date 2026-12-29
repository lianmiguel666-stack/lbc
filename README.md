# LBC, Liga de Beyblade Curitibana

## [Acessar o site](https://lianmiguel666-stack.github.io/lbc/)

https://lianmiguel666-stack.github.io/lbc/

![Banner da LBC na Color Geek 9](banner/banner-lbc-color-geek-9.png)

Site da LBC: grupo do WhatsApp, Instagram [@lbcofc](https://www.instagram.com/lbcofc/), aviso do torneio na Color Geek 9 (17 e 18 de abril de 2027), vídeos e os melhores decks de outubro.

**Site programado apenas com HTML, CSS e JavaScript.** Não precisa de instalação nem build. Para ver, abra `index.html` no navegador.

## Arquivos

- `index.html`: página inicial
- `videos.html`: vídeos do Instagram
- `torneio.html`: data, local e banner da Color Geek 9
- `decks.html`: melhores decks de outubro
- `style.css`: cores, layout e animações (CSS)
- `script.js`: entrada com o logo, contagem de dias e efeitos da rolagem (JavaScript)
- `logo.webp`, `beys-hero.webp`, `card-torneio.webp`, `card-decks.webp`: imagens do site
- `metal-preto.webp`, `metal-prata.webp`: texturas de fundo
- `valkyrie`, `shark`, `wizard`, `wizard-amarelo`, `clock`, `tyranno`, `wolf` (`.webp`): beys dos decks
- `banner/banner-lbc-color-geek-9.png`: banner com QR code para o Instagram
- `banner/banner.html`: versão editável do banner (1920×1080)

## Publicar no GitHub Pages

O link acima passa a funcionar depois destes passos, feitos uma única vez:

1. Abra **Settings > Pages** no repositório.
2. Em **Source**, escolha **Deploy from a branch**.
3. Selecione a branch `main` e a pasta `/ (root)`, depois salve.

## O que trocar

- **Links:** procure por `chat.whatsapp.com` e `instagram.com` nas quatro páginas.
- **Data do torneio:** altere o texto em `torneio.html` e a data `Date.UTC(2027, 3, 17)` em `script.js`. O mês começa em 0, então 3 é abril.
- **Cores:** ficam em `:root`, no começo de `style.css`.
- **Depois de mudar `style.css` ou `script.js`:** aumente o número em `?v=4` nas quatro páginas, para o navegador não usar a versão antiga.
