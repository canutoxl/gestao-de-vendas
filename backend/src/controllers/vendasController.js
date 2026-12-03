import pool from '../config/db.js';
export async function listarVendas(req, res, next) {
  try {
    let sql = `SELECT v.id, v.cliente, v.valor, v.data, v.vendedor_id, u.nome AS vendedor_nome
               FROM vendas v JOIN usuarios u ON u.id = v.vendedor_id`;
    let params = [];
    if (req.usuario.papel === 'vendedor') { sql += ' WHERE v.vendedor_id = ?'; params.push(req.usuario.id); }
    sql += ' ORDER BY v.data DESC, v.id DESC';
    const [vendas] = await pool.execute(sql, params);
    res.json(vendas);
  } catch (erro) { next(erro); }
}
export async function obterVenda(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ mensagem: 'ID da venda inválido.' });
    const [rows] = await pool.execute(
      `SELECT v.id, v.cliente, v.valor, v.data, v.vendedor_id,
              u.nome AS vendedor_nome, u.email AS vendedor_email
       FROM vendas v JOIN usuarios u ON u.id = v.vendedor_id WHERE v.id = ?`, [id]);
    if (!rows.length) return res.status(404).json({ mensagem: 'Venda não encontrada.' });
    res.json(rows[0]);
  } catch (erro) { next(erro); }
}
