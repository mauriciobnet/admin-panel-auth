const express = require('express');
const authRouter  = require('./routes/auth');
const adminRouter = require('./routes/admin');
const logger = require('./middleware/logger');

const app  = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(logger);

app.use('/auth',  authRouter);
app.use('/admin', adminRouter);

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});

module.exports = app;
