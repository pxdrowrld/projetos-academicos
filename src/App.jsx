import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import Button from './components/ui/Button'
import Badge from './components/ui/Badge'
import Input from './components/ui/Input'
import Card from './components/ui/Card'
import Alert from './components/ui/Alert'

const cursos = [
  {
    id: 1,
    nivel: { texto: 'Iniciante', variant: 'success' },
    titulo: 'JSX e componentes',
    descricao: 'Como descrever a interface com funções que retornam JSX.',
    imagem: 'https://picsum.photos/seed/jsx/600/280',
  },
  {
    id: 2,
    nivel: { texto: 'Intermediário', variant: 'warning' },
    titulo: 'Props e variações',
    descricao: 'Um mesmo componente com aparências diferentes, controladas por props.',
    imagem: 'https://picsum.photos/seed/props/600/280',
  },
  {
    id: 3,
    nivel: { texto: 'Avançado', variant: 'danger' },
    titulo: 'Design System',
    descricao: 'Organizar cores, tamanhos e estados em uma biblioteca reutilizável.',
    imagem: 'https://picsum.photos/seed/design/600/280',
  },
]

function Secao({ titulo, descricao, children }) {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold text-slate-900">{titulo}</h2>
        {descricao && <p className="text-sm">{descricao}</p>}
      </div>
      {children}
    </section>
  )
}

function App() {
  return (
    <>
      <Header
        titulo="Biblioteca UI com Tailwind"
        subtitulo="Card, Button, Badge, Input e Alert estilizados com Tailwind CSS. Cada variação visual vem de uma prop."
      />

      <main className="mx-auto max-w-5xl space-y-12 px-6 py-10">
        <Secao titulo="Button" descricao="Props variant (primary, secondary, danger, ghost) e size (sm, md, lg).">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary">Salvar</Button>
            <Button variant="secondary">Cancelar</Button>
            <Button variant="danger">Excluir</Button>
            <Button variant="ghost">Ver mais</Button>
            <Button variant="primary" disabled>
              Desabilitado
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button size="sm">Pequeno</Button>
            <Button size="md">Médio</Button>
            <Button size="lg">Grande</Button>
          </div>
        </Secao>

        <Secao titulo="Badge" descricao="Prop variant: neutral, primary, success, warning, danger.">
          <div className="flex flex-wrap gap-2">
            <Badge>Rascunho</Badge>
            <Badge variant="primary">Novo</Badge>
            <Badge variant="success">Aprovado</Badge>
            <Badge variant="warning">Pendente</Badge>
            <Badge variant="danger">Atrasado</Badge>
          </div>
        </Secao>

        <Secao titulo="Input" descricao="Props label, hint e error. Com error, a borda e a mensagem ficam vermelhas.">
          <div className="grid gap-6 sm:grid-cols-2">
            <Input id="nome" label="Nome" placeholder="Seu nome completo" hint="Como aparece no certificado." />
            <Input
              id="email"
              type="email"
              label="E-mail"
              defaultValue="aluno@"
              error="Digite um e-mail válido."
            />
          </div>
        </Secao>

        <Secao titulo="Card" descricao="O Card da semana anterior, refatorado para usar só classes do Tailwind.">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cursos.map((curso) => (
              <Card
                key={curso.id}
                imagem={curso.imagem}
                categoria={<Badge variant={curso.nivel.variant}>{curso.nivel.texto}</Badge>}
                titulo={curso.titulo}
                descricao={curso.descricao}
                rodape={
                  <Button variant="secondary" size="sm" className="w-full">
                    Ver aula
                  </Button>
                }
              />
            ))}
          </div>
        </Secao>

        <Secao titulo="Alert" descricao="Prop variant: success, error e warning mudam fundo, borda e texto.">
          <div className="space-y-3">
            <Alert variant="success" titulo="Cadastro concluído">
              Seus dados foram salvos.
            </Alert>
            <Alert variant="error" titulo="Não foi possível enviar">
              Verifique sua conexão e tente de novo.
            </Alert>
            <Alert variant="warning" titulo="Prazo próximo">
              A entrega vence hoje às 23:59.
            </Alert>
          </div>
        </Secao>
      </main>

      <Footer texto="Desenvolvimento de Interfaces Dinâmicas e Reativas" />
    </>
  )
}

export default App
