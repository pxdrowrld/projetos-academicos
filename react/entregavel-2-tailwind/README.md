# Entregável 2: Design System com Tailwind

Projeto da Semana 09 de **Desenvolvimento de Interfaces Dinâmicas e Reativas**. Continua o projeto da semana anterior, agora com uma pequena biblioteca de componentes (Card, Button, Badge, Input e Alert) estilizada só com Tailwind CSS. As variações visuais vêm de props.

## Como rodar

```bash
npm install
npm run dev
```

## Estrutura

```
src/
├── App.jsx                  # página que mostra todos os componentes e suas variações
├── index.css                # diretivas @tailwind (importado no main.jsx)
└── components/
    ├── Header/Header.jsx
    ├── Footer/Footer.jsx
    ├── Lista/Lista.jsx
    └── ui/
        ├── Button.jsx       # variant: primary | secondary | danger | ghost, size: sm | md | lg
        ├── Badge.jsx        # variant: neutral | primary | success | warning | danger
        ├── Input.jsx        # label, hint, error (borda e mensagem vermelhas)
        ├── Card.jsx         # imagem, categoria, titulo, descricao, rodape
        └── Alert.jsx        # variant: success | error | warning (e info)
```

## O que foi feito em cada parte

**Parte 1: exercício guiado.** Instalei o Tailwind CSS (v3) com PostCSS e Autoprefixer e gerei os arquivos de configuração com `npx tailwindcss init -p`. No `tailwind.config.js`, a diretiva `content` aponta para `./index.html` e `./src/**/*.{js,jsx}`, para o Tailwind encontrar as classes usadas nos componentes. O `index.css` tem as diretivas `@tailwind base`, `@tailwind components` e `@tailwind utilities` e é importado no `main.jsx`.

**Parte 2: mini projeto.** Criei `Button`, `Badge` e `Input`. Cada um tem um objeto que liga o nome da variante às classes dela, por exemplo:

```jsx
const variantes = {
  primary: 'bg-indigo-600 text-white hover:bg-indigo-700',
  danger: 'bg-red-600 text-white hover:bg-red-700',
}

<Button variant="danger">Excluir</Button>
```

As classes são juntadas com a biblioteca `clsx`. Preferi esse mapa em vez de montar a classe com template literal (`bg-${cor}-500`) porque o Tailwind procura as classes como texto completo dentro dos arquivos. Uma classe montada em tempo de execução não aparece escrita em lugar nenhum e acaba ficando fora do CSS final. O `Card` da semana anterior foi refatorado: saiu o `Card.css` e entraram as classes do Tailwind, e ele ganhou as props `rodape` e `children`.

**Parte 3: desafio.** O componente `Alert` recebe `variant="success"`, `"error"` ou `"warning"` e troca a cor de fundo, da borda e do texto. Os alertas de erro e aviso usam `role="alert"` para leitores de tela.

## Parte 4: Reflexão

> Quais as vantagens e desvantagens de usar Tailwind CSS em vez de arquivos CSS tradicionais na componentização do React?

**Vantagens**

- **Estilo junto do componente.** As classes ficam no próprio JSX, então eu abro o `Button.jsx` e vejo tudo o que ele é: estrutura, comportamento e aparência. Não preciso ficar pulando entre o `.jsx` e o `.css`.
- **Sem conflito de nomes.** Com CSS tradicional, duas classes `.card` em arquivos diferentes podem se sobrescrever. As utilitárias do Tailwind não têm esse problema, e apagar um componente não deixa CSS esquecido para trás.
- **Consistência.** Espaçamentos, cores e tamanhos vêm de uma escala pronta (`p-4`, `text-sm`, `indigo-600`). Fica mais difícil cada tela usar um tom de azul ou uma margem diferente, e isso é meio caminho para um design system.
- **Variações com props ficam simples.** É só escolher o grupo de classes de acordo com a prop, como no objeto `variantes` acima.
- **CSS final pequeno.** O Tailwind gera só as classes que aparecem no código. Este projeto inteiro ficou com uns 12 kB de CSS.

**Desvantagens**

- **JSX poluído.** Um botão pode ter dez ou quinze classes numa linha só, e isso cansa a leitura. A saída é extrair para componentes (que foi o que fiz aqui) ou para constantes.
- **Curva de aprendizado.** É preciso decorar os nomes das utilitárias, e quem não conhece o Tailwind tem dificuldade para ler o código no começo.
- **Classes dinâmicas exigem cuidado.** Como expliquei na Parte 2, `bg-${cor}-500` não funciona de forma confiável, porque o Tailwind não acha a classe completa no código.
- **Dependência de configuração.** O projeto precisa de PostCSS, do `tailwind.config.js` e de uma etapa de build. Um `.css` comum funciona sem nada disso.
- **Estilos muito específicos.** Animações complexas, seletores avançados ou estilos de conteúdo vindo de fora às vezes ficam mais claros num arquivo CSS normal (o Tailwind permite misturar com `@layer` e `@apply`).

Para componentes React reutilizáveis, achei que as vantagens pesam mais. O problema da poluição no JSX diminui justamente quando o estilo fica encapsulado em componentes como `Button` e `Alert`.
