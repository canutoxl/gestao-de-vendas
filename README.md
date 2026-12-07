
# Sistema de Gestão de Vendas

Sistema web desenvolvido como atividade da disciplina de Programação Web M3.

## Tecnologias utilizadas

- Vue.js 3
- Node.js
- Express
- MySQL
- Axios
- Vue Router
- JWT (autenticação)
- Bcrypt (criptografia de senhas)

## Funcionalidades

- Login de usuários.
- Autenticação utilizando JWT.
- Controle de acesso por tipo de usuário.
- Listagem de vendas.
- Vendedores visualizam somente suas próprias vendas.
- Administradores visualizam todas as vendas.
- Administradores podem consultar os detalhes de cada venda.
- Logout.

## Como executar o projeto

### 1. Banco de dados

Crie o banco de dados MySQL chamado `gestao_vendas` e configure as tabelas `usuarios` e `vendas`.

### 2. Backend

Entre na pasta backend:

```bash
cd backend
npm install
```

Crie um arquivo `.env` seguindo o modelo abaixo:

```env
PORT=3000
JWT_SECRET=coloque_uma_chave_secreta_aqui
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=sua_senha_do_mysql
DB_NAME=gestao_vendas
```

Execute os scripts de cadastro:

```bash
node scripts/criarUsuarios.js
node scripts/criarVendas.js
```

Inicie o servidor:

```bash
node server.js
```

### 3. Frontend

Em outro terminal, entre na pasta frontend:

```bash
cd frontend
npm install
npm run dev
```

Acesse: http://localhost:5173/

## Usuários para teste

| Tipo | Email | Senha |
|---|---|---|
| Administrador | admin@teste.com | Admin123! |
| Vendedor 1 | vendedor1@teste.com | Vendedor123! |
| Vendedor 2 | vendedor2@teste.com | Vendedor456! |

## Autor

Desenvolvido para a disciplina de Programação Web M3.
