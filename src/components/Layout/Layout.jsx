import { Outlet } from 'react-router-dom'
import NavBar from './NavBar'
import Footer from '../Footer/Footer'

function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <NavBar />
      {/* pt-24 compensa a altura da NavBar fixa */}
      <main className="mx-auto w-full max-w-5xl flex-1 px-6 pb-10 pt-24">
        <Outlet />
      </main>
      <Footer texto="Desenvolvimento de Interfaces Dinâmicas e Reativas" />
    </div>
  )
}

export default Layout
