import { Router } from 'express';
import { userController } from '../controllers/user.controller';
import { authenticate, authorize } from '../../../middleware/auth.middleware';
import { upload } from '../../../middleware/upload.middleware';

const router = Router();

router.use(authenticate);

router.put('/profile', upload.single('profileImage'), userController.updateProfile);
router.post('/addresses', userController.addAddress);
router.put('/addresses/:addressId', userController.updateAddress);
router.delete('/addresses/:addressId', userController.deleteAddress);

router.get('/', authorize('admin'), userController.getAllUsers);
router.patch('/:id/block', authorize('admin'), userController.blockUser);

export default router;
