import { Link, useParams } from 'react-router-dom'
import Badge from '../components/ui/Badge'
import Alert from '../components/ui/Alert'
import { livros, capaDoLivro } from '../data/livros'

function Detalhes() {
  // useParams lê os parâmetros da URL. Em /item/3, id vale "3" (sempre string).
  const { id } = useParams()
  const livro = livros.find((item) => item.id === Number(id))

  return (
    <section>
      <Link to="/livros" className="text-sm font-medium text-indigo-700 hover:underline">
        ← Voltar para a lista
      </Link>

      <p className="mt-4 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-3 py-1.5 font-mono text-sm text-white">
        useParams() → id = "{id}"
      </p>

      {livro ? (
        <article className="mt-6 grid gap-8 md:grid-cols-[minmax(0,320px)_1fr]">
          <img
            src={capaDoLivro(livro.id)}
            alt=""
            width="600"
            height="360"
            className="aspect-[5/3] w-full rounded-xl bg-slate-100 object-cover shadow-sm md:aspect-[3/4]"
          />
          <div>
            <Badge variant="primary">{livro.genero}</Badge>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{livro.titulo}</h1>
            <p className="mt-1 text-lg">
              {livro.autor} · {livro.ano}
            </p>
            <p className="mt-6 max-w-prose leading-relaxed">{livro.descricao}</p>
          </div>
        </article>
      ) : (
        <Alert variant="warning" titulo="Livro não encontrado" className="mt-6">
          Não existe livro com o id "{id}". Volte para a lista e escolha outro.
        </Alert>
      )}
    </section>
  )
}

export default Detalhes
