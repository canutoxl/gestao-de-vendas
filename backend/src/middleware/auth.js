import jwt from 'jsonwebtoken';
export function autenticar(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) return res.status(401).json({ mensagem: 'Autenticação necessária.' });
  const token = header.slice(7);
  try {
    req.usuario = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ mensagem: 'Sessão inválida ou expirada.' });
  }
}
export function exigirPapel(...papeis) {
  return (req, res, next) => {
    if (!req.usuario || !papeis.includes(req.usuario.papel)) return res.status(403).json({ mensagem: 'Acesso negado.' });
    next();
  };
}
