import { Router } from 'express';
import { cartController } from '../controllers/cart.controller';
import { authenticate } from '../../../middleware/auth.middleware';

const router = Router();

router.use(authenticate);

router.get('/', cartController.getCart);
router.post('/items', cartController.addItem);
router.put('/items/:itemId', cartController.updateQuantity);
router.delete('/items/:itemId', cartController.removeItem);
router.post('/items/:itemId/save-for-later', cartController.saveForLater);
router.post('/items/:itemId/move-to-cart', cartController.moveToCart);
router.post('/coupon', cartController.applyCoupon);
router.delete('/coupon', cartController.removeCoupon);

export default router;
