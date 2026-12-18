import { useState } from 'react'
import Button from '../ui/Button'

function Contador() {
  // useState devolve [valorAtual, funcaoAtualizadora].
  // Cada chamada de setContagem faz o React executar esta função de novo (re-render).
  const [contagem, setContagem] = useState(0)

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Contador</h2>
      <p className="mt-1 text-sm">
        Cada clique chama <code className="rounded bg-slate-100 px-1">setContagem</code>, o React
        renderiza o componente de novo e o número na tela muda.
      </p>

      <p className="my-4 text-5xl font-bold tabular-nums text-slate-900" aria-live="polite">
        {contagem}
      </p>

      <div className="flex flex-wrap gap-2">
        <Button variant="secondary" onClick={() => setContagem((valor) => valor - 1)}>
          − 1
        </Button>
        <Button onClick={() => setContagem((valor) => valor + 1)}>+ 1</Button>
        <Button variant="ghost" onClick={() => setContagem(0)}>
          Zerar
        </Button>
      </div>
    </section>
  )
}

export default Contador
