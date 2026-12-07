// Os marcos do palco, em telas de rolagem (100vh) desde o começo do pin. Tudo que segue o scroll (imagem) usa as
// faixas [início, fim]; o que troca por tempo (texto, fatias, prato, tampa, card) dispara quando o marco passa.
export const M = {
  end: 12,
  rise: [0, 1], // a pizza sobe ao centro
  heroOut: 0.03,
  cut: 0.95, // carretilha e fatias
  menu: 1.9, // as fatias fecham e o disco desce para o prato
  steps: [1.9, 2.65, 3.4], // um sabor por marco (3 tortas)
  menuOut: 4.15, // o prato devolve a margherita (o giro leva ~1 s; o forno só começa depois)
  toDark: [4.45, 4.95], // farinha → preto-brasa
  lit: [4.55, 5.3], // o fogo acende (só depois que a página escureceu um pouco)
  ovenIn: [4.6, 5.45], // a pizza deita e entra pela boca do forno
  forno: [5.5, 6.45], // "90 segundos a 450 °C"
  ovenOut: [6.45, 7.05], // a pizza sai pela frente
  open: [6.5, 7.2], // a boca vira card de largura inteira
  massaUp: [6.55, 7.15], // a macro da massa sobe dentro dele
  massa: [7.2, 8.15], // "48 h"
  shut: [8.15, 8.8], // o card encolhe até a caixa
  kraft: [8.17, 8.7], // o kraft sobe por cima da massa
  toLight: [8.2, 8.6], // preto-brasa → farinha
  tray: [8.55, 8.8], // aparece a caixa aberta (fotografia)
  drop: 8.8, // a pizza cai na caixa
  lid: 9.2, // a tampa fecha
  card: 9.65, // a caixa vira o card de pedido
  foot: [11, 12], // o rodapé sobe por cima do card, com a borda de papel rasgado
  go: { topo: 0, cardapio: 1.95, forno: 5.6, pedido: 10.2, reservas: 10.2 },
};
