# Site — Regiane Canuto Confeitaria (proposta)

Landing page em que **a mesma torta atravessa o site**: sobe, é cortada em 8 fatias, gira no cardápio, entra no forno, cai na caixa, a tampa fecha e a caixa vira o card de encomenda.
Base: template *Fermento* da biblioteca ProfitizeBuild (licença para uso em projetos de clientes; não publicar o prompt).

## Rodar
```bash
npm install
npm run dev      # http://localhost:5182
npm run build    # gera dist/ para subir na Vercel, Netlify, Hostinger etc.
```

## Fotos (public/img/)
| Arquivo | Onde | Situação |
|---|---|---|
| `torta-limao.webp` | a torta que atravessa o site e o 1º sabor | **provisória** (foto ilustrativa, não é produto dela) |
| `torta-sabor2.webp`, `torta-sabor3.webp` | 2º e 3º sabores do cardápio | **provisória** (cópia da torta de limão) |
| `torta-mesa.webp` | card "2013" | **provisória** (mesma foto) |
| `vitrine.webp` | cena "4 lojas no ABC" | vitrine iluminada feita por código (pode virar foto real de uma loja) |
| `caixa-base.webp`, `kraft.webp` | caixa e card de encomenda | caixa recolorida em rosé (cor da etiqueta) |
| `gravura.webp` | rodapé | morros em traço vinho, feitos por código |

As tortas precisam ser **fotos de cima, torta inteira, mesma luz e enquadramento**, recortadas em círculo: 1400×1400 px, fundo transparente, borda ocupando 92% do quadrado.

## A confirmar com a cliente
Fatos tirados da imprensa local: início em 2013 após 15 anos como designer de interiores; 4 lojas no ABC; loja na Rua Nilo Peçanha, 125 (Assunção, São Bernardo do Campo); Instagram @regianecanutoconfeitaria.

Marcados no site com `[preço]`/`[preencher]`: preços, descrições dos sabores 2 e 3, horário, outras 3 lojas, WhatsApp (links com `data-demo` em `index.html`).
Sabores "Morango" e "Chocolate" são provisórios.
