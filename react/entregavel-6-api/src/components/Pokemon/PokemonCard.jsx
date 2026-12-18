import Card from '../ui/Card'
import Badge from '../ui/Badge'

const coresDosTipos = {
  fire: 'danger',
  water: 'primary',
  grass: 'success',
  electric: 'warning',
  bug: 'success',
  poison: 'primary',
}

const nomesDosStatus = {
  hp: 'HP',
  attack: 'Ataque',
  defense: 'Defesa',
  'special-attack': 'At. esp.',
  'special-defense': 'Def. esp.',
  speed: 'Velocidade',
}

const VALOR_MAXIMO_STATUS = 160

function PokemonCard({ pokemon, detalhado = false }) {
  const numero = `#${String(pokemon.id).padStart(3, '0')}`

  return (
    <Card className="h-full">
      <div className="-mx-5 -mt-5 mb-2 flex justify-center bg-gradient-to-b from-slate-100 to-white px-5 pt-5">
        <img
          src={pokemon.imagem}
          alt={`Ilustração de ${pokemon.nome}`}
          width="160"
          height="160"
          loading="lazy"
          className="h-40 w-40 object-contain drop-shadow"
        />
      </div>
      <p className="font-mono text-xs text-slate-500">{numero}</p>
      <h3 className="text-xl font-bold capitalize text-slate-900">{pokemon.nome}</h3>
      <div className="flex flex-wrap gap-1.5">
        {pokemon.tipos.map((tipo) => (
          <Badge key={tipo} variant={coresDosTipos[tipo] ?? 'neutral'} className="capitalize">
            {tipo}
          </Badge>
        ))}
      </div>

      {detalhado && (
        <div className="mt-3 space-y-4">
          <dl className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-lg bg-slate-50 p-3">
              <dt className="text-xs">Altura</dt>
              <dd className="font-semibold text-slate-900">{pokemon.altura.toLocaleString('pt-BR')} m</dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3">
              <dt className="text-xs">Peso</dt>
              <dd className="font-semibold text-slate-900">{pokemon.peso.toLocaleString('pt-BR')} kg</dd>
            </div>
          </dl>

          <ul className="space-y-2">
            {pokemon.status.map((item) => (
              <li key={item.nome} className="grid grid-cols-[84px_32px_1fr] items-center gap-2 text-xs">
                <span>{nomesDosStatus[item.nome] ?? item.nome}</span>
                <span className="text-right font-semibold tabular-nums text-slate-900">{item.valor}</span>
                <span className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                  <span
                    className="block h-full rounded-full bg-indigo-500"
                    style={{ width: `${Math.min(100, (item.valor / VALOR_MAXIMO_STATUS) * 100)}%` }}
                  />
                </span>
              </li>
            ))}
          </ul>

          <p className="text-sm">
            <span className="font-medium text-slate-900">Habilidades: </span>
            <span className="capitalize">{pokemon.habilidades.join(', ').replaceAll('-', ' ')}</span>
          </p>
        </div>
      )}
    </Card>
  )
}

export default PokemonCard
