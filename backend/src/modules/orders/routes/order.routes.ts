import { Router } from 'express';
import { orderController } from '../controllers/order.controller';
import { authenticate, authorize } from '../../../middleware/auth.middleware';

const router = Router();

router.use(authenticate);

router.get('/admin/all', authorize('admin'), orderController.getAllOrders);
router.patch('/admin/:id/status', authorize('admin'), orderController.updateStatus);

router.post('/', orderController.create);
router.post('/verify-payment', orderController.verifyPayment);
router.get('/', orderController.getUserOrders);
router.get('/:orderNumber', orderController.getOrder);

export default router;
