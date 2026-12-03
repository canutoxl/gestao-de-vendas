import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import pool from './config/db.js';
dotenv.config();

async function seed() {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    await conn.execute('DELETE FROM vendas');
    await conn.execute('DELETE FROM usuarios');
    const usuarios = [
      ['Administrador', 'admin@teste.com', 'Admin123!', 'admin'],
      ['Ana Vendedora', 'ana@teste.com', 'Ana123!', 'vendedor'],
      ['Bruno Vendedor', 'bruno@teste.com', 'Bruno123!', 'vendedor']
    ];
    const ids = {};
    for (const [nome,email,senha,papel] of usuarios) {
      const hash = await bcrypt.hash(senha, 12);
      const [result] = await conn.execute('INSERT INTO usuarios (nome,email,senha_hash,papel) VALUES (?,?,?,?)', [nome,email,hash,papel]);
      ids[email] = result.insertId;
    }
    const vendas = [
      ['Maria Oliveira', 1250.00, '2026-11-03', ids['ana@teste.com']],
      ['João Santos', 890.50, '2026-11-05', ids['ana@teste.com']],
      ['Carla Souza', 2300.00, '2026-11-08', ids['ana@teste.com']],
      ['Pedro Lima', 450.00, '2026-11-10', ids['ana@teste.com']],
      ['Mariana Costa', 1780.90, '2026-11-12', ids['ana@teste.com']],
      ['Rafael Alves', 990.00, '2026-11-04', ids['bruno@teste.com']],
      ['Beatriz Rocha', 3200.00, '2026-11-06', ids['bruno@teste.com']],
      ['Lucas Martins', 670.00, '2026-11-09', ids['bruno@teste.com']],
      ['Fernanda Melo', 1450.00, '2026-11-13', ids['bruno@teste.com']],
      ['Gabriel Ribeiro', 2100.00, '2026-11-15', ids['bruno@teste.com']]
    ];
    for (const venda of vendas) await conn.execute('INSERT INTO vendas (cliente,valor,data,vendedor_id) VALUES (?,?,?,?)', venda);
    await conn.commit();
    console.log('Seed concluído: 1 admin, 2 vendedores e 10 vendas.');
  } catch (e) { await conn.rollback(); throw e; }
  finally { conn.release(); await pool.end(); }
}
seed().catch(e => { console.error(e); process.exit(1); });
