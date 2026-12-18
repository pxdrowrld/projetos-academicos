import { useState } from 'react'
import Input from '../ui/Input'
import Button from '../ui/Button'
import Alert from '../ui/Alert'
import { formatarPreco } from '../../data/produtos'

function Checkout({ total, carrinhoVazio, onFinalizar }) {
  const [nome, setNome] = useState('')
  const [erro, setErro] = useState('')
  const [pedido, setPedido] = useState(null)

  function handleSubmit(evento) {
    evento.preventDefault()

    if (nome.trim() === '') {
      setErro('Informe seu nome para finalizar a compra.')
      return
    }

    setPedido({ nome: nome.trim(), total })
    setErro('')
    setNome('')
    onFinalizar()
  }

  function handleChange(evento) {
    setNome(evento.target.value)
    if (erro) setErro('')
  }

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Checkout</h2>

      {pedido && (
        <Alert variant="success" titulo="Pedido confirmado" className="mt-4">
          Obrigado, {pedido.nome}! Total pago: {formatarPreco(pedido.total)}.
        </Alert>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-4">
        <Input
          id="nome"
          label="Nome completo"
          placeholder="Como devemos te chamar?"
          value={nome}
          onChange={handleChange}
          error={erro}
          autoComplete="name"
        />
        <Button type="submit" className="w-full" disabled={carrinhoVazio}>
          Finalizar compra · {formatarPreco(total)}
        </Button>
        {carrinhoVazio && !pedido && (
          <p className="text-center text-xs">Adicione pelo menos um produto para finalizar.</p>
        )}
      </form>
    </section>
  )
}

export default Checkout
