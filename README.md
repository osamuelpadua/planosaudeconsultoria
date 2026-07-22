# Plano Saúde Consultoria — site estático

Versão estática e autocontida de <https://planosaudeconsultoria.com.br/>,
convertida a partir do WordPress + Elementor. Não depende de PHP, banco de dados,
WordPress nem de qualquer carregamento externo.

## Publicar

Basta servir esta pasta em qualquer hospedagem estática (Netlify, Vercel, GitHub
Pages, Apache, Nginx, S3). O `index.html` fica na raiz.

O servidor precisa entregar os `Content-Type` corretos para `.webp`, `.woff2` e
`.json` — a maioria já entrega por padrão.

## Estrutura

```
index.html            página única
assets/css/           31 folhas, na mesma ordem do <head> original
assets/fonts/         fontes Google auto-hospedadas (Titillium Web, Montserrat, …)
assets/webfonts/      Font Awesome
assets/uploads/       imagens e o JSON da animação Lottie
assets/js/            swiper.min.js, lottie.min.js, site.js
```

## Interatividade

O frontend do Elementor (jQuery + handlers, ~700 KB) foi substituído por
`assets/js/site.js`, que reimplementa apenas o que a página usa:

- **Carrosséis de logos** — Swiper, configurado a partir do `data-settings` de cada widget
- **Botão flutuante de WhatsApp** — Lottie, carregado do JSON local

O FAQ usa `<details>`/`<summary>` nativo e não precisa de JavaScript.

## O que foi removido

- Todos os `<script>` do WordPress/Elementor e as tags de infraestrutura do WP
  (RSS, oEmbed, `api.w.org`, `wp-json`, canonical, shortlink, generator)
- O `<style>` de lazy-load do Elementor que zera `background-image` — sem removê-lo
  os fundos somem, porque a classe `e-lazyloaded` nunca chega (não há mais JS do Elementor)

Não havia GTM nem Google Analytics na página original.

## Correção aplicada

No breakpoint `max-width: 767px` o Elementor reescrevia `font-size` da headline do
hero para 27px sem redefinir o `line-height`, que continuava preso em 54px (ratio 2.0)
e deixava as duas linhas visivelmente descoladas. O `line-height` foi normalizado para
`1.1`, o mesmo ratio do desktop.

Essa é a **única** diferença proposital em relação ao site original.

## Verificação

| Item | Resultado |
|---|---|
| Referências locais | 714 verificadas, 0 ausentes |
| Requisições externas | 0 |
| Erros de console / JS | 0 |
| Diff desktop (1280×800) | 0 pixels — idêntico |
| Diff mobile (390×844) | apenas a headline corrigida; o resto idêntico |
| FAQ | 4 de 4 abrem e fecham |
| Carrosséis | 2 ativos (30 e 31 slides) |
| CTAs | 11 `wa.me` + 1 `mailto` preservados |
