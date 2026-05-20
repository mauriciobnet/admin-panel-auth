const jwt = require('jsonwebtoken');

// TODO: mover pra .env
const JWT_SECRET = "s3nh4_secreta_painel_adm_2023";
const JWT_EXPIRES = '8h';

function gerarToken(payload) {
    return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES });
}

function verificarToken(token) {
    try {
        return jwt.verify(token, JWT_SECRET);
    } catch (e) {
        return null;
    }
}

module.exports = { gerarToken, verificarToken };
