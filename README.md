# 💰 FinTrack — Dashboard Financeiro

Dashboard financeiro desenvolvido com JavaScript puro, HTML5 e CSS3 para controle e análise de receitas e despesas.

O projeto permite registrar, editar, excluir e visualizar transações financeiras, além de apresentar indicadores e gráficos para facilitar a análise dos dados.

---

## 🚀 Demonstração

🔗 **Live Demo:** https://fintrack-financial-dashboard-olive.vercel.app/

🔗 **GitHub:** https://github.com/alinesobrinho/fintrack-financial-dashboard

---

## 📊 Funcionalidades

- 📈 Dashboard com visão geral das finanças
- 💰 Cálculo automático do saldo
- 📥 Controle de receitas
- 📤 Controle de despesas
- 📊 Gráfico de receitas x despesas
- 🍩 Gráfico de despesas por categoria
- 📅 Filtro por período
- 🔎 Busca de transações
- 🏷️ Filtro por tipo e categoria
- ✏️ Edição de transações
- 🗑️ Exclusão de transações
- 💾 Persistência dos dados com LocalStorage
- 📥 Exportação das transações para CSV
- 💡 Análise financeira automática
- 📱 Layout responsivo

---

## 🛠️ Tecnologias utilizadas

### Front-end

- HTML5
- CSS3
- JavaScript ES6+

### Biblioteca

- Chart.js

### Armazenamento

- LocalStorage

---

## 🧠 Conceitos aplicados

Durante o desenvolvimento foram utilizados conceitos importantes de desenvolvimento Front-end, como:

- Manipulação do DOM
- Eventos JavaScript
- Funções e arrow functions
- Arrays e métodos como `map`, `filter`, `reduce` e `sort`
- Objetos e estruturas de dados
- Template literals
- Manipulação de datas
- LocalStorage
- CRUD de dados
- Filtros e busca
- Validação de formulários
- Criação e manipulação de arquivos
- Responsividade com CSS
- Visualização de dados com gráficos

---

## 🔄 CRUD

O FinTrack possui um CRUD completo para gerenciamento das transações:

| Operação | Funcionalidade |
|---|---|
| Create | Adicionar transação |
| Read | Visualizar transações |
| Update | Editar transação |
| Delete | Excluir transação |

---

## 💾 Persistência de dados

As transações são armazenadas no `localStorage` do navegador.

Isso permite que os dados continuem disponíveis mesmo após atualizar ou fechar a página.

Exemplo da estrutura utilizada:

~~~javascript
{
    id: 1,
    description: "Supermercado",
    amount: 450,
    type: "expense",
    category: "Alimentação",
    date: "2026-08-08"
}
~~~

---

## 📥 Exportação CSV

O sistema permite exportar as transações cadastradas para um arquivo CSV.

O arquivo contém:

- Data
- Descrição
- Tipo
- Categoria
- Valor

A exportação possui suporte para caracteres especiais da língua portuguesa e pode ser utilizada em ferramentas como Excel e Google Sheets.

---

## 📊 Dashboard

O dashboard apresenta indicadores financeiros calculados dinamicamente a partir das transações cadastradas:

- Saldo atual
- Total de receitas
- Total de despesas
- Taxa de economia

Também são apresentados gráficos para facilitar a visualização e interpretação dos dados.

---

## 💡 Análise financeira

O sistema gera mensagens automáticas de acordo com os indicadores financeiros.

Entre os cenários analisados estão:

- Saldo negativo
- Saldo positivo
- Taxa de economia
- Ausência de movimentações
- Necessidade de redução de despesas
- Bom controle financeiro

---

## 🔎 Filtros e pesquisa

A tela de transações possui recursos para facilitar a consulta dos dados:

- Pesquisa por descrição
- Filtro por tipo de transação
- Filtro por categoria
- Filtro por período

---

## 📱 Responsividade

A interface foi desenvolvida pensando em diferentes tamanhos de tela, adaptando:

- Menu lateral
- Cards
- Gráficos
- Lista de transações
- Filtros
- Formulários

para desktop, tablet e dispositivos móveis.

---

## ▶️ Como executar o projeto

### 1. Clone o repositório

~~~bash
git clone https://github.com/alinesobrinho/fintrack-financial-dashboard.git
~~~

### 2. Acesse a pasta

~~~bash
cd fintrack-financial-dashboard
~~~

### 3. Execute o projeto

Como o projeto utiliza HTML, CSS e JavaScript puro, basta abrir o arquivo `index.html` no navegador.

Também é possível utilizar uma extensão como Live Server no VS Code para executar o projeto localmente.

---

## 📁 Estrutura do projeto

~~~text
fintrack-financial-dashboard/
│
├── index.html
├── style.css
├── script.js
└── README.md
~~~

---

## 🎯 Objetivo do projeto

O FinTrack foi desenvolvido como projeto de portfólio com o objetivo de demonstrar conhecimentos em desenvolvimento Front-end utilizando JavaScript, incluindo manipulação de dados, criação de interfaces responsivas, persistência local, operações CRUD e visualização de informações.

O projeto também busca simular uma aplicação real de gerenciamento financeiro, priorizando organização, usabilidade e experiência do usuário.

---

## 🌐 Deploy

O projeto está publicado utilizando Vercel.

🔗 **Acessar aplicação:**

https://fintrack-financial-dashboard-olive.vercel.app/

---

## 👩‍💻 Desenvolvido por

### Aline Sobrinho

Desenvolvedora Front-end

**Tecnologias e conhecimentos:**

- JavaScript
- TypeScript
- Angular
- React
- HTML5
- CSS3
- APIs REST
- Git
- GitHub

