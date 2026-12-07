// Tudo o que muda de uma marca para outra fica aqui: trocar o nome muda o logo, a tampa e a faixa.
export const MARCA = 'regiane';

// Os doces da Regiane Canuto Confeitaria (dos posts do Instagram). ATENÇÃO: descrições provisórias, a confirmar
// com a cliente. Os ids ficam os da template para não quebrar os arquivos (rotulo-<id>.webp, pote-<id>.webp).
// artigo: a linha pequena em cima ("O BOLO"); nome: o nome gigante (até 10 letras); rotulo: o nome inteiro, no copo
// cor: fundo da seção; titulo: o nome gigante, tom sobre tom; tinta: o texto pequeno sobre o fundo
export const SABORES = [
  { id: 'chocolate', artigo: 'O BOLO', nome: 'MATILDA', rotulo: 'MATILDA CAKE', cor: '#4a2418', titulo: '#8a4a32', tinta: '#fff3ec', arte: '/img/rotulo-chocolate.webp',
    desc: 'Bolo de chocolate molhadinho, em camadas, coberto de ganache que escorre pela fatia.' },
  { id: 'morango', artigo: 'O', nome: 'BOMBOM', rotulo: 'BOMBOM DE MORANGO', cor: '#c8203a', titulo: '#f06a7e', tinta: '#fff3ec', arte: '/img/rotulo-morango.webp',
    desc: 'Morango inteiro envolvido em brigadeiro branco, cortado ao meio pra mostrar o recheio.' },
  { id: 'pistache', artigo: 'A TAÇA DE', nome: 'MORANGO', rotulo: 'TAÇA DE MORANGO', cor: '#f7d9a8', titulo: '#e8a05a', tinta: '#5c1424', arte: '/img/rotulo-pistache.webp',
    desc: 'Camadas de creme, morango fresco e chantilly, servida na taça.' },
  { id: 'maracuja', artigo: 'O', nome: 'CHEESECAKE', rotulo: 'CHEESECAKE', cor: '#7a1f3d', titulo: '#b8456a', tinta: '#fff3ec', arte: '/img/rotulo-maracuja.webp',
    desc: 'Base crocante, creme de cheesecake e calda de frutas vermelhas por cima.' },
  { id: 'acai', artigo: 'O BOLO DE', nome: 'CENOURA', rotulo: 'BOLO DE CENOURA', cor: '#f08a24', titulo: '#ffb45c', tinta: '#5c1424', arte: '/img/rotulo-acai.webp',
    desc: 'Bolo de cenoura fofinho com cobertura generosa de chocolate e granulado.' },
];

// a frase que o rótulo vira quando descola do pote
export const FRASE_FAIXA = 'QUANDO A VIDA AMARGA, A GENTE ADOÇA';

// A embalagem em 3D, em cm: o copo transparente da Regiane (o doce aparece pelas laterais) com o adesivo RC na frente.
export const EMBALAGEM = {
  rTopo: 4.5, // raio da boca
  rBase: 3.4, // raio do fundo
  altura: 9.6, // altura do corpo
  saia: 0.35, // quanto a borda da tampa desce pelo copo
  corTampa: '#f6eeea', // tampa de plástico clara
  corFundo: '#e9dcd6',
  linhaRotulo: 'confeitaria gourmet', // embaixo do nome do doce, no adesivo
  voltaTampa: ['REGIANE CANUTO', 'CONFEITARIA'], // o texto em volta da tampa, com o doce entre os dois
};
