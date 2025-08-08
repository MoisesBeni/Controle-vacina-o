const express = require('express');
const router = express.Router();
const vacinacoesController = require('../controllers/vacinacoesController');

router.get('/', vacinacoesController.listar);
router.post('/', vacinacoesController.criar);

module.exports = router;
