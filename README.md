# Simulador do app Clear

Protótipo de estudo, navegável e bilíngue (PT/EN), do fluxo de Swing Trade e Day Trade. Abre em inglês; o idioma muda em "Configure prototype" (no celular, tocando no avatar). Saldos, preços, ordens e posições são fictícios e nada é enviado.

No ar em https://simulador-clear.vercel.app

- `src/`: telas, motor de navegação, dados e estilos
- `img/`: imagens usadas nas telas
- `tools/montar.mjs`: junta tudo em um único arquivo
- `site/`: a página publicada pela Vercel

## Atualizar

```
node tools/montar.mjs
```

O comando gera `index.html` e a cópia em `site/`. Um push no ramo `main` publica a nova versão.