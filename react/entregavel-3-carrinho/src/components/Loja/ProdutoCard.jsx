import { useEffect, useState } from 'react'
import Card from '../ui/Card'
import Button from '../ui/Button'
import { formatarPreco } from '../../data/produtos'

const TEMPO_FEEDBACK_MS = 1200

function ProdutoCard({ produto, onAdicionar }) {
  const [adicionado, setAdicionado] = useState(false)

  // Depois de um tempo, o botão volta ao normal. O cleanup cancela o timer
  // se o usuário clicar de novo antes de ele terminar.
  useEffect(() => {
    if (!adicionado) return undefined
    const timer = setTimeout(() => setAdicionado(false), TEMPO_FEEDBACK_MS)
    return () => clearTimeout(timer)
  }, [adicionado])

  function handleClick() {
    onAdicionar(produto)
    setAdicionado(true)
  }

  return (
    <Card
      imagem={produto.imagem}
      titulo={produto.nome}
      descricao={produto.descricao}
      rodape={
        <div className="flex items-center justify-between gap-3">
          <span className="font-semibold text-slate-900">{formatarPreco(produto.preco)}</span>
          <Button
            size="sm"
            variant={adicionado ? 'success' : 'primary'}
            onClick={handleClick}
            aria-live="polite"
          >
            {adicionado ? '✓ Adicionado' : 'Adicionar'}
          </Button>
        </div>
      }
    />
  )
}

export default ProdutoCard
