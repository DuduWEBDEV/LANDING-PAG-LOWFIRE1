# Low Fire — Site Imersivo

Site cinematográfico com scroll storytelling (GSAP + ScrollTrigger).
Agora com **2 páginas**: a home (`index.html`) e o cardápio completo
(`cardapio.html`), ligadas pelo botão "Ver cardápio completo".

## Estrutura
```
index.html       → página principal (a experiência de scroll)
cardapio.html     → cardápio completo, texto grande e legível
style.css         → todo o visual (as duas páginas usam o mesmo arquivo)
script.js         → animações de scroll da home
images/           → todas as fotos + logo (cada imagem é usada 1x só)
```

## Como publicar no GitHub Pages
1. Crie um repositório novo no GitHub (ex: `low-fire-site`).
2. Faça upload de **todos** os arquivos desta pasta mantendo a estrutura
   (o `index.html` na raiz, junto com `cardapio.html`, `style.css`,
   `script.js` e a pasta `images/`).
3. No repositório: **Settings → Pages → Source** → selecione a branch
   `main` e a pasta `/ (root)` → **Save**.
4. Em alguns minutos o site estará no ar em
   `https://SEU-USUARIO.github.io/NOME-DO-REPO/`.

## O que mudou nesta versão (pedido seu)
- **Tirei o scroll horizontal.** A galeria e o cardápio antes empurravam
  o conteúdo pro lado enquanto você rolava pra baixo — isso confundia.
  Agora é tudo só pra baixo, sem exceção.
- **Cardápio virou página própria** (`cardapio.html`), com o conteúdo
  real do cardápio de vocês, em texto grande e legível (mesma fonte do
  site), fundo com fogo animado e botão "← Voltar para o site".
- **"Bem-vindo ao Low Fire"** no final da home.
- **Tirei a foto da pessoa** no fim da página.
- **Sem fotos repetidas** — cada imagem aparece uma única vez no site
  inteiro.
- **Scroll mais suave e natural**: as seções que dão zoom (abertura,
  "fogo/fumaça/tempo", revelação) ficaram mais curtas e a resposta ao
  scroll é mais direta, sem trechos longos "presos".
- Confira os preços do cardápio — extraí da foto que você mandou, mas
  como o texto original era pequeno, vale uma conferida rápida antes
  de publicar.

## O que editar
- **Itens e preços do cardápio**: abra `cardapio.html`, cada categoria
  é um bloco `<div class="mcat">...</div>` com linhas `<div class="mrow">`.
- **Endereço, horário e redes sociais**: seção `outro-grid` no final do
  `index.html`.
- **WhatsApp**: procure por `5521993730870` (aparece em `index.html` e
  `cardapio.html`) e troque se mudar o número.
- **Trocar fotos**: substitua os arquivos em `images/` mantendo o
  mesmo nome, ou ajuste os `src="images/..."` nos HTMLs.
- **Cores**: no topo do `style.css`, dentro de `:root { ... }`.

## Observação sobre o "fogo 3D" atrás do hambúrguer
Não é um fogo 3D fotorrealista renderizado — não é viável em uma página
web sem modelagem/render 3D dedicados. É um sistema de partículas em
canvas (brasas subindo + brilho pulsante), usado tanto na home quanto
como fundo do cardápio.
