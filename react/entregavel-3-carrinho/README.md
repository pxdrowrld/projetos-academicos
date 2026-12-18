# Entregável 3: Interatividade e useState

Projeto da Semana 10 de **Desenvolvimento de Interfaces Dinâmicas e Reativas**. É uma loja simples com carrinho de compras: dá para adicionar e remover produtos, ver o total e finalizar a compra num checkout com validação. Tudo é estilizado com Tailwind, reaproveitando a biblioteca de componentes da semana anterior.

## Como rodar

```bash
npm install
npm run dev
```

## Estrutura

```
src/
├── App.jsx                     # guarda o estado do carrinho e as funções que o alteram
├── data/produtos.js            # lista de produtos e formatação em R$
└── components/
    ├── Contador/Contador.jsx   # Parte 1: contador com useState
    ├── Loja/
    │   ├── ProdutoCard.jsx     # card do produto com feedback no botão
    │   ├── Carrinho.jsx        # itens, quantidades, remover e total
    │   └── Checkout.jsx        # Parte 3: formulário com validação do nome
    └── ui/                     # Button, Badge, Input, Card, Alert (Tailwind)
```

## O que foi feito em cada parte

**Parte 1: exercício guiado.** O `Contador` usa `const [contagem, setContagem] = useState(0)`. Cada clique chama `setContagem`, o React executa o componente de novo (re-renderiza) e a tela mostra o novo valor. Usei a forma com função (`setContagem((valor) => valor + 1)`), que sempre parte do valor mais recente.

**Parte 2: mini projeto.** O estado `carrinho` fica no `App`. As funções nunca alteram o array existente, sempre criam um novo:

```js
// adicionar um produto que ainda não está no carrinho
return [...atual, { ...produto, quantidade: 1 }]

// aumentar a quantidade de um que já está
return atual.map((item) =>
  item.id === produto.id ? { ...item, quantidade: item.quantidade + 1 } : item,
)

// remover
return atual.filter((item) => item.id !== id)
```

O total é calculado com `reduce` a cada renderização. Ele não fica num `useState` separado porque sai direto do carrinho, e guardar duas vezes a mesma informação abre espaço para uma ficar diferente da outra. Ao clicar em **Adicionar**, o botão fica verde e mostra "✓ Adicionado" por pouco mais de um segundo, depois volta ao normal.

**Parte 3: desafio.** No `Checkout`, se o nome estiver vazio (ou só com espaços) ao enviar, o `Input` recebe a prop `error`: a borda fica vermelha (`border-red-500`) e aparece a mensagem em `text-red-600`. O erro some assim que a pessoa começa a digitar. Com o nome preenchido, aparece um `Alert` de sucesso e o carrinho é esvaziado.

## Parte 4: Reflexão

> Por que não devemos mutar o estado diretamente (ex: `carrinho.push(item)`) e qual a importância do spread operator (`[...carrinho, item]`) no React?

O React decide se precisa renderizar de novo comparando o estado antigo com o novo pela **referência**, com `Object.is`. Ele não olha item por item dentro do array, só verifica se é o mesmo array na memória.

Com `carrinho.push(item)`, o array muda por dentro, mas continua sendo o mesmo objeto. Se depois eu chamar `setCarrinho(carrinho)`, o React compara, vê que a referência é igual e conclui que nada mudou. A tela não atualiza, mesmo com o item lá dentro. E se eu fizer o `push` sem chamar o `set`, pior ainda: o dado muda escondido, e a mudança só aparece quando outra coisa provocar um re-render, o que gera bugs difíceis de achar.

Mutar o estado traz outros problemas:

- **Valores antigos são alterados.** Funções e efeitos que guardaram o estado de um render anterior passam a ver dados diferentes do que viram naquele momento.
- **Otimizações quebram.** `React.memo`, `useMemo` e as dependências do `useEffect` também comparam por referência, então deixam de perceber a mudança.
- **Fica mais difícil depurar.** Sem cópias, não existe um "antes" e um "depois" para comparar.

O **spread operator** resolve isso criando um array (ou objeto) **novo** com os valores do anterior mais a alteração. `[...carrinho, item]` copia os itens atuais para um array novo e coloca o item no final. A referência muda, o React percebe a diferença e renderiza de novo. A mesma ideia vale para objetos: `{ ...item, quantidade: item.quantidade + 1 }` cria um item novo em vez de alterar o antigo. Junto com `map` e `filter`, que também devolvem arrays novos, o spread é a forma padrão de atualizar estado de maneira imutável no React.
