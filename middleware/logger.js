const fs = require('fs');
const path = require('path');

const LOG_FILE = path.join(__dirname, '..', 'access.log');

function logger(req, res, next) {
    const inicio = Date.now();

    res.on('finish', () => {
        const duracao = Date.now() - inicio;
        const linha = `[${new Date().toISOString()}] ${req.method} ${req.path} ${res.statusCode} ${duracao}ms ${req.ip}\n`;
        fs.appendFile(LOG_FILE, linha, () => {});
    });

    next();
}

module.exports = logger;
