import { Router } from 'express';
import authRoutes from '../modules/auth/routes/auth.routes';
import productRoutes from '../modules/products/routes/product.routes';
import categoryRoutes from '../modules/categories/routes/category.routes';
import cartRoutes from '../modules/cart/routes/cart.routes';
import wishlistRoutes from '../modules/wishlist/routes/wishlist.routes';
import orderRoutes from '../modules/orders/routes/order.routes';
import userRoutes from '../modules/users/routes/user.routes';
import couponRoutes from '../modules/coupons/routes/coupon.routes';
import adminRoutes from '../modules/admin/routes/admin.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/products', productRoutes);
router.use('/categories', categoryRoutes);
router.use('/cart', cartRoutes);
router.use('/wishlist', wishlistRoutes);
router.use('/orders', orderRoutes);
router.use('/users', userRoutes);
router.use('/coupons', couponRoutes);
router.use('/admin', adminRoutes);

export default router;
