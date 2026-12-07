require('dotenv').config();

const bcrypt = require('bcrypt');
const db = require('../db');

async function criarUsuarios() {
    try {
        const usuarios = [
            {
                nome: 'Administrador',
                email: 'admin@teste.com',
                senha: 'Admin123!',
                papel: 'admin'
            },
            {
                nome: 'Vendedor Um',
                email: 'vendedor1@teste.com',
                senha: 'Vendedor123!',
                papel: 'vendedor'
            },
            {
                nome: 'Vendedor Dois',
                email: 'vendedor2@teste.com',
                senha: 'Vendedor456!',
                papel: 'vendedor'
            }
        ];

        for (const usuario of usuarios) {
            const hash = await bcrypt.hash(usuario.senha, 10);

            await db.promise().query(
                `INSERT INTO usuarios
                (nome, email, senha_hash, papel)
                VALUES (?, ?, ?, ?)`,
                [usuario.nome, usuario.email, hash, usuario.papel]
            );

            console.log(`Usuário criado: ${usuario.email}`);
        }

        console.log('Todos os usuários foram criados!');
    } catch (erro) {
        console.error('Erro:', erro.message);
    } finally {
        db.end();
    }
}

criarUsuarios();