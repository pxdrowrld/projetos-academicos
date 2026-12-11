import { Link } from 'react-router-dom'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import { livros, capaDoLivro } from '../data/livros'

function Listagem() {
  return (
    <section>
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Livros</h1>
      <p className="mt-2">Clique em um livro para abrir a página de detalhes.</p>

      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {livros.map((livro) => (
          <li key={livro.id}>
            <Link
              to={`/item/${livro.id}`}
              className="block h-full rounded-xl transition-transform hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <Card
                className="h-full"
                imagem={capaDoLivro(livro.id)}
                categoria={<Badge variant="primary">{livro.genero}</Badge>}
                titulo={livro.titulo}
                descricao={`${livro.autor} · ${livro.ano}`}
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Listagem
