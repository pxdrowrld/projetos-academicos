export const produtos = [
  {
    id: 1,
    nome: 'Caderno universitário',
    descricao: '200 folhas, capa dura.',
    preco: 32.9,
    imagem: 'https://picsum.photos/seed/caderno/600/280',
  },
  {
    id: 2,
    nome: 'Caneta gel (kit com 4)',
    descricao: 'Azul, preta, vermelha e verde.',
    preco: 18.5,
    imagem: 'https://picsum.photos/seed/caneta/600/280',
  },
  {
    id: 3,
    nome: 'Mochila para notebook',
    descricao: 'Compartimento acolchoado para até 15,6".',
    preco: 149.9,
    imagem: 'https://picsum.photos/seed/mochila/600/280',
  },
  {
    id: 4,
    nome: 'Garrafa térmica',
    descricao: '500 ml, mantém a temperatura por 12 horas.',
    preco: 59.0,
    imagem: 'https://picsum.photos/seed/garrafa/600/280',
  },
]

export const formatarPreco = (valor) =>
  valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
