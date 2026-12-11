import './Card.css'

function Card({ titulo, descricao, imagem, categoria }) {
  return (
    <article className="card">
      <img className="card__imagem" src={imagem} alt="" />
      <div className="card__corpo">
        <span className="card__categoria">{categoria}</span>
        <h2 className="card__titulo">{titulo}</h2>
        <p className="card__descricao">{descricao}</p>
      </div>
    </article>
  )
}

export default Card
