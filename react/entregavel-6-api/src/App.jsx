import { useState } from 'react'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import Input from './components/ui/Input'
import Button from './components/ui/Button'
import PokemonCard from './components/Pokemon/PokemonCard'
import Destaques from './components/Pokemon/Destaques'
import { Carregando, ErroConexao, NaoEncontrado } from './components/Pokemon/Estados'
import { buscarPokemon, PokemonNaoEncontradoError } from './services/pokeapi'

// Status possíveis da busca: 'ocioso' | 'carregando' | 'sucesso' | 'erro' | 'nao-encontrado'
function App() {
  const [termo, setTermo] = useState('')
  const [termoBuscado, setTermoBuscado] = useState('')
  const [status, setStatus] = useState('ocioso')
  const [pokemon, setPokemon] = useState(null)
  const [mensagemErro, setMensagemErro] = useState('')
  const [erroCampo, setErroCampo] = useState('')

  async function executarBusca(valor) {
    setTermoBuscado(valor)
    setStatus('carregando')
    setPokemon(null)

    try {
      const resultado = await buscarPokemon(valor)
      setPokemon(resultado)
      setStatus('sucesso')
    } catch (falha) {
      if (falha instanceof PokemonNaoEncontradoError) {
        setStatus('nao-encontrado')
        return
      }
      // TypeError aqui = falha de rede (sem internet, DNS, CORS).
      setMensagemErro(
        falha instanceof TypeError ? 'Sem conexão com a internet ou a API está fora do ar.' : falha.message,
      )
      setStatus('erro')
    }
  }

  // A busca é disparada por um evento (submit), então a chamada fica aqui e não num useEffect.
  function handleSubmit(evento) {
    evento.preventDefault()
    const valor = termo.trim()
    if (valor === '') {
      setErroCampo('Digite um nome ou número para buscar.')
      return
    }
    setErroCampo('')
    executarBusca(valor)
  }

  function limparBusca() {
    setTermo('')
    setTermoBuscado('')
    setPokemon(null)
    setMensagemErro('')
    setErroCampo('')
    setStatus('ocioso')
  }

  return (
    <>
      <Header
        titulo="Pokédex"
        subtitulo="Busca na PokeAPI com tratamento de carregamento, erro de conexão, sucesso e Pokémon não encontrado."
      />

      <main className="mx-auto max-w-5xl space-y-12 px-6 py-10">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3 sm:flex-row sm:items-start">
            <Input
              id="busca"
              label="Nome ou número do Pokémon"
              placeholder="Ex.: pikachu, gengar ou 150"
              value={termo}
              onChange={(evento) => {
                setTermo(evento.target.value)
                if (erroCampo) setErroCampo('')
              }}
              error={erroCampo}
              autoComplete="off"
              className="flex-1"
            />
            <div className="flex gap-2 sm:mt-7">
              <Button type="submit" disabled={status === 'carregando'}>
                {status === 'carregando' ? 'Buscando...' : 'Buscar'}
              </Button>
              {status !== 'ocioso' && (
                <Button type="button" variant="ghost" onClick={limparBusca}>
                  Limpar
                </Button>
              )}
            </div>
          </form>

          <div className="mt-6" aria-live="polite">
            {status === 'ocioso' && (
              <p className="text-sm">Os resultados da sua busca aparecem aqui.</p>
            )}
            {status === 'carregando' && <Carregando texto={`Procurando "${termoBuscado}"...`} />}
            {status === 'erro' && (
              <ErroConexao mensagem={mensagemErro} onTentarDeNovo={() => executarBusca(termoBuscado)} />
            )}
            {status === 'nao-encontrado' && <NaoEncontrado termo={termoBuscado} onLimpar={limparBusca} />}
            {status === 'sucesso' && pokemon && (
              <div className="mx-auto max-w-sm">
                <PokemonCard pokemon={pokemon} detalhado />
              </div>
            )}
          </div>
        </section>

        <Destaques />
      </main>

      <Footer texto="Dados: PokeAPI (pokeapi.co) · Desenvolvimento de Interfaces Dinâmicas e Reativas" />
    </>
  )
}

export default App
