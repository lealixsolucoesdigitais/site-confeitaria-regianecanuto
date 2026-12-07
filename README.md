# Site — Regiane Canuto Confeitaria (proposta, versão "pote")

O copo transparente da Regiane (com o adesivo RC) em 3D é o fio do site: aparece no hero, desce pela porta da geladeira, pousa na onda e rola, e o rótulo descola virando a faixa "QUANDO A VIDA AMARGA, A GENTE ADOÇA". No palco dos doces, a cada produto (Matilda Cake, bombom de morango, taça de morango, cheesecake de frutas vermelhas e bolo de cenoura) ele dá uma volta e troca o doce que aparece pelo copo.
Base: template *Scoopie* da biblioteca ProfitizeBuild (licença para projetos de clientes; não publicar o prompt).

## Rodar
```bash
npm ci
npm run dev      # http://localhost:5310
npm run build    # gera dist/ (Cloudflare Pages: build "npm run build", saída "dist")
```

## Onde mexer
- `src/config.js`: nome (`MARCA`), doces (`artigo` pequeno em cima, `nome` gigante até 10 letras, `rotulo` no adesivo, cores, descrição), frase da faixa e medidas do copo.
- `src/sections/*.html`: textos de cada seção. Cores em `src/styles/tokens.css` (vinho #5c1424, rosé #f4b8ae, creme #fff3ec, tiradas da etiqueta).

## Fotos para trocar (do Instagram dela)
Entram pelo conversor, que corta no tamanho certo:
```bash
npm run imagens -- foto colher <arquivo>      # adesivos do palco dos sabores (quadradas):
npm run imagens -- foto crianca <arquivo>     #   colher, crianca, casquinha, brinde
npm run imagens -- foto casquinha <arquivo>   #   (hoje são de sorvete: casquinha principalmente)
npm run imagens -- foto brinde <arquivo>
npm run imagens -- foto comemorar <arquivo>   # linhas "PRA COMEMORAR / DIVIDIR / ESQUECER"
npm run imagens -- foto dividir <arquivo>
npm run imagens -- foto esquecer <arquivo>
npm run imagens -- chamada <arquivo>          # foto em pé (2:3) ao lado do "BORA ADOÇAR?"
npm run imagens -- rotulo <id> <arquivo>      # arte do rótulo de um sabor (ids: chocolate, morango, pistache, maracuja, acai)
```

## Ainda da template / provisório
- Sabores e descrições (Brigadeiro, Morango, Pistache, Maracujá, Amora) — confirmar com a cliente.
- Descrições dos doces (provisórias, a confirmar com a cliente). As artes do copo são camadas desenhadas; dá pra trocar por foto do doce no copo com `npm run imagens -- rotulo <id> <arquivo>`.
- Fotos dos adesivos, dos momentos e da chamada (ainda mostram potes de sorvete da template).
- Objetos do mural: a lista de compras fala "sorvete"; o desenho e o ímã mostram sorvete.
- Lojas, WhatsApp de encomendas e Menudino vieram do Linktree dela (linktr.ee/confeitariarc). Horários: [preencher].
- Fatos tirados da imprensa (confirmar): desde 2013, 4 lojas no ABC, Rua Nilo Peçanha, 125 (SBC), @regianecanutoconfeitaria.
