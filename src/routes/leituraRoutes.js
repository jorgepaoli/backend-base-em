const { Router } = require('express');
const LeituraController = require('../controllers/LeituraController');

const router = Router();

router.post('/', LeituraController.create);
router.get('/', LeituraController.getAll);
router.get('/:id', LeituraController.getById);
router.put('/:id', LeituraController.update);
router.delete('/:id', LeituraController.delete);
router.delete('/', LeituraController.deleteAll);

module.exports = router;