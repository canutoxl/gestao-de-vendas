# Sistema de Gestão de Vendas

Sistema web para gerenciamento de vendas, desenvolvido como atividade da disciplina de Programação Web M3.

## Tecnologias utilizadas

- Vue.js 3
- Node.js
- Express
- MySQL
- Axios
- Vue Router
- JWT
- Bcrypt

## Funcionalidades

- Login de usuários.
- Autenticação com JWT.
- Senhas armazenadas com hash usando Bcrypt.
- Controle de acesso por perfil.
- Vendedores visualizam somente suas próprias vendas.
- Administradores visualizam todas as vendas.
- Administradores podem acessar os detalhes das vendas.
- Proteção de rotas no frontend.
- Logout.

## Estrutura do projeto

```text
gestao-vendas/
├── backend/
│   ├── middlewares/
│   ├── routes/
│   ├── scripts/
│   ├── database.sql
│   ├── db.js
│   ├── server.js
│   └── .env.example
├── frontend/
│   └── src/
│       ├── router/
│       └── views/
└── README.md
```

## 1. Configuração do banco de dados

1. Abra o MySQL Workbench.
2. Abra e execute o arquivo `backend/database.sql`.
3. O banco `gestao_vendas` e as tabelas necessárias serão criados.

## 2. Configuração do backend

Entre na pasta do backend:

```bash
cd backend
```

Instale as dependências:

```bash
npm install
```

Crie uma cópia do arquivo `.env.example` com o nome `.env`.

Configure os dados de conexão com o MySQL e a chave secreta JWT.

Exemplo:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=gestao_vendas
JWT_SECRET=sua_chave_secreta
```

Execute os scripts para criar os usuários e as vendas de teste:

```bash
node scripts/criarUsuarios.js
node scripts/criarVendas.js
```

Inicie o servidor:

```bash
node server.js
```

O backend será executado na porta 3000.

## 3. Configuração do frontend

Abra outro terminal e entre na pasta do frontend:

```bash
cd frontend
```

Instale as dependências:

```bash
npm install
```

Inicie o frontend:

```bash
npm run dev
```

O frontend será disponibilizado em:

http://localhost:5173/

## 4. Usuários para teste

| Perfil | E-mail | Senha |
|---|---|---|
| Administrador | admin@teste.com | Admin123! |
| Vendedor | vendedor1@teste.com | Vendedor123! |
| Vendedor | vendedor2@teste.com | Vendedor456! |

## 5. Regras de acesso

**Administrador:**
- Visualiza todas as vendas.
- Pode acessar os detalhes de qualquer venda.

**Vendedor:**
- Visualiza somente suas próprias vendas.
- Não pode acessar os detalhes individuais das vendas.

## 6. API

| Método | Rota | Descrição |
|---|---|---|
| POST | `/api/auth/login` | Realiza o login |
| GET | `/api/vendas` | Lista as vendas conforme o perfil |
| GET | `/api/vendas/:id` | Consulta detalhes de uma venda (somente administrador) |

## 7. Dados de teste

O projeto possui scripts para cadastrar três usuários de teste e dez vendas distribuídas entre os dois vendedores.

## Autor

Projeto desenvolvido como atividade acadêmica da disciplina de Programação Web M3.