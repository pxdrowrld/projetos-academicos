import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import clsx from 'clsx'

const links = [
  { para: '/', texto: 'Início', fim: true },
  { para: '/livros', texto: 'Livros' },
  { para: '/item/1', texto: 'Destaque' },
]

// NavLink entrega isActive: usamos para pintar o link da rota atual.
const classeDoLink = ({ isActive }) =>
  clsx(
    'block rounded-lg px-3 py-2 text-sm font-medium transition-colors',
    isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
  )

function NavBar() {
  const [menuAberto, setMenuAberto] = useState(false)
  const fecharMenu = () => setMenuAberto(false)

  return (
    <header className="fixed inset-x-0 top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav aria-label="Principal" className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <Link to="/" onClick={fecharMenu} className="text-lg font-bold tracking-tight text-slate-900">
          Estante<span className="text-indigo-600">.</span>
        </Link>

        <button
          type="button"
          className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 sm:hidden"
          aria-expanded={menuAberto}
          aria-controls="menu-principal"
          onClick={() => setMenuAberto((aberto) => !aberto)}
        >
          <span className="sr-only">{menuAberto ? 'Fechar menu' : 'Abrir menu'}</span>
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
            {menuAberto ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>

        <ul className="hidden gap-1 sm:flex">
          {links.map((link) => (
            <li key={link.para}>
              <NavLink to={link.para} end={link.fim} className={classeDoLink}>
                {link.texto}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {menuAberto && (
        <ul id="menu-principal" className="space-y-1 border-t border-slate-200 bg-white px-6 py-3 sm:hidden">
          {links.map((link) => (
            <li key={link.para}>
              <NavLink to={link.para} end={link.fim} className={classeDoLink} onClick={fecharMenu}>
                {link.texto}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}

export default NavBar
