import './Header.css'

function Header({ titulo, subtitulo }) {
  return (
    <header className="header">
      <h1 className="header__titulo">{titulo}</h1>
      <p className="header__subtitulo">{subtitulo}</p>
    </header>
  )
}

export default Header
