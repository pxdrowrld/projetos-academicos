function Header({ titulo, subtitulo }) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-5xl px-6 py-10">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{titulo}</h1>
        {subtitulo && <p className="mt-2 max-w-prose">{subtitulo}</p>}
      </div>
    </header>
  )
}

export default Header
