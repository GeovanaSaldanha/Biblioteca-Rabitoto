# Biblioteca Rabitotó

Projeto de uma biblioteca digital desenvolvido como atividade da disciplina Programação e Tecnologias para Aplicação Cliente. A aplicação permite consultar livros, filtrar por gênero, realizar empréstimos e devoluções, solicitar reservas e acompanhar as atividades realizadas.

## Tecnologias utilizadas

- React 19
- Vite 8
- JavaScript
- Tailwind CSS 4
- shadcn/ui
- Lucide React

## Funcionalidades

- Exibição do catálogo de livros.
- Filtro de livros por gênero.
- Empréstimo de livros disponíveis.
- Devolução de livros emprestados.
- Contador de empréstimos.
- Consulta de disponibilidade com atraso simulado de 1,5 segundo.
- Formulário de reserva com validação de e-mail.
- Alternância entre tema claro e escuro.
- Painel com as cinco atividades mais recentes.

## Como executar o projeto

Clone o repositório:

```bash
git clone https://github.com/GeovanaSaldanha/Biblioteca-Rabitoto.git
```

Acesse a pasta do projeto:

```bash
cd Biblioteca-Rabitoto
```

Instale as dependências:

```bash
npm install
```

Inicie o servidor:

```bash
npm run dev
```

Para gerar a versão de produção:

```bash
npm run build
```

Para verificar possíveis problemas no código:

```bash
npm run lint
```

Para visualizar a versão de produção:

```bash
npm run preview
```

## Decisões técnicas

A aplicação foi organizada em componentes para facilitar a manutenção e a reutilização do código. Entre eles estão Header, BookCard, FilterBar, LoanPanel, ReservationForm e ActivityPanel.

O hook `useState` foi utilizado para controlar os estados da aplicação, como o gênero selecionado, os livros emprestados e o tema da interface.

A renderização dos livros é realizada com `map()`, enquanto o filtro por gênero utiliza `filter()`.

O layout do catálogo utiliza CSS Grid e classes do Tailwind CSS para se adaptar a diferentes tamanhos de tela.

Os componentes Button, Card e Input são utilizados na construção da interface.

A consulta de disponibilidade utiliza Promise, setTimeout e then() para simular uma operação assíncrona com atraso de 1,5 segundo.

## Padrão Observer

O padrão Observer foi implementado por meio de um eventBus, responsável pela comunicação entre os componentes.

O método `subscribe()` registra os componentes interessados em receber eventos. O método `emit()` envia as notificações aos callbacks registrados.

O componente ActivityPanel se inscreve no evento `"activity"` e recebe mensagens relacionadas a empréstimos, devoluções, filtros, reservas e consultas de disponibilidade.

Quando o componente é desmontado, a função de cancelamento da inscrição é executada para remover o callback.

### Diagrama do Observer

```mermaid
flowchart TD
    A[Componente realiza uma ação] --> B[eventBus.emit activity]
    B --> C[eventBus]
    C --> D[Callback registrado]
    D --> E[ActivityPanel recebe a mensagem]
    E --> F[setActivities atualiza o estado]
    F --> G[Exibe as cinco atividades recentes]

    H[ActivityPanel] --> I[eventBus.subscribe activity]
    I --> J[Registra o callback]

    K[Desmontagem do componente] --> L[unsubscribe]
    L --> M[Remove o callback]
```

## RF7 — Ordem de execução no JavaScript

**Pergunta:** O que aparece primeiro no console: `console.log('sincrono')`, `console.log('microtask')`, dentro de um `Promise.then()`, ou `console.log('macrotask')`, dentro de um `setTimeout()`? Por quê?

**Resposta:**

A ordem de execução é:

1. `sincrono`
2. `microtask`
3. `macrotask`

O código síncrono é executado primeiro. Após sua conclusão, o JavaScript processa a fila de microtasks, que inclui os callbacks de `Promise.then()`. Em seguida, são processadas as próximas tarefas, incluindo o callback de `setTimeout()`.

## Capturas de tela

### Tema claro
![Tema claro](screenshots/Light.jpeg)

### Tema escuro
![Tema escuro](screenshots/Dark.jpeg)

## Commits

1. `first commit`
2. `feat: adicionado: catálogo de livros e gêneros.`
3. `feat: adicionado: cartão de livros.`
4. `feat: adicionado: grade responsiva de livros.`
5. `feat: adicionado: filtro por gênero.`
6. `feat: adicionado: empréstimos e devoluções.`
7. `feat: adicionado: formulário de reserva.`
8. `feat: adicionado: painel de atividades com Observer.`
9. `feat: adicionado: cabeçalho e funcionalidades da biblioteca.`
10. `chore: configurar React, Vite e Tailwind CSS.`
11. `feat: integrar componentes e funcionalidades da biblioteca.`
12. `chore: adicionar configurações do projeto.`
13. `feat: estilização.`
14. `first commit`

## Autoria

Desenvolvido como atividade da disciplina Programação e Tecnologias para Aplicação Cliente.