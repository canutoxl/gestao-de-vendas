require('dotenv').config();

const express = require('express');
const cors = require('cors');
const db = require('./db');
const vendasRoutes = require('./routes/vendas');
const authRoutes = require('./routes/auth');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
    origin: 'http://localhost:5173'
}));

// Middlewares
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/vendas', vendasRoutes);

db.query('SELECT 1', (erro, resultados) => {
    if (erro) {
        console.error('Erro ao conectar ao MySQL:', erro.message);
    } else {
        console.log('MySQL conectado com sucesso!');
    }
});

// Rota inicial de teste
app.get('/', (req, res) => {
    res.json({ mensagem: 'API de Gestão de Vendas funcionando!' });
});

// Middleware para tratamento de erros
app.use((erro, req, res, next) => {
    console.error('Erro:', erro.message);

    res.status(500).json({
        mensagem: 'Erro interno do servidor.'
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});