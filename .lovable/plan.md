# Redesign Amazonas Berry — Protótipo

Protótipo navegável das telas. Sem backend, sem lógica real de carrinho/pagamento — todos os botões apenas redirecionam entre telas. Conteúdo textual preservado do site atual; somente a apresentação visual muda.

## Direção visual

- **Paleta "Roxo Açaí Vibrante"** — `#1a0a1f` (fundo), `#3d1a4a` (surface), `#8b2a8f` (primário roxo açaí), `#a3d977` (acento verde folha). Tokens em `src/styles.css` via `@theme` (oklch).
- **Tipografia** — Syne (display, títulos grandes) + Plus Jakarta Sans (corpo). Importadas via Google Fonts no `__root.tsx`.
- **Layout produtos** — carrossel horizontal de cards (clean, baixa altura vertical).
- **Tom** — dark vibrante, premium, juvenil. Bordas suaves (16px), sombras roxas, hover lift sutil.

## Estrutura de rotas

```
src/routes/
  __root.tsx          → shell + Header + Footer + fontes
  index.tsx           → Home (hero + sobre + carrossel produtos + FAQ resumida + franquias teaser + onde encontrar)
  produtos.tsx        → catálogo completo em grid + filtros visuais
  produtos.$id.tsx    → detalhe do produto (galeria, descrição, toppings, botão "Adicionar ao carrinho" → /carrinho)
  carrinho.tsx        → mock de carrinho com itens fake + botão "Finalizar" → /checkout
  checkout.tsx        → formulário mock (campos visuais, sem submit real) + "Confirmar" → /pedido-confirmado
  pedido-confirmado.tsx → tela de sucesso
  sobre.tsx           → Sobre nós (texto atual + cards de diferenciais)
  faq.tsx             → Dúvidas frequentes (accordion)
  franquias.tsx       → Página de franquias (4 pilares + CTA)
  onde-encontrar.tsx  → Mapa + endereço + horários
```

Rotas separadas (não âncoras) para SEO, com `head()` próprio em cada uma.

## Home (index.tsx) — seções na ordem

1. **Hero full-bleed** — "O açaí e sorvete mais cremosos do Brasil estão aqui!" sobre imagem de açaí cremoso, logo + CTA grande "Faça seu pedido" → `/produtos`. Header transparente sobreposto.
2. **Sobre a Amazonas Berry** — título Syne, dois blocos de texto + 3 cards de diferenciais (Personalização, Atendimento, Ambiente).
3. **Nossos Produtos** — título + subtítulo "Do potinho ao potão…" + **carrossel** de cards de produto (foto, nome, tamanho, preço fake, botão "Comprar" → `/produtos/$id`). Setas e dots. Link "Ver todos" → `/produtos`.
4. **Dúvidas Frequentes** — accordion com as 6 perguntas atuais, ao lado de uma foto de copo de açaí.
5. **Franquias teaser** — banner curto com CTA → `/franquias`.
6. **Onde Encontrar** — mapa estilizado + endereço + WhatsApp + horários.
7. **Footer** — logo, redes sociais, links das seções, copyright (igual ao atual).

## Header / navegação

Header fixo com logo Amazonas Berry, links: Sobre, Produtos, FAQ, Franquias, Onde Encontrar, e um botão destaque **"Comprar"** + ícone carrinho com badge fake → `/carrinho`. Mobile: menu hambúrguer (Sheet).

## Carrossel de produtos

Componente `<ProductCarousel />` usando o `carousel` do shadcn (já no projeto). Mock de ~8 produtos em `src/data/products.ts` (id, nome, descrição, tamanhos, preço, imagem). Card: imagem topo, nome (Syne), descrição curta, preço, botão roxo "Comprar".

## Página /produtos

Grid de cards (3 colunas desktop, 1 mobile), filtros visuais por categoria (Açaí, Sorvete, Milk-shake, Toppings) como chips. Clique no card → `/produtos/$id`.

## Página /produtos/$id

Layout split: galeria à esquerda, info à direita (nome, preço, descrição, seletor de tamanho, seletor de toppings — todos visuais, sem estado real). Botão "Adicionar ao carrinho" → navega para `/carrinho`.

## Carrinho / Checkout / Confirmação

Telas mockadas com dados estáticos. Botões apenas avançam o fluxo. Nenhum form submit real, nenhuma persistência.

## Imagens

Geradas via `imagegen` (placeholders açaí cremoso, copos com toppings, embalagens, mapa estilizado) salvas em `src/assets/`. Quando o banco de imagens do cliente estiver disponível, basta substituir os arquivos.

## Detalhes técnicos

- TanStack Start, file-based routing em `src/routes/`.
- Tokens de cor em `src/styles.css` (`@theme` + `:root` em oklch), substituindo a paleta default. Sem `tailwind.config.js`.
- Fontes via `<link>` no `head()` do `__root.tsx` + variáveis `--font-display` e `--font-body`.
- Componentes shadcn reaproveitados: `button`, `card`, `carousel`, `accordion`, `sheet`, `badge`, `separator`.
- Sem Lovable Cloud, sem auth, sem DB — é protótipo visual.
- `head()` em cada rota com title/description/og em português.

## Fora de escopo (deixar explícito)

- Integração real de pagamento, carrinho persistente, login, painel admin, estoque, integração iFood/WhatsApp funcional.
