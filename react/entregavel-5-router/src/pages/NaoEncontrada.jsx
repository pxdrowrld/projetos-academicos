import { Link } from 'react-router-dom'

function NaoEncontrada() {
  return (
    <section className="py-16 text-center">
      <p className="text-sm font-semibold text-indigo-600">Erro 404</p>
      <h1 className="mt-2 text-3xl font-bold text-slate-900">Página não encontrada</h1>
      <Link to="/" className="mt-6 inline-block font-medium text-indigo-700 hover:underline">
        Voltar para o início
      </Link>
    </section>
  )
}

export default NaoEncontrada
