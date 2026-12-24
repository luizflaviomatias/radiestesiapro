# RadiestesiaPro

Página pública do app RadiestesiaPro: <https://luizflaviomatias.github.io/radiestesiapro/>

- O botão de download lê `https://luizflaviomatias.github.io/apps/radiestesiapro/versao.json`, publicado pelo repositório `apps`.
- Termos de Uso e Privacidade ficam em `apps/termos/radiestesiapro/` e `apps/privacidade/radiestesiapro/`.
- O código do app é privado. Nada de chaves ou segredos neste repositório.
- A seção **Tutorial** usa o vídeo em `tutoriais/` (MP4, WebM, poster, legendas e capítulos em WebVTT), com `tutorial.css` e `tutorial.js`.
- Ícones, `compartilhar.png` (link compartilhado) e `telas/` vêm das imagens da Play Store, geradas no app por `node ferramentas/imagens-playstore.js` (demonstração, dados de exemplo).
- Para regravar o tutorial: sirva o `www/` do app na porta 8098 e, em `kimepro-site/tutoriais/gravacao/`, rode
  `node gravar.mjs <este repositório>/tutoriais/gravacao/roteiro-radiestesiapro.mjs <pasta-de-saida>`. O vídeo usa a
  demonstração do app (dados de exemplo). Depois rode `montar-secao.mjs` e atualize capítulos e transcrição no `index.html`.
