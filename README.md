# API Supermercado

API REST para gerenciamento de operações de um supermercado, desenvolvida com Node.js, Express, TypeScript e Prisma ORM.

## Sobre o projeto

O projeto consiste em uma API backend para administrar diferentes áreas de um supermercado, centralizando operações relacionadas a produtos, categorias, clientes, fornecedores, estoque e vendas.

A aplicação utiliza PostgreSQL como banco de dados e Prisma ORM para gerenciamento e persistência das informações.

A autenticação é realizada por meio de tokens JWT, permitindo proteger as rotas que exigem autorização.

## Funcionalidades

- Autenticação de usuários.
- Gerenciamento de usuários.
- Gerenciamento de categorias.
- Cadastro e gerenciamento de produtos.
- Gerenciamento de clientes.
- Gerenciamento de fornecedores.
- Controle de entradas e saídas de estoque.
- Consulta de movimentações de estoque.
- Registro e consulta de vendas.
- Cancelamento de vendas.
- Dashboard com informações gerenciais.
- Consulta de produtos mais vendidos.
- Identificação de produtos com estoque baixo.
- Autenticação com JWT.
- Validação de dados com Zod.

## Tecnologias utilizadas

| Tecnologia | Utilização |
|---|---|
| Node.js | Ambiente de execução |
| Express 5 | Framework para construção da API |
| TypeScript | Tipagem estática |
| PostgreSQL | Banco de dados relacional |
| Prisma ORM | Modelagem e acesso ao banco |
| JWT | Autenticação e autorização |
| Bcryptjs | Criptografia de senhas |
| Zod | Validação de dados |
| Dotenv | Gerenciamento de variáveis de ambiente |
| CORS | Controle de acesso entre origens |

## Rotas da API

### Autenticação

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/auth/login` | Autenticação de usuário |

### Usuários

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/users` | Criar usuário |
| GET | `/users` | Listar usuários |
| GET | `/users/:id` | Buscar usuário |
| PUT | `/users/:id` | Atualizar usuário |
| DELETE | `/users/:id` | Excluir usuário |

### Categorias

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/categories` | Criar categoria |
| GET | `/categories` | Listar categorias |
| GET | `/categories/:id` | Buscar categoria |
| PUT | `/categories/:id` | Atualizar categoria |
| DELETE | `/categories/:id` | Excluir categoria |

### Produtos

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/products` | Criar produto |
| GET | `/products` | Listar produtos |
| GET | `/products/:id` | Buscar produto |
| PUT | `/products/:id` | Atualizar produto |
| DELETE | `/products/:id` | Excluir produto |

### Clientes

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/customers` | Criar cliente |
| GET | `/customers` | Listar clientes |
| GET | `/customers/:id` | Buscar cliente |
| PUT | `/customers/:id` | Atualizar cliente |
| DELETE | `/customers/:id` | Excluir cliente |

### Fornecedores

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/suppliers` | Criar fornecedor |
| GET | `/suppliers` | Listar fornecedores |
| GET | `/suppliers/:id` | Buscar fornecedor |
| PUT | `/suppliers/:id` | Atualizar fornecedor |
| DELETE | `/suppliers/:id` | Excluir fornecedor |

### Estoque

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/stock/entries` | Registrar entrada |
| POST | `/stock/exits` | Registrar saída |
| GET | `/stock/movements` | Consultar movimentações |
| GET | `/stock/products/:productId` | Consultar estoque de produto |

### Vendas

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/sales` | Registrar venda |
| GET | `/sales` | Listar vendas |
| GET | `/sales/:id` | Buscar venda |
| PATCH | `/sales/:id/cancel` | Cancelar venda |

### Dashboard

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/dashboard` | Consultar indicadores |
| GET | `/dashboard/top-products` | Consultar produtos mais vendidos |
| GET | `/dashboard/low-stock` | Consultar produtos com estoque baixo |

## Autenticação

A API utiliza JSON Web Token (JWT) para autenticação.

Após realizar o login pela rota `/auth/login`, a aplicação retorna um token que deve ser enviado no cabeçalho das requisições protegidas.

Formato:

```http
Authorization: Bearer SEU_TOKEN
```

## Modelagem de dados

O banco de dados utiliza PostgreSQL e Prisma ORM.

Entre as principais entidades estão:

- User
- Category
- Product
- Customer
- Supplier
- Sale
- SaleItem
- StockMovement

O sistema também utiliza enums para representar perfis de usuários, métodos de pagamento, status de vendas e tipos de movimentação de estoque.

## Como executar o projeto

### Pré-requisitos

- Node.js
- npm
- PostgreSQL

### 1. Clone o repositório

```bash
git clone https://github.com/cleanthob/api-supermercado.git
```

### 2. Acesse a pasta

```bash
cd api-supermercado
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Configure as variáveis de ambiente

Configure a conexão com o PostgreSQL e as demais variáveis exigidas pela aplicação.

Consulte a configuração do Prisma e os arquivos de inicialização para identificar os nomes e valores necessários.

### 5. Execute em desenvolvimento

```bash
npm run dev
```

### 6. Gere a versão de produção

```bash
npm run build
```

### 7. Inicie a aplicação

```bash
npm start
```

## Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Executa a API em modo de desenvolvimento |
| `npm run build` | Gera o Prisma Client, executa as migrações e compila o TypeScript |
| `npm start` | Inicia a aplicação compilada |

## Documentação das rotas

A documentação completa dos endpoints está disponível no arquivo [`ROUTES.md`](./ROUTES.md).

## Objetivo

Projeto desenvolvido para aplicar conhecimentos em desenvolvimento backend, construção de APIs REST, autenticação, modelagem de dados relacionais e integração com banco de dados.

---

Desenvolvido por **Cleantho Beltrão**.

[GitHub](https://github.com/cleanthob) · [LinkedIn](https://www.linkedin.com/in/cleantho-beltrao/)
