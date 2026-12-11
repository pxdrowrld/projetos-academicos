import Badge from '../ui/Badge'

// Irmão da Lista: lê o mesmo estado, que só pode ser compartilhado porque está no pai.
function Resumo({ total, pendentes }) {
  const concluidas = total - pendentes
  const progresso = total === 0 ? 0 : Math.round((concluidas / total) * 100)

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant={pendentes > 0 ? 'warning' : 'success'}>{pendentes} pendentes</Badge>
        <Badge variant="success">{concluidas} concluídas</Badge>
        <Badge>{total} no total</Badge>
      </div>
      <div
        className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100"
        role="progressbar"
        aria-valuenow={progresso}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Progresso das tarefas"
      >
        <div className="h-full rounded-full bg-indigo-600 transition-all" style={{ width: `${progresso}%` }} />
      </div>
      <p className="mt-2 text-xs">{progresso}% concluído</p>
    </div>
  )
}

export default Resumo
