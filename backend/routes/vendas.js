
const express = require('express');
const db = require('../db');
const autenticar = require('../middlewares/authMiddleware');
const autorizarPapel = require('../middlewares/autorizarPapel');

const router = express.Router();

// Listar vendas
router.get('/', autenticar, (req, res, next) => {
    let sql;
    let parametros = [];

    if (req.usuario.papel === 'admin') {
        sql = `
            SELECT vendas.*, usuarios.nome AS vendedor
            FROM vendas
            JOIN usuarios ON vendas.vendedor_id = usuarios.id
        `;
    } else {
        sql = `
            SELECT *
            FROM vendas
            WHERE vendedor_id = ?
        `;
        parametros = [req.usuario.id];
    }

    db.query(sql, parametros, (erro, resultados) => {
        if (erro) return next(erro);

        res.json(resultados);
    });
});

// Consultar detalhes de uma venda (somente admin)
router.get('/:id', autenticar, autorizarPapel('admin'), (req, res, next) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            mensagem: 'ID da venda inválido.'
        });
    }

    const sql = `
        SELECT vendas.*, usuarios.nome AS vendedor, usuarios.email AS email_vendedor
        FROM vendas
        JOIN usuarios ON vendas.vendedor_id = usuarios.id
        WHERE vendas.id = ?
    `;

    db.query(sql, [id], (erro, resultados) => {
        if (erro) return next(erro);

        if (resultados.length === 0) {
            return res.status(404).json({
                mensagem: 'Venda não encontrada.'
            });
        }

        res.json(resultados[0]);
    });
});

module.exports = router;
