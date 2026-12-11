# Entregável 6: Consumo de API Pública

Projeto da Semana 13 de **Desenvolvimento de Interfaces Dinâmicas e Reativas**. É uma Pokédex que consome a [PokeAPI](https://pokeapi.co/), uma API pública e gratuita que não pede chave. A interface trata todos os estados de uma requisição: carregando, erro de conexão, sucesso e Pokémon não encontrado (404). Os dados aparecem em cards estilizados com Tailwind.

## Como rodar

```bash
npm install
npm run dev
```

Experimente buscar `pikachu`, `25`, `gengar`, e também um nome que não existe, como `digimon`, para ver a tela de "não encontrado". Para ver o estado de erro, desligue a internet (ou use o modo *Offline* do DevTools) e busque de novo.

## Estrutura

```
src/
├── App.jsx                        # formulário de busca e controle dos estados
├── services/pokeapi.js            # fetch + response.ok + erro próprio para 404
└── components/
    ├── Pokemon/
    │   ├── Destaques.jsx          # Parte 1: async/await dentro de useEffect
    │   ├── PokemonCard.jsx        # card com imagem, tipos e status
    │   └── Estados.jsx            # Carregando (spinner), ErroConexao, NaoEncontrado
    └── ui/                        # Button, Badge, Input, Card, Alert (Tailwind)
```

## O que foi feito em cada parte

**Parte 1: exercício guiado.** O componente `Destaques` tem uma função `async function carregarDestaques()` declarada **dentro** do `useEffect` e chamada logo em seguida. O callback do `useEffect` não pode ser `async`, porque ele precisa devolver a função de cleanup e não uma Promise. Ela busca quatro Pokémon em paralelo com `Promise.all` assim que a página abre. O cleanup chama `controle.abort()` (AbortController) para cancelar a requisição se o componente sair da tela antes da resposta.

**Parte 2: mini projeto.** O formulário de busca guarda o texto com `useState`. Como a busca é disparada por um clique, a chamada à API fica na função de submit (`handleSubmit`), e não num `useEffect`. Um estado `status` controla o que aparece na tela:

| `status` | O que aparece |
|---|---|
| `ocioso` | texto de instrução |
| `carregando` | spinner animado e o botão "Buscando..." desabilitado |
| `erro` | `Alert` vermelho com a mensagem e um botão "Tentar de novo" |
| `sucesso` | `PokemonCard` com imagem, tipos, altura, peso, status e habilidades |

Usar um único `status`, em vez de vários booleanos (`isLoading`, `hasError`...), evita combinações impossíveis, como "carregando" e "erro" ao mesmo tempo.

**Parte 3: desafio.** Quando a API responde **404**, o serviço lança um erro próprio (`PokemonNaoEncontradoError`). O `App` reconhece esse erro e muda para o status `nao-encontrado`, que mostra uma tela amigável com dicas e o botão **Limpar busca**. Esse botão zera o campo, o resultado e as mensagens, e volta tudo ao estado inicial.

## Parte 4: Reflexão

> Por que o `useEffect` é o local ideal para chamadas de API? Como o `try/catch` e o `response.ok` nos ajudam a lidar com erros de rede e erros HTTP?

**Por que o `useEffect`.** Um componente React deve ser uma função "pura" durante a renderização: recebe props e estado e devolve JSX, sem mexer no mundo lá fora. Uma chamada de API é um **efeito colateral**, porque conversa com um sistema externo e leva um tempo indeterminado. Se eu chamasse `fetch` direto no corpo do componente e salvasse o resultado com `setState`, isso causaria um novo render, que chamaria o `fetch` de novo, e assim sem parar: um loop infinito de requisições. O `useEffect` roda **depois** que a tela foi desenhada e só quando as dependências mudam (com `[]`, uma vez ao montar). Por isso é o lugar certo para buscar dados que a tela precisa assim que aparece. Ele ainda oferece o **cleanup**, que uso para cancelar a requisição com `AbortController` se o usuário sair antes da resposta. Isso evita atualizar o estado de um componente que já não existe e evita que uma resposta antiga sobrescreva uma mais nova.

Vale uma ressalva, que a própria dica do enunciado faz: quando a busca nasce de uma **ação do usuário** (o submit do formulário), a chamada vai direto no manipulador do evento. O `useEffect` é para sincronizar com algo externo quando a tela aparece ou um valor muda, não para reagir a cliques.

**`try/catch` e `response.ok`.** Eles cuidam de dois tipos de erro diferentes:

1. **Erro de rede.** Não houve resposta: sem internet, DNS fora do ar, servidor inacessível, CORS. Nesse caso a Promise do `fetch` é **rejeitada** (com um `TypeError`), e o `try/catch` em volta do `await` captura essa rejeição. Sem ele, o erro estouraria sem tratamento, e a tela ficaria presa no "carregando" para sempre.
2. **Erro HTTP.** O servidor respondeu, mas com um status de falha (404, 500...). Aqui está a pegadinha: o `fetch` **não rejeita** nesses casos. Para ele, receber um 404 é uma resposta bem-sucedida. É por isso que preciso conferir `response.ok`, que só é `true` para status entre 200 e 299. No serviço, faço:

```js
if (resposta.status === 404) throw new PokemonNaoEncontradoError(termo)
if (!resposta.ok) throw new Error(`A API respondeu com erro ${resposta.status}.`)
```

Ao transformar o erro HTTP em `throw`, os dois tipos de falha caem no mesmo `catch`. Lá dentro eu decido o que mostrar: tela de "não encontrado" para o 404, ou alerta de erro com "Tentar de novo" para falta de conexão e erros do servidor. Sem o `response.ok`, um 404 seguiria adiante, o `response.json()` traria um corpo inesperado e o app quebraria mais à frente, com um erro bem mais difícil de entender.
