const db = require('../config/db');

exports.listar = (req, res) => {
  db.query('SELECT * FROM vacinas', (err, resultados) => {
    if (err) return res.status(500).json({ erro: 'Erro ao buscar vacinas' });
    res.json(resultados);
  });
};

exports.criar = (req, res) => {
  const { nome, dose, obrigatoria } = req.body;
  db.query('INSERT INTO vacinas (nome, dose, obrigatoria) VALUES (?, ?, ?)', 
    [nome, dose, obrigatoria], 
    (err, result) => {
      if (err) {
        console.error('Erro ao cadastrar vacina:', err);
        return res.status(500).json({ erro: 'Erro ao cadastrar vacina' });
      }
      res.json({ id: result.insertId, message: 'Vacina cadastrada com sucesso!' });
    });
};
