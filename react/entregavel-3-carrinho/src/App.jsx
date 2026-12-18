import { useState } from 'react'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import Contador from './components/Contador/Contador'
import ProdutoCard from './components/Loja/ProdutoCard'
import Carrinho from './components/Loja/Carrinho'
import Checkout from './components/Loja/Checkout'
import { produtos } from './data/produtos'

function App() {
  const [carrinho, setCarrinho] = useState([])

  // Sempre devolvemos um array NOVO: o React compara a referência para saber que mudou.
  function adicionarItem(produto) {
    setCarrinho((atual) => {
      const existe = atual.some((item) => item.id === produto.id)
      if (!existe) {
        return [...atual, { ...produto, quantidade: 1 }]
      }
      return atual.map((item) =>
        item.id === produto.id ? { ...item, quantidade: item.quantidade + 1 } : item,
      )
    })
  }

  function diminuirItem(id) {
    setCarrinho((atual) =>
      atual
        .map((item) => (item.id === id ? { ...item, quantidade: item.quantidade - 1 } : item))
        .filter((item) => item.quantidade > 0),
    )
  }

  function removerItem(id) {
    setCarrinho((atual) => atual.filter((item) => item.id !== id))
  }

  function limparCarrinho() {
    setCarrinho([])
  }

  // Valor derivado: calculado a cada render, não precisa de outro useState.
  const total = carrinho.reduce((soma, item) => soma + item.preco * item.quantidade, 0)

  return (
    <>
      <Header
        titulo="Loja do Estudante"
        subtitulo="Carrinho de compras com useState: adicionar, remover, calcular o total e finalizar com validação."
      />

      <main className="mx-auto grid max-w-5xl gap-8 px-6 py-10 lg:grid-cols-[1fr_340px]">
        <div className="space-y-8">
          <section>
            <h2 className="mb-4 text-xl font-semibold text-slate-900">Produtos</h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {produtos.map((produto) => (
                <ProdutoCard key={produto.id} produto={produto} onAdicionar={adicionarItem} />
              ))}
            </div>
          </section>

          <Contador />
        </div>

        <aside className="space-y-6 lg:sticky lg:top-6 lg:self-start">
          <Carrinho
            itens={carrinho}
            total={total}
            onAdicionar={adicionarItem}
            onRemover={diminuirItem}
            onExcluir={removerItem}
          />
          <Checkout total={total} carrinhoVazio={carrinho.length === 0} onFinalizar={limparCarrinho} />
        </aside>
      </main>

      <Footer texto="Desenvolvimento de Interfaces Dinâmicas e Reativas" />
    </>
  )
}

export default App
