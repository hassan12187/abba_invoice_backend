const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const ctrl = require('../controllers/invoiceController');

router.post('/', auth, ctrl.create);
router.get('/', auth, ctrl.list);
router.get('/:id', auth, ctrl.get);
router.put('/:id', auth, ctrl.update);
router.delete('/:id', auth, ctrl.delete);

router.get('/:id/pdf', auth, ctrl.generatePDF);
router.get('/:id/htmlpdf', auth, ctrl.generateHTMLPDF);

module.exports = router;
