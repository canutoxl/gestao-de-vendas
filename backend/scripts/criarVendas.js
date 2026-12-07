require('dotenv').config();

const db = require('../db');

async function criarVendas() {
    try {
        // Buscar os vendedores
        const [vendedores] = await db.promise().query(
            "SELECT id, email FROM usuarios WHERE papel = 'vendedor'"
        );

        if (vendedores.length !== 2) {
            throw new Error('Precisamos encontrar os dois vendedores.');
        }

        // Evitar duplicar as vendas
        const [resultado] = await db.promise().query(
            'SELECT COUNT(*) AS total FROM vendas'
        );

        if (resultado[0].total > 0) {
            console.log('Já existem vendas cadastradas. Nada foi alterado.');
            return;
        }

        const vendas = [
            ['João Silva', 250.00, '2026-11-01', vendedores[0].id],
            ['Maria Souza', 180.00, '2026-11-02', vendedores[0].id],
            ['Pedro Santos', 320.00, '2026-11-03', vendedores[0].id],
            ['Ana Oliveira', 450.00, '2026-11-04', vendedores[0].id],
            ['Lucas Costa', 150.00, '2026-11-05', vendedores[0].id],

            ['Carla Mendes', 200.00, '2026-11-06', vendedores[1].id],
            ['Rafael Lima', 380.00, '2026-11-07', vendedores[1].id],
            ['Juliana Alves', 290.00, '2026-11-08', vendedores[1].id],
            ['Marcos Rocha', 520.00, '2026-11-09', vendedores[1].id],
            ['Fernanda Reis', 175.00, '2026-11-10', vendedores[1].id]
        ];

        for (const venda of vendas) {
            await db.promise().query(
                `INSERT INTO vendas
                (cliente, valor, data, vendedor_id)
                VALUES (?, ?, ?, ?)`,
                venda
            );
        }

        console.log('10 vendas cadastradas com sucesso!');

    } catch (erro) {
        console.error('Erro:', erro.message);
    } finally {
        db.end();
    }
}

criarVendas();