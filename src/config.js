// Tudo o que muda de uma marca para outra fica aqui: trocar o nome muda o logo, a tampa e a faixa.
export const MARCA = 'regiane';

// Doces de pote da Regiane Canuto Confeitaria. ATENÇÃO: sabores e textos provisórios, a confirmar com a cliente;
// as artes dos rótulos ainda são as da template (os ids ficam iguais para não quebrar os arquivos).
// cor: fundo da seção do sabor; titulo: o nome gigante, tom sobre tom; tinta: o texto pequeno sobre o fundo
export const SABORES = [
  { id: 'chocolate', nome: 'BRIGADEIRO', cor: '#6b3a23', titulo: '#a8673f', tinta: '#fff3ec', arte: '/img/rotulo-chocolate.webp',
    desc: 'Brigadeiro cremoso de colher, em camadas com massa de chocolate até a borda do pote.' },
  { id: 'morango', nome: 'MORANGO', cor: '#e8263d', titulo: '#ff8d9c', tinta: '#fff3ec', arte: '/img/rotulo-morango.webp',
    desc: 'Creme de leite Ninho com morango fresco, intercalado com massa fofinha.' },
  { id: 'pistache', nome: 'PISTACHE', cor: '#7fc241', titulo: '#c8ee5c', tinta: '#5c1424', arte: '/img/rotulo-pistache.webp',
    desc: 'Creme de pistache com massa amanteigada e pedacinhos crocantes por cima.' },
  { id: 'maracuja', nome: 'MARACUJÁ', cor: '#ffc21f', titulo: '#ff8a1a', tinta: '#5c1424', arte: '/img/rotulo-maracuja.webp',
    desc: 'Mousse de maracujá azedinha na medida, com a calda e as sementes por cima.' },
  { id: 'acai', nome: 'AMORA', cor: '#5b2a86', titulo: '#9a5fd0', tinta: '#fff3ec', arte: '/img/rotulo-acai.webp',
    desc: 'Creme de baunilha com geleia de amora e frutas vermelhas, pra quem gosta de um azedinho.' },
];

// a frase que o rótulo vira quando descola do pote
export const FRASE_FAIXA = 'QUANDO A VIDA AMARGA, A GENTE ADOÇA';

// A embalagem em 3D, em cm: um pote de doce de 250 ml (corpo em tronco de cone + tampa com saia).
export const EMBALAGEM = {
  rTopo: 4.4, // raio da boca
  rBase: 3.7, // raio do fundo
  altura: 7.2, // altura do corpo
  saia: 0.8, // quanto a saia da tampa desce pelo corpo (o rótulo acaba embaixo dela)
  corTampa: '#5c1424',
  corFundo: '#f6e3dc',
  linhaRotulo: 'doce de pote · confeitaria', // embaixo do nome do sabor, no selo do rótulo
  voltaTampa: ['CONFEITARIA GOURMET', 'DESDE 2013'], // o texto em volta da tampa, com o sabor entre os dois
};
