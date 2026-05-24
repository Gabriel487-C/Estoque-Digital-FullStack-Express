const express = require('express');
const router = express.Router();
const controller = require('../controllers/itensController');

console.log("TESTE123");


router.post('/', controller.Criaritem);
router.get('/', controller.Listaritens);

router.patch('/:codigo/reduzir', controller.ReduzirQuantidade);
router.get('/marca/:marca', controller.ListaritensMarca);
router.get('/categoria/:categoria', controller.ListaritensCategoria);
router.get('/unidade/:unidade', controller.ListaritensUnidade);
router.get('/filtro', controller.FiltrarItens);

router.delete('/:codigo', controller.deletaritem);

module.exports = router;

//node \src\server.js