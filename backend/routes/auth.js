
const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../db');

const router = express.Router();

// Rota de login
router.post('/login', (req, res, next) => {
    const { email, senha } = req.body;

    if (!email || !senha) {
        return res.status(400).json({
            mensagem: 'Informe email e senha.'
        });
    }

    const sql = 'SELECT * FROM usuarios WHERE email = ?';

    db.query(sql, [email], async (erro, resultados) => {
        try {
            if (erro) return next(erro);

            if (resultados.length === 0) {
                return res.status(401).json({
                    mensagem: 'Email ou senha inválidos.'
                });
            }

            const usuario = resultados[0];

            const senhaCorreta = await bcrypt.compare(
                senha,
                usuario.senha_hash
            );

            if (!senhaCorreta) {
                return res.status(401).json({
                    mensagem: 'Email ou senha inválidos.'
                });
            }

            const token = jwt.sign(
                {
                    id: usuario.id,
                    papel: usuario.papel
                },
                process.env.JWT_SECRET,
                { expiresIn: '1h' }
            );

            return res.status(200).json({
                token,
                usuario: {
                    id: usuario.id,
                    nome: usuario.nome,
                    papel: usuario.papel
                }
            });
        } catch (erro) {
            next(erro);
        }
    });
});

module.exports = router;
