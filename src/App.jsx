import { useEffect, useState } from 'react'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import Formulario from './components/Tarefas/Formulario'
import Lista from './components/Tarefas/Lista'
import Resumo from './components/Tarefas/Resumo'
import Cronometro from './components/Cronometro/Cronometro'

const tarefasIniciais = [
  { id: 1, titulo: 'Ler a aula sobre lifting state up', concluida: true },
  { id: 2, titulo: 'Fazer o gerenciador de tarefas', concluida: false },
  { id: 3, titulo: 'Responder a reflexão no README', concluida: false },
]

function App() {
  // Estado "levantado": o App é o dono da lista e repassa para os filhos.
  const [tarefas, setTarefas] = useState(tarefasIniciais)

  function adicionarTarefa(titulo) {
    const nova = { id: crypto.randomUUID(), titulo, concluida: false }
    setTarefas((atual) => [...atual, nova])
  }

  function alternarTarefa(id) {
    setTarefas((atual) =>
      atual.map((tarefa) => (tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa)),
    )
  }

  function removerTarefa(id) {
    setTarefas((atual) => atual.filter((tarefa) => tarefa.id !== id))
  }

  const pendentes = tarefas.filter((tarefa) => !tarefa.concluida).length

  // Sincroniza o título da aba (sistema externo ao React) com o estado.
  useEffect(() => {
    const textoTarefa = pendentes === 1 ? 'tarefa pendente' : 'tarefas pendentes'
    document.title = pendentes === 0 ? 'Tudo em dia! · Tarefas' : `${pendentes} ${textoTarefa} · Tarefas`
  }, [pendentes])

  return (
    <>
      <Header
        titulo="Gerenciador de Tarefas"
        subtitulo="O App guarda as tarefas e as passa por props. O Formulário e a Lista avisam o App quando algo muda."
      />

      <main className="mx-auto grid max-w-5xl gap-8 px-6 py-10 lg:grid-cols-[1fr_280px]">
        <div className="space-y-6">
          <Formulario onAdicionar={adicionarTarefa} />
          <Lista tarefas={tarefas} onAlternar={alternarTarefa} onRemover={removerTarefa} />
        </div>

        <aside className="space-y-6">
          <Resumo total={tarefas.length} pendentes={pendentes} />
          <Cronometro />
        </aside>
      </main>

      <Footer texto="Desenvolvimento de Interfaces Dinâmicas e Reativas" />
    </>
  )
}

export default App
