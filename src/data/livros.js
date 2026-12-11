export const livros = [
  {
    id: 1,
    titulo: 'O Pequeno Príncipe',
    autor: 'Antoine de Saint-Exupéry',
    ano: 1943,
    genero: 'Fábula',
    descricao: 'Um piloto perdido no deserto conhece um menino vindo de um asteroide.',
  },
  {
    id: 2,
    titulo: 'Dom Casmurro',
    autor: 'Machado de Assis',
    ano: 1899,
    genero: 'Romance',
    descricao: 'Bentinho relembra a vida e a dúvida que nunca resolveu sobre Capitu.',
  },
  {
    id: 3,
    titulo: 'Vidas Secas',
    autor: 'Graciliano Ramos',
    ano: 1938,
    genero: 'Romance',
    descricao: 'Uma família de retirantes atravessa o sertão em busca de sobrevivência.',
  },
  {
    id: 4,
    titulo: '1984',
    autor: 'George Orwell',
    ano: 1949,
    genero: 'Distopia',
    descricao: 'Winston Smith vive sob a vigilância constante do Grande Irmão.',
  },
  {
    id: 5,
    titulo: 'A Hora da Estrela',
    autor: 'Clarice Lispector',
    ano: 1977,
    genero: 'Romance',
    descricao: 'A história de Macabéa, nordestina que tenta existir no Rio de Janeiro.',
  },
  {
    id: 6,
    titulo: 'O Hobbit',
    autor: 'J. R. R. Tolkien',
    ano: 1937,
    genero: 'Fantasia',
    descricao: 'Bilbo Bolseiro é arrastado para uma aventura com treze anões.',
  },
]

export const capaDoLivro = (id) => `https://picsum.photos/seed/livro-${id}/600/360`
