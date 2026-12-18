import Button from '../ui/Button'
import Badge from '../ui/Badge'
import { formatarPreco } from '../../data/produtos'

function Carrinho({ itens, total, onAdicionar, onRemover, onExcluir }) {
  const quantidadeTotal = itens.reduce((soma, item) => soma + item.quantidade, 0)

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">Carrinho</h2>
        <Badge variant={quantidadeTotal > 0 ? 'primary' : 'neutral'}>
          {quantidadeTotal} {quantidadeTotal === 1 ? 'item' : 'itens'}
        </Badge>
      </div>

      {itens.length === 0 ? (
        <p className="mt-4 text-sm">Seu carrinho está vazio. Adicione um produto ao lado.</p>
      ) : (
        <ul className="mt-4 divide-y divide-slate-100">
          {itens.map((item) => (
            <li key={item.id} className="flex items-center gap-3 py-3">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-slate-900">{item.nome}</p>
                <p className="text-xs">{formatarPreco(item.preco * item.quantidade)}</p>
              </div>
              <div className="flex items-center gap-1">
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => onRemover(item.id)}
                  aria-label={`Diminuir ${item.nome}`}
                >
                  −
                </Button>
                <span className="w-6 text-center text-sm tabular-nums">{item.quantidade}</span>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => onAdicionar(item)}
                  aria-label={`Aumentar ${item.nome}`}
                >
                  +
                </Button>
              </div>
              <Button
                size="sm"
                variant="ghost"
                className="w-8 px-0 text-red-600 hover:bg-red-50"
                onClick={() => onExcluir(item.id)}
                aria-label={`Remover ${item.nome} do carrinho`}
                title="Remover do carrinho"
              >
                <span aria-hidden="true">✕</span>
              </Button>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-4">
        <span className="font-medium text-slate-900">Total</span>
        <span className="text-xl font-bold tabular-nums text-slate-900">{formatarPreco(total)}</span>
      </div>
    </section>
  )
}

export default Carrinho
