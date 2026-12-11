import './Lista.css'

function Lista({ titulo, itens }) {
  return (
    <section className="lista">
      <h2 className="lista__titulo">{titulo}</h2>
      <ul className="lista__itens">
        {itens.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  )
}

export default Lista
