import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import pool from '../config/db.js';

export async function login(req, res, next) {
  try {
    const { email, senha } = req.body || {};
    if (!email || !senha) return res.status(400).json({ mensagem: 'Informe e-mail e senha.' });
    const [rows] = await pool.execute('SELECT id, nome, email, senha_hash, papel FROM usuarios WHERE email = ?', [email]);
    const usuario = rows[0];
    const senhaValida = usuario ? await bcrypt.compare(senha, usuario.senha_hash) : false;
    if (!senhaValida) return res.status(401).json({ mensagem: 'E-mail ou senha inválidos.' });
    const payload = { id: usuario.id, nome: usuario.nome, papel: usuario.papel };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });
    return res.json({ token, usuario: payload });
  } catch (erro) { next(erro); }
}
