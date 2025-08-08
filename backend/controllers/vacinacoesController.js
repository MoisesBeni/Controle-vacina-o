const db = require('../config/db');

exports.listar = (req, res) => {
  const sql = `
    SELECT v.id, p.nome AS nome_pessoa, va.nome AS nome_vacina, va.dose, v.data_aplicacao
    FROM vacinacoes v
    JOIN pessoas p ON v.id_pessoa = p.id
    JOIN vacinas va ON v.id_vacina = va.id
  `;
   db.query(sql, (err, resultados) => {
    if (err) {
      console.error('Erro ao buscar vacinacoes:', err);
      return res.status(500).json({ erro: 'Erro ao buscar vacinacoes' });
    }

    res.json(resultados); 
  });
};

exports.criar = (req, res) => {
  const { id_pessoa, id_vacina, data_aplicacao } = req.body;

  const sql = 'INSERT INTO vacinacoes (id_pessoa, id_vacina, data_aplicacao) VALUES (?, ?, ?)';
  db.query(sql, [id_pessoa, id_vacina, data_aplicacao], (err, result) => {
    if (err) {
      console.error('Erro ao registrar vacinação:', err); 
      return res.status(500).json({ erro: 'Erro ao registrar vacinação' });
    }

    res.json({ id: result.insertId, message: 'Vacinação registrada com sucesso!' });
  });
};

