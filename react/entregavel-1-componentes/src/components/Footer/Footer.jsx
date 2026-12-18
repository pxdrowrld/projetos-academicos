import './Footer.css'

function Footer({ texto }) {
  const ano = new Date().getFullYear()

  return (
    <footer className="footer">
      <p>
        {texto} · {ano}
      </p>
    </footer>
  )
}

export default Footer
