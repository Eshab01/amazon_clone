import { Router } from 'express';
import { listProducts, getProduct } from '../controllers/productController.js';
import { listCategories } from '../controllers/productController.js';

const router = Router();

router.get('/', listProducts);
router.get('/categories', listCategories);    // must come before /:id
router.get('/:id', getProduct);

export default router;
