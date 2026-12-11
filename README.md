# Entregável 5: React Router e SPA

Projeto da Semana 12 de **Desenvolvimento de Interfaces Dinâmicas e Reativas**. A "Estante" é uma aplicação de várias páginas feita com React Router: Home, Listagem de livros e Detalhes de cada livro. Tem uma NavBar fixa e responsiva com destaque no link ativo e um Layout padrão montado com `<Outlet />`. Tudo é estilizado com Tailwind.

## Como rodar

```bash
npm install
npm run dev
```

## Rotas

| URL | Página | O que mostra |
|---|---|---|
| `/` | `Home` | apresentação e atalhos |
| `/livros` | `Listagem` | cards com todos os livros |
| `/item/:id` | `Detalhes` | o livro com aquele id (rota dinâmica) |
| qualquer outra | `NaoEncontrada` | página 404 |

## Estrutura

```
src/
├── main.jsx                      # <BrowserRouter> envolvendo o App
├── App.jsx                       # <Routes> e <Route> (rotas aninhadas no Layout)
├── data/livros.js
├── pages/
│   ├── Home.jsx
│   ├── Listagem.jsx
│   ├── Detalhes.jsx              # useParams()
│   └── NaoEncontrada.jsx
└── components/
    ├── Layout/
    │   ├── Layout.jsx            # NavBar + <Outlet /> + Footer
    │   └── NavBar.jsx            # NavLink com classe de ativo, menu mobile
    ├── Footer/Footer.jsx
    └── ui/                       # Button, Badge, Input, Card, Alert (Tailwind)
```

## O que foi feito em cada parte

**Parte 1: exercício guiado.** Instalei o `react-router-dom` e envolvi o `App` com `<BrowserRouter>` no `main.jsx`. No `App.jsx`, o `<Routes>` reúne as rotas e cada `<Route>` liga um caminho (`path`) a uma página (`element`).

**Parte 2: mini projeto.** Criei as páginas `Home`, `Listagem` e `Detalhes`. As rotas ficam aninhadas dentro de uma rota sem `path` cujo `element` é o `Layout`. O `Layout` desenha a NavBar e o rodapé uma vez só, e o `<Outlet />` é o espaço onde aparece a página da rota atual. Assim não repito Header e Footer em cada página.

A NavBar é `fixed` no topo, com fundo translúcido. Em telas pequenas os links somem e aparece um botão de menu (com `aria-expanded`) que abre a lista na vertical. Os links usam `NavLink`, que passa `isActive` para a função de `className`:

```jsx
const classeDoLink = ({ isActive }) =>
  clsx('rounded-lg px-3 py-2', isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600')
```

O link "Início" tem a prop `end`. Sem ela, o `/` ficaria ativo em todas as páginas, porque toda URL começa com `/`.

**Parte 3: desafio.** A rota `item/:id` é dinâmica. Na página `Detalhes`, `const { id } = useParams()` pega o id da URL, mostra o valor na tela (`useParams() → id = "3"`) e procura o livro correspondente. O parâmetro sempre chega como texto, por isso a comparação usa `Number(id)`. Se o id não existir (ex.: `/item/99`), aparece um aviso em vez de quebrar a página.

## Parte 4: Reflexão

> Qual a diferença entre o roteamento tradicional do HTML (vários arquivos .html) e o roteamento de uma SPA (Single Page Application) com React Router?

No **roteamento tradicional**, cada página é um arquivo separado (`index.html`, `livros.html`, `detalhes.html`). Quando clico num `<a href="livros.html">`, o navegador faz uma nova requisição ao servidor, recebe um documento HTML inteiro, descarta a página atual e monta tudo do zero: HTML, CSS, JavaScript, cabeçalho e rodapé. Algumas consequências:

- a tela pisca e há uma espera a cada clique;
- todo o estado em memória se perde (o que estava digitado num campo, um carrinho guardado em variável, a posição de um player);
- partes comuns, como o menu, precisam ser repetidas em cada arquivo ou montadas pelo servidor.

Numa **SPA com React Router**, o servidor entrega **um único** `index.html` e o JavaScript da aplicação, uma vez só. Daí em diante, quem cuida da navegação é o próprio JavaScript no navegador:

1. O `<Link>`/`<NavLink>` gera um `<a>` de verdade, mas intercepta o clique e cancela o carregamento padrão.
2. O React Router atualiza a URL com a **History API** (`history.pushState`), sem pedir nada ao servidor. Por isso os botões voltar e avançar e os links compartilhados continuam funcionando.
3. O `<Routes>` vê a nova URL, escolhe a `<Route>` correspondente e o React troca só o componente que mudou. No meu projeto, a NavBar e o rodapé continuam montados e só o conteúdo do `<Outlet />` é trocado.

O resultado é uma navegação instantânea, sem piscar, que mantém o estado da aplicação e baixa menos dados, já que não se recarrega HTML, CSS e JS a cada clique. Também ganho rotas dinâmicas como `/item/:id`: uma única página de detalhes serve para qualquer livro, em vez de um arquivo `.html` para cada um.

Tem um custo. O primeiro carregamento é maior, porque o JavaScript precisa chegar antes de mostrar a página. Sem renderização no servidor, os buscadores podem ter mais dificuldade de indexar o conteúdo. E, ao publicar, o servidor precisa ser configurado para devolver o `index.html` em qualquer rota. Sem isso, abrir `/livros` direto pela barra de endereço dá erro 404 no servidor.
