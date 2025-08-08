const express = require('express');
const router = express.Router();
const pessoasController = require('../controllers/pessoasController');

router.get('/', pessoasController.listar);
router.post('/', pessoasController.criar);

module.exports = router;
