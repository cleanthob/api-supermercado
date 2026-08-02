# Rotas da API Supermercado

## Autenticação

- POST /auth/login

## Usuários

- POST /users
- GET /users
- GET /users/:id
- PUT /users/:id
- DELETE /users/:id

## Categorias

- POST /categories
- GET /categories
- GET /categories/:id
- PUT /categories/:id
- DELETE /categories/:id

## Produtos

- POST /products
- GET /products
- GET /products/:id
- PUT /products/:id
- DELETE /products/:id

## Clientes

- POST /customers
- GET /customers
- GET /customers/:id
- PUT /customers/:id
- DELETE /customers/:id

## Fornecedores

- POST /suppliers
- GET /suppliers
- GET /suppliers/:id
- PUT /suppliers/:id
- DELETE /suppliers/:id

## Estoque

- POST /stock/entries
- POST /stock/exits
- GET /stock/movements
- GET /stock/products/:productId

## Vendas

- POST /sales
- GET /sales
- GET /sales/:id
- PATCH /sales/:id/cancel

## Dashboard

- GET /dashboard
- GET /dashboard/top-products
- GET /dashboard/low-stock

## Observações

- As rotas de recursos protegidas exigem token JWT no header Authorization com o formato: Bearer <token>.
- O login retorna um token JWT e os dados do usuário autenticado.
