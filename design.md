# Design — Lixeira Automática (Arduino)

Inspiração: layout retrô-diner (fundo creme, vermelho forte, amarelo, tipografia display grande,
marquees, cards arredondados, badges circulares).

## Cores
- `--cream` #FFF6E5 (background)
- `--red` #D6302A (primary / blocos e CTA)
- `--yellow` #F5C518 (accent / botões e destaques)
- `--ink` #241C16 (texto)
- `--brown` #6B4A2F (texto secundário)
- Bordas escuras 2px estilo cartoon, sem sombras suaves; usar `shadow-[6px_6px_0_#241C16]`.

## Tipografia
- Display: **Bebas Neue** (títulos gigantes, uppercase, tracking apertado)
- Corpo: **Poppins** (400/600)
- Mono (códigos): **JetBrains Mono**

## Layout
- Max width 1200px, seções com respiro grande (py-24).
- Marquee horizontal vermelho separando seções.
- Cards com borda 2px + offset shadow, cantos 24px.
- Badges circulares amarelos para números de etapas.

## Motion
- Reveal escalonado no load (fade + translateY), CSS only.
- Marquee em loop infinito.

## Mobile (Expo)
- **Apenas estrutura**: Tabs (Home, Sobre, O que é?, Códigos) + Stack para detalhes.
- Telas sem layout: cada uma renderiza apenas o título e um placeholder de conteúdo.
- Cores do tema alinhadas à paleta acima em `constants/theme.ts`.
