const express = require('express');
const router = express.Router();
const vacinasController = require('../controllers/vacinasController');

router.get('/', vacinasController.listar);
router.post('/', vacinasController.criar);

module.exports = router;
