function Lista({ titulo, itens }) {
  return (
    <section>
      {titulo && <h2 className="mb-3 text-lg font-semibold text-slate-900">{titulo}</h2>}
      <ul className="list-disc space-y-1 pl-5">
        {itens.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  )
}

export default Lista
