import Alert from '../ui/Alert'
import Button from '../ui/Button'

export function Carregando({ texto = 'Carregando...' }) {
  return (
    <div role="status" className="flex flex-col items-center gap-3 py-12 text-sm">
      <span
        aria-hidden="true"
        className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600 motion-reduce:animate-none"
      />
      {texto}
    </div>
  )
}

export function ErroConexao({ mensagem, onTentarDeNovo }) {
  return (
    <Alert variant="error" titulo="Não foi possível falar com a API">
      <p>{mensagem}</p>
      {onTentarDeNovo && (
        <Button size="sm" variant="secondary" className="mt-3" onClick={onTentarDeNovo}>
          Tentar de novo
        </Button>
      )}
    </Alert>
  )
}

export function NaoEncontrado({ termo, onLimpar }) {
  return (
    <div className="flex flex-col items-center rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
      <span aria-hidden="true" className="text-5xl">
        🔍
      </span>
      <h3 className="mt-4 text-lg font-semibold text-slate-900">Nenhum Pokémon chamado "{termo}"</h3>
      <p className="mt-1 max-w-sm text-sm">
        Confira se o nome está escrito certo (em inglês, ex.: <em>charmander</em>) ou tente pelo número da
        Pokédex, como <em>25</em>.
      </p>
      <Button variant="secondary" className="mt-6" onClick={onLimpar}>
        Limpar busca
      </Button>
    </div>
  )
}
