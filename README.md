# Vibe Trip Dakar

Site da **Vibe Trip Dakar** — quadriciclos, trilhas, dunas e expedições em Barreirinhas/MA, nos Lençóis Maranhenses.

> Aventuras que vão além do caminho. Mais que uma viagem, uma vibe!

## Sobre o projeto

Página institucional em **Vite + React**, com identidade visual preto/branco/laranja da marca:

- Hero cinematográfico com quadriciclos nas dunas dos Lençóis
- Sobre a Vibe Trip Dakar e seus pilares (adrenalina, dunas & lagoas, liberdade, natureza)
- Experiências: quadriciclos, trilhas, dunas & lagoas e expedições
- Seletor interativo **"Monte sua vibe"**
- Galeria de fotos com ampliação (lightbox)
- Como reservar em 3 passos e dúvidas frequentes
- Botões de reserva para o WhatsApp e link para o Instagram [@vibetripdakar.bhs](https://www.instagram.com/vibetripdakar.bhs/)

Valores, horários e ponto de encontro são combinados direto no WhatsApp, conforme a época das lagoas e o tamanho do grupo — por isso o site não exibe preços nem horários fixos.

## Rodando localmente

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm run build
npm run preview
```

## Estrutura

```
public/images/     Fotos do site
src/components/    Header, Hero, Sobre, Experiencias, MonteSuaVibe, Galeria, Reservar, Faq, Footer
src/data/site.js   Conteúdo (experiências, vibes, galeria, passos, FAQ, links)
src/App.jsx        Composição da página
src/styles.css     Estilos globais
```
