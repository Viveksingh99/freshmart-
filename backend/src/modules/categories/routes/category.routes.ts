import { Router } from 'express';
import { categoryController } from '../controllers/category.controller';
import { authenticate, authorize } from '../../../middleware/auth.middleware';
import { upload } from '../../../middleware/upload.middleware';

const router = Router();

router.get('/', categoryController.getAll);
router.get('/tree', categoryController.getWithSubcategories);
router.get('/slug/:slug', categoryController.getBySlug);

router.post('/', authenticate, authorize('admin'), upload.single('image'), categoryController.create);
router.put('/:id', authenticate, authorize('admin'), upload.single('image'), categoryController.update);
router.delete('/:id', authenticate, authorize('admin'), categoryController.delete);

export default router;
