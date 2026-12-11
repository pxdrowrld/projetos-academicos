const URL_BASE = 'https://pokeapi.co/api/v2/pokemon'

// Erro próprio para diferenciar "não existe" (404) de "falhou a conexão".
export class PokemonNaoEncontradoError extends Error {
  constructor(nome) {
    super(`Pokémon "${nome}" não encontrado.`)
    this.name = 'PokemonNaoEncontradoError'
  }
}

function normalizar(dados) {
  return {
    id: dados.id,
    nome: dados.name,
    imagem:
      dados.sprites?.other?.['official-artwork']?.front_default ?? dados.sprites?.front_default ?? '',
    tipos: dados.types.map((item) => item.type.name),
    altura: dados.height / 10, // decímetros -> metros
    peso: dados.weight / 10, // hectogramas -> kg
    habilidades: dados.abilities.map((item) => item.ability.name),
    status: dados.stats.map((item) => ({ nome: item.stat.name, valor: item.base_stat })),
  }
}

export async function buscarPokemon(termo, { signal } = {}) {
  const nome = String(termo).trim().toLowerCase()

  // fetch só rejeita em falha de rede. 404 e 500 chegam como resposta "normal".
  const resposta = await fetch(`${URL_BASE}/${encodeURIComponent(nome)}`, { signal })

  if (resposta.status === 404) {
    throw new PokemonNaoEncontradoError(termo)
  }
  if (!resposta.ok) {
    throw new Error(`A API respondeu com erro ${resposta.status}.`)
  }

  const dados = await resposta.json()
  return normalizar(dados)
}
