# Guia de edição
Todos os ficheiros estão juntos, sem subpastas.

- **Novo produto:** `produtos.js`. Copie uma linha, cole antes de `];` e use um `id` novo.
- **Foto:** junte o ficheiro aos outros e escreva o nome em `foto:` (ex.: `"galaxy.jpg"`).
- **Preço:** `preco:150000` (só números); `preco:""` mostra "Consultar preço".
- **Prateleira do início:** `destaque:true` (mostra até 5).
- **WhatsApp, email, morada, horário:** `config.js`, a partir da linha 3. O número do botão flutuante e do rodapé também está nos ficheiros `.html`.
- **Vídeo:** substitua `publicidade.mp4`; capa: `capa.jpg`.
- **Logótipo:** substitua `logo.png`.
- **Cores:** `estilo.css`, linha 2.
- **Clientes:** `clientes.js`, uma linha por foto.
- **Entrega, garantia, pagamento:** `index.html`, procure "zonas e prazos".

## Publicar
1. Descompacte o ZIP e envie **os ficheiros** (não o ZIP) para o repositório no GitHub. Pela página do GitHub cabem 100 ficheiros de cada vez.
2. Na Cloudflare Pages, ligue o repositório, sem comando de build, pasta de saída `/`.
3. Troque `https://EDITAR.pages.dev` pelo endereço real e preencha o que diz `EDITAR`.
