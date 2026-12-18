import clsx from 'clsx'

function Card({ titulo, descricao, imagem, categoria, rodape, className, children }) {
  return (
    <article
      className={clsx(
        'flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm',
        className,
      )}
    >
      {imagem && <img src={imagem} alt="" className="h-36 w-full bg-slate-100 object-cover" />}
      <div className="flex flex-1 flex-col gap-2 p-5">
        {categoria && <div>{categoria}</div>}
        {titulo && <h3 className="text-lg font-semibold text-slate-900">{titulo}</h3>}
        {descricao && <p className="text-sm leading-relaxed">{descricao}</p>}
        {children}
      </div>
      {rodape && <div className="border-t border-slate-100 px-5 py-3">{rodape}</div>}
    </article>
  )
}

export default Card
