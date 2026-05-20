const express = require('express');
const { autenticar, apenasAdmin } = require('../middleware/auth');

const router = express.Router();

router.use(autenticar);

router.get('/perfil', (req, res) => {
    res.json({ usuario: req.usuario });
});

router.get('/usuarios', apenasAdmin, (req, res) => {
    // lista simplificada - não expõe hash
    res.json([
        { id: 1, usuario: 'carlos.silva', perfil: 'operador', nome: 'Carlos Silva' },
        { id: 2, usuario: 'ana.coord',    perfil: 'coordenador', nome: 'Ana Coordenadora' },
    ]);
});

router.get('/logs', apenasAdmin, (req, res) => {
    const fs   = require('fs');
    const path = require('path');
    const logFile = path.join(__dirname, '..', 'access.log');

    if (!fs.existsSync(logFile)) {
        return res.json({ linhas: [] });
    }

    const conteudo = fs.readFileSync(logFile, 'utf8');
    const linhas = conteudo.trim().split('\n').slice(-100); // últimas 100
    res.json({ linhas });
});

module.exports = router;
