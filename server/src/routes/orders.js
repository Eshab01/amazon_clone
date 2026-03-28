import { Router } from 'express';
import {
  placeOrder,
  getOrder,
  listOrders,
} from '../controllers/orderController.js';

const router = Router();

router.post('/', placeOrder);
router.get('/', listOrders);
router.get('/:id', getOrder);

export default router;
