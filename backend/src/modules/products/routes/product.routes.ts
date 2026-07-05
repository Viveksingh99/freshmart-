import { Router } from 'express';
import { productController } from '../controllers/product.controller';
import { authenticate, authorize } from '../../../middleware/auth.middleware';
import { upload } from '../../../middleware/upload.middleware';

const router = Router();

router.get('/', productController.list);
router.get('/search', productController.search);
router.get('/home', productController.getHomeSections);
router.get('/slug/:slug', productController.getBySlug);
router.get('/:id', productController.getById);
router.get('/:id/related', productController.getRelated);
router.post('/:id/reviews', authenticate, productController.addReview);

router.post('/', authenticate, authorize('admin'), upload.array('images', 5), productController.create);
router.put('/:id', authenticate, authorize('admin'), upload.array('images', 5), productController.update);
router.delete('/:id', authenticate, authorize('admin'), productController.delete);

export default router;
