import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import Card from './components/Card/Card'
import Lista from './components/Lista/Lista'

const cursos = [
  {
    id: 1,
    categoria: 'Fundamentos',
    titulo: 'JSX',
    descricao: 'Sintaxe que mistura HTML e JavaScript para descrever a interface.',
    imagem: 'https://picsum.photos/seed/jsx/600/280',
  },
  {
    id: 2,
    categoria: 'Fundamentos',
    titulo: 'Componentes',
    descricao: 'Funções que retornam JSX e podem ser reutilizadas em toda a aplicação.',
    imagem: 'https://picsum.photos/seed/componentes/600/280',
  },
  {
    id: 3,
    categoria: 'Dados',
    titulo: 'Props',
    descricao: 'Dados que o componente pai envia para o filho, como argumentos de uma função.',
    imagem: 'https://picsum.photos/seed/props/600/280',
  },
]

const proximosPassos = [
  'Estado com useState',
  'Eventos e formulários',
  'Efeitos com useEffect',
  'Estilização com Tailwind CSS',
]

function App() {
  return (
    <>
      <Header
        titulo="Primeira aplicação React"
        subtitulo="Conceitos iniciais de JSX e componentização, cada um em seu próprio componente."
      />

      <main className="conteudo">
        <div className="grade">
          {cursos.map((curso) => (
            <Card
              key={curso.id}
              categoria={curso.categoria}
              titulo={curso.titulo}
              descricao={curso.descricao}
              imagem={curso.imagem}
            />
          ))}
        </div>

        <Lista titulo="Próximos passos" itens={proximosPassos} />
      </main>

      <Footer texto="Desenvolvimento de Interfaces Dinâmicas e Reativas" />
    </>
  )
}

export default App
