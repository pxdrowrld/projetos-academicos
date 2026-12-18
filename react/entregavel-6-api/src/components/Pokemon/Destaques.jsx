import { useEffect, useState } from 'react'
import PokemonCard from './PokemonCard'
import { Carregando, ErroConexao } from './Estados'
import { buscarPokemon } from '../../services/pokeapi'

const NOMES_EM_DESTAQUE = ['bulbasaur', 'charmander', 'squirtle', 'pikachu']

// Parte 1: função assíncrona chamada dentro de um useEffect, ao montar a tela.
function Destaques() {
  const [pokemons, setPokemons] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const [tentativa, setTentativa] = useState(0)

  useEffect(() => {
    const controle = new AbortController()

    async function carregarDestaques() {
      setCarregando(true)
      setErro('')
      try {
        const resultados = await Promise.all(
          NOMES_EM_DESTAQUE.map((nome) => buscarPokemon(nome, { signal: controle.signal })),
        )
        setPokemons(resultados)
      } catch (falha) {
        if (falha.name === 'AbortError') return
        setErro(falha.message || 'Verifique sua conexão com a internet.')
      } finally {
        if (!controle.signal.aborted) setCarregando(false)
      }
    }

    carregarDestaques()

    // Cleanup: cancela a requisição se o componente sair da tela antes da resposta.
    return () => controle.abort()
  }, [tentativa])

  return (
    <section>
      <h2 className="mb-4 text-xl font-semibold text-slate-900">Em destaque</h2>
      {carregando && <Carregando texto="Buscando os destaques..." />}
      {!carregando && erro && <ErroConexao mensagem={erro} onTentarDeNovo={() => setTentativa((n) => n + 1)} />}
      {!carregando && !erro && (
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {pokemons.map((pokemon) => (
            <li key={pokemon.id}>
              <PokemonCard pokemon={pokemon} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default Destaques
