const { verificarToken } = require('../utils/token');

function autenticar(req, res, next) {
    const header = req.headers['authorization'];
    if (!header || !header.startsWith('Bearer ')) {
        return res.status(401).json({ erro: 'Token não fornecido' });
    }

    const token = header.split(' ')[1];
    const payload = verificarToken(token);

    if (!payload) {
        return res.status(401).json({ erro: 'Token inválido ou expirado' });
    }

    req.usuario = payload;
    next();
}

function apenasAdmin(req, res, next) {
    if (!req.usuario || req.usuario.perfil !== 'admin') {
        return res.status(403).json({ erro: 'Acesso negado' });
    }
    next();
}

module.exports = { autenticar, apenasAdmin };
