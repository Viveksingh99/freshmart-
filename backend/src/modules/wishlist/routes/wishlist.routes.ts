import { Router } from 'express';
import { wishlistController } from '../controllers/wishlist.controller';
import { authenticate } from '../../../middleware/auth.middleware';

const router = Router();

router.use(authenticate);

router.get('/', wishlistController.getWishlist);
router.post('/', wishlistController.addProduct);
router.delete('/:productId', wishlistController.removeProduct);
router.post('/:productId/move-to-cart', wishlistController.moveToCart);

export default router;
