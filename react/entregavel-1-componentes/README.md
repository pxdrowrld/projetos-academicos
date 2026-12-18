# Entregável 1: Fundamentos de React e Componentes

Primeira aplicação React da disciplina **Desenvolvimento de Interfaces Dinâmicas e Reativas** (Semana 08). O projeto foi criado com Vite (template React) e organiza a interface em componentes funcionais, cada um na sua pasta.

## Como rodar

```bash
npm install
npm run dev
```

Depois é só abrir o endereço que aparece no terminal (normalmente `http://localhost:5173`).

## Estrutura

```
src/
├── App.jsx                 # monta a página com Header, Card, Lista e Footer
├── main.jsx                # ponto de entrada
├── index.css               # estilos globais
└── components/
    ├── Header/Header.jsx   # título e subtítulo da página
    ├── Footer/Footer.jsx   # texto de rodapé
    ├── Card/Card.jsx       # recebe titulo, descricao, imagem e categoria via props
    └── Lista/Lista.jsx     # recebe um array de strings e renderiza uma <ul> com .map()
```

## O que foi feito em cada parte

**Parte 1: exercício guiado.** Projeto criado com `npm create vite@latest` usando o template React. Removi o boilerplate (logos, `App.css`, contador de exemplo e ícones) e criei a pasta `src/components`.

**Parte 2: mini projeto.** Criei os componentes `Header`, `Footer` e `Card`. O `Card` recebe os dados por props e o `App` renderiza três cards a partir de um array com `.map()`. O `App` devolve um Fragment (`<> </>`) como elemento raiz único, então não precisa de uma `<div>` extra envolvendo tudo.

**Parte 3: desafio.** O componente `Lista` recebe `itens` (array de strings) e `titulo` por props e renderiza cada item como `<li>`. Como os textos da lista não se repetem, o próprio texto serve como `key`.

Também segui as dicas: `className` no lugar de `class`, componentes com letra maiúscula e todas as tags fechadas, inclusive `<img />`.

## Parte 4: Reflexão

> Explique a diferença entre a abordagem imperativa (JavaScript puro/manipulação do DOM) e a declarativa (React). Por que o Virtual DOM otimiza a performance?

Na abordagem **imperativa** eu digo ao navegador *como* mudar a tela, passo a passo. Para adicionar um item numa lista com JavaScript puro, por exemplo, eu preciso pegar a `<ul>` com `document.querySelector`, criar um `<li>` com `document.createElement`, colocar o texto e chamar `appendChild`. Se depois o item for removido ou mudar de nome, tenho que escrever outro código só para isso. Conforme a tela cresce, fica difícil saber em que estado o DOM está, porque cada função mexe nele de um jeito.

Na abordagem **declarativa** do React eu descrevo *o que* a tela deve mostrar para um certo conjunto de dados. No componente `Lista` eu só escrevo `itens.map((item) => <li key={item}>{item}</li>)`. Se o array mudar, o React descobre sozinho o que precisa ser criado, alterado ou removido. A interface vira uma função dos dados (`UI = f(estado)`), e eu não preciso controlar cada passo.

O **Virtual DOM** é uma cópia da interface em objetos JavaScript, guardada na memória. Mexer no DOM de verdade é caro: cada alteração pode obrigar o navegador a recalcular estilos, refazer o layout e pintar a tela de novo. Quando algo muda, o React monta uma nova versão do Virtual DOM, compara com a anterior (esse processo se chama *reconciliação*, ou *diffing*) e aplica no DOM real só as diferenças encontradas, em lote. Assim, em vez de redesenhar a página inteira, ele mexe apenas nos nós que mudaram. É por isso que a `key` é importante nas listas: ela ajuda o React a saber qual item é qual na hora de comparar e evita recriar elementos sem necessidade.
