import { Wishlist } from '../models/Wishlist.model';
import { Product } from '../../products/models/Product.model';
import { AppError } from '../../../utils/helpers';

export class WishlistService {
  async getWishlist(userId: string) {
    let wishlist = await Wishlist.findOne({ user: userId }).populate({
      path: 'products',
      select: 'name slug images price discountPrice stock unit brand rating',
      match: { isDeleted: false, isActive: true },
    });

    if (!wishlist) {
      wishlist = await Wishlist.create({ user: userId, products: [] });
    }

    return wishlist;
  }

  async addProduct(userId: string, productId: string) {
    const product = await Product.findOne({ _id: productId, isDeleted: false, isActive: true });
    if (!product) throw new AppError('Product not found', 404);

    let wishlist = await Wishlist.findOne({ user: userId });
    if (!wishlist) wishlist = await Wishlist.create({ user: userId, products: [] });

    if (wishlist.products.some((p) => p.toString() === productId)) {
      throw new AppError('Product already in wishlist', 409);
    }

    wishlist.products.push(product._id);
    await wishlist.save();
    return this.getWishlist(userId);
  }

  async removeProduct(userId: string, productId: string) {
    const wishlist = await Wishlist.findOne({ user: userId });
    if (!wishlist) throw new AppError('Wishlist not found', 404);

    wishlist.products = wishlist.products.filter((p) => p.toString() !== productId);
    await wishlist.save();
    return this.getWishlist(userId);
  }

  async moveToCart(userId: string, productId: string) {
    const { cartService } = await import('../../cart/services/cart.service');
    await this.removeProduct(userId, productId);
    return cartService.addItem(userId, productId);
  }
}

export const wishlistService = new WishlistService();
