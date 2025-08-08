const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./config/db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

const vacinasRoutes = require('./routes/vacinas');
app.use('/vacinas', vacinasRoutes);

const vacinacoesRoutes = require('./routes/vacinacoes');
app.use('/vacinacoes', vacinacoesRoutes);


const pessoasRoutes = require('./routes/pessoas');
app.use('/pessoas', pessoasRoutes);

// Rota de teste
app.get('/', (req, res) => {
  res.send('API de Controle de Vacinação funcionando!');
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta http://localhost:${PORT}`);
});
