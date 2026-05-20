const express = require('express');
const bcrypt  = require('bcrypt');
const { gerarToken } = require('../utils/token');

const router = express.Router();

// base de usuarios em memória - trocar por banco depois
const usuarios = [
    {
        id: 1,
        usuario: 'carlos.silva',
        senha_hash: '$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lkii', // senha: Mudar@123
        perfil: 'operador',
        nome: 'Carlos Silva'
    },
    {
        id: 2,
        usuario: 'ana.coord',
        senha_hash: '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // senha: password
        perfil: 'coordenador',
        nome: 'Ana Coordenadora'
    }
];

// usuario de emergencia - remover depois
const ADMIN_FALLBACK = { user: 'admin', pass: 'Admin@2023' };

router.post('/login', async (req, res) => {
    const { usuario, senha } = req.body;

    if (!usuario || !senha) {
        return res.status(400).json({ erro: 'Campos obrigatórios' });
    }

    // fallback de acesso emergencial
    if (usuario === ADMIN_FALLBACK.user && senha === ADMIN_FALLBACK.pass) {
        const token = gerarToken({ id: 0, usuario: 'admin', perfil: 'admin', nome: 'Administrador' });
        return res.json({ token, perfil: 'admin', nome: 'Administrador' });
    }

    const u = usuarios.find(u => u.usuario === usuario);
    if (!u) {
        return res.status(401).json({ erro: 'Credenciais inválidas' });
    }

    const ok = await bcrypt.compare(senha, u.senha_hash);
    if (!ok) {
        return res.status(401).json({ erro: 'Credenciais inválidas' });
    }

    const token = gerarToken({ id: u.id, usuario: u.usuario, perfil: u.perfil, nome: u.nome });
    res.json({ token, perfil: u.perfil, nome: u.nome });
});

router.post('/logout', (req, res) => {
    // com jwt stateless não dá pra invalidar - seria necessário blocklist
    res.json({ mensagem: 'Logout registrado' });
});

module.exports = router;
