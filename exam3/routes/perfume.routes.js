const express = require('express');
const {
  addService,
  getAll,
  getOne,
  updateProduct,
  deleteProduct
} = require('../services/parfium.service');

const { resolveproductId } = require('../middlewares/parfumeId.middlewares');

const router = express.Router();

router.post('/', addService);
router.get('/', getAll);
router.get('/:productId', resolveproductId, getOne);
router.patch('/:productId', updateProduct);
router.delete('/:productId', deleteProduct);

module.exports = router;