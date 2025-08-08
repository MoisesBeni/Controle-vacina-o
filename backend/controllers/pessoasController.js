const db = require('../config/db');

exports.listar = (req, res) => {
  db.query('SELECT * FROM pessoas', (err, resultados) => {
    if (err) return res.status(500).json({ erro: 'Erro ao buscar pessoas' });
    res.json(resultados);
  });
};

exports.criar = (req, res) => {
  const { nome, data_nascimento } = req.body;
  db.query('INSERT INTO pessoas (nome, data_nascimento) VALUES (?, ?)', [nome, data_nascimento], (err, result) => {
    if (err) return res.status(500).json({ erro: 'Erro ao cadastrar pessoa' });
    res.json({ id: result.insertId, message: 'Pessoa cadastrada com sucesso!' });
  });
};
