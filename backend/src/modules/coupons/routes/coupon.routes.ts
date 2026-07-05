import { Router } from 'express';
import { couponController } from '../controllers/coupon.controller';
import { authenticate, authorize } from '../../../middleware/auth.middleware';

const router = Router();

router.post('/validate', authenticate, couponController.validate);

router.get('/', authenticate, authorize('admin'), couponController.getAll);
router.post('/', authenticate, authorize('admin'), couponController.create);
router.put('/:id', authenticate, authorize('admin'), couponController.update);
router.delete('/:id', authenticate, authorize('admin'), couponController.delete);

export default router;
