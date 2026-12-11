import { useState } from 'react'
import Input from '../ui/Input'
import Button from '../ui/Button'

// O texto digitado é estado local: só o formulário precisa dele.
// A lista de tarefas NÃO fica aqui: o pai (App) é o dono e passa a função onAdicionar.
function Formulario({ onAdicionar }) {
  const [texto, setTexto] = useState('')
  const [erro, setErro] = useState('')

  function handleSubmit(evento) {
    evento.preventDefault()
    const titulo = texto.trim()

    if (titulo === '') {
      setErro('Escreva a tarefa antes de adicionar.')
      return
    }

    onAdicionar(titulo) // evento sobe para o pai
    setTexto('')
    setErro('')
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3 sm:flex-row sm:items-start">
      <Input
        id="nova-tarefa"
        label="Nova tarefa"
        placeholder="Ex.: Revisar useEffect"
        value={texto}
        onChange={(evento) => {
          setTexto(evento.target.value)
          if (erro) setErro('')
        }}
        error={erro}
        className="flex-1"
      />
      <Button type="submit" className="sm:mt-7">
        Adicionar
      </Button>
    </form>
  )
}

export default Formulario
