import { Link } from 'react-router-dom'
import { classesDoBotao } from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import { livros } from '../data/livros'

function Home() {
  return (
    <section className="grid items-center gap-10 py-6 md:grid-cols-[1.2fr_1fr]">
      <div>
        <Badge variant="primary">Single Page Application</Badge>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Sua estante de leitura, sem recarregar a página.
        </h1>
        <p className="mt-4 max-w-prose text-lg">
          Navegue entre o início, a lista de livros e os detalhes de cada um. Quem troca o conteúdo é o
          React Router, sem pedir uma página nova ao servidor.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/livros" className={classesDoBotao({ size: 'lg' })}>
            Ver os {livros.length} livros
          </Link>
          <Link to="/item/2" className={classesDoBotao({ size: 'lg', variant: 'secondary' })}>
            Abrir um livro
          </Link>
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-4">
        {[
          ['3', 'rotas principais'],
          ['1', 'rota dinâmica /item/:id'],
          ['0', 'recarregamentos'],
          [String(livros.length), 'livros na estante'],
        ].map(([valor, rotulo]) => (
          <div key={rotulo} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <dt className="text-sm">{rotulo}</dt>
            <dd className="mt-1 text-3xl font-bold text-slate-900">{valor}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export default Home
