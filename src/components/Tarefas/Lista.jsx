import clsx from 'clsx'
import Button from '../ui/Button'

// Recebe o array por props (dados descem) e avisa o pai pelos callbacks (eventos sobem).
function Lista({ tarefas, onAlternar, onRemover }) {
  if (tarefas.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-slate-300 p-6 text-center text-sm">
        Nenhuma tarefa por aqui. Adicione a primeira acima.
      </p>
    )
  }

  return (
    <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white shadow-sm">
      {tarefas.map((tarefa) => (
        <li key={tarefa.id} className="flex items-center gap-3 px-4 py-3">
          <input
            id={`tarefa-${tarefa.id}`}
            type="checkbox"
            checked={tarefa.concluida}
            onChange={() => onAlternar(tarefa.id)}
            className="h-5 w-5 rounded border-slate-300 accent-indigo-600"
          />
          <label
            htmlFor={`tarefa-${tarefa.id}`}
            className={clsx(
              'flex-1 cursor-pointer text-sm',
              tarefa.concluida ? 'text-slate-500 line-through' : 'text-slate-900',
            )}
          >
            {tarefa.titulo}
          </label>
          <Button
            size="sm"
            variant="ghost"
            className="text-red-600 hover:bg-red-50"
            onClick={() => onRemover(tarefa.id)}
            aria-label={`Remover ${tarefa.titulo}`}
          >
            Remover
          </Button>
        </li>
      ))}
    </ul>
  )
}

export default Lista
