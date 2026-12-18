# Entregável 4: Lifting State Up e useEffect

Projeto da Semana 11 de **Desenvolvimento de Interfaces Dinâmicas e Reativas**. É um gerenciador de tarefas em que vários componentes compartilham o mesmo estado, que fica no componente pai (`App`). Dois `useEffect` mantêm o React sincronizado com o navegador: um atualiza o título da aba e o outro roda um cronômetro.

## Como rodar

```bash
npm install
npm run dev
```

## Estrutura

```
src/
├── App.jsx                         # dono do estado `tarefas` + useEffect do título da aba
└── components/
    ├── Tarefas/
    │   ├── Formulario.jsx          # Filho 1: recebe onAdicionar por props
    │   ├── Lista.jsx               # Filho 2: recebe o array tarefas por props
    │   └── Resumo.jsx              # irmão que também lê as tarefas (pendentes, progresso)
    ├── Cronometro/Cronometro.jsx   # useEffect + setInterval com cleanup
    └── ui/                         # Button, Badge, Input, Card, Alert (Tailwind)
```

## O que foi feito em cada parte

**Parte 1: exercício guiado (refatoração).** Na primeira versão, a lista de tarefas ficava dentro do formulário:

```jsx
// ANTES: o estado morava no filho
function Formulario() {
  const [tarefas, setTarefas] = useState([])
  // ...só o Formulario enxergava as tarefas
}
```

Desse jeito, a `Lista` e o `Resumo`, que são irmãos do formulário, não tinham como ver as tarefas. Então subi o estado para o pai comum, o `App`, e passei para baixo por props:

```jsx
// DEPOIS: o estado mora no pai e desce por props
function App() {
  const [tarefas, setTarefas] = useState(tarefasIniciais)
  return (
    <>
      <Formulario onAdicionar={adicionarTarefa} />
      <Lista tarefas={tarefas} onAlternar={alternarTarefa} onRemover={removerTarefa} />
      <Resumo total={tarefas.length} pendentes={pendentes} />
    </>
  )
}
```

O `Formulario` guarda só o texto que está sendo digitado, porque ninguém mais precisa dele.

**Parte 2: mini projeto.** O `App` tem o estado e as funções `adicionarTarefa`, `alternarTarefa` e `removerTarefa`, todas imutáveis (spread, `map` e `filter`). O `Formulario` recebe `onAdicionar` e a chama no submit. A `Lista` recebe o array e mostra cada tarefa com checkbox e botão de remover. Um `useEffect` com `[pendentes]` como dependência atualiza `document.title`, e a aba mostra, por exemplo, "2 tarefas pendentes · Tarefas".

**Parte 3: desafio.** O `Cronometro` cria um `setInterval` dentro de um `useEffect` com array de dependências vazio, para o timer ser montado uma vez só. A função de retorno chama `clearInterval(id)`: quando o componente sai da tela, o timer é desligado e não sobra nada rodando em segundo plano. Também usei `setSegundos((atual) => atual + 1)`, porque o intervalo é criado uma vez só e enxergaria sempre o valor inicial se eu usasse `segundos + 1` direto.

## Parte 4: Reflexão

> O que acontece se omitirmos o array de dependências do `useEffect`? Como funciona o fluxo de dados no lifting state up?

**Sem o array de dependências**, o efeito roda **depois de toda renderização** do componente, não importa o que causou a renderização. Os três jeitos de escrever:

| Forma | Quando o efeito roda |
|---|---|
| `useEffect(fn)` | depois de todo render |
| `useEffect(fn, [])` | só depois do primeiro render (montagem) |
| `useEffect(fn, [a, b])` | no primeiro render e sempre que `a` ou `b` mudar |

Esquecer o array pode sair caro. No meu cronômetro, por exemplo: o `setSegundos` causa um render a cada segundo, e sem o `[]` o efeito criaria um intervalo novo a cada render. O cleanup até apagaria o anterior, mas o timer seria recriado sem parar. Se o efeito ainda atualizasse um estado que não muda sozinho para o mesmo valor, ou fizesse uma chamada de API e salvasse o resultado no estado, cairia num **loop infinito**: o efeito altera o estado, isso causa um render, o render roda o efeito de novo, e assim por diante. O array diz ao React de quais valores o efeito depende, para ele rodar só quando for preciso.

**No lifting state up**, o estado fica no **ancestral comum mais próximo** dos componentes que precisam dele. O fluxo tem duas direções, mas cada uma com um papel:

1. **Dados descem.** O `App` passa `tarefas` (ou valores derivados, como `pendentes`) para os filhos por props. Os filhos só leem esses dados e não podem alterá-los.
2. **Eventos sobem.** O `App` também passa funções (`onAdicionar`, `onAlternar`, `onRemover`). Quando o usuário faz algo, o filho chama essa função e avisa o pai.
3. **O pai atualiza o estado** com `setTarefas`, o React renderiza o `App` de novo e os novos dados descem para **todos** os filhos ao mesmo tempo.

Assim existe uma única fonte da verdade. A `Lista`, o `Resumo` e o título da aba nunca ficam fora de sincronia, porque todos leem o mesmo estado. O fluxo é sempre de mão única (de cima para baixo), e por isso dá para seguir o caminho de qualquer mudança.
