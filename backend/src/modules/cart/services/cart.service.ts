import { Cart } from '../models/Cart.model';
import { Product } from '../../products/models/Product.model';
import { Coupon } from '../../coupons/models/Coupon.model';
import { AppError, getEffectivePrice, calculateDeliveryCharge, calculateTax } from '../../../utils/helpers';

export class CartService {
  async getCart(userId: string) {
    let cart = await Cart.findOne({ user: userId }).populate({
      path: 'items.product',
      select: 'name slug images price discountPrice stock unit brand',
    });

    if (!cart) {
      cart = await Cart.create({ user: userId, items: [] });
    }

    return this.formatCart(cart);
  }

  async addItem(userId: string, productId: string, quantity = 1) {
    const product = await Product.findOne({ _id: productId, isDeleted: false, isActive: true });
    if (!product) throw new AppError('Product not found', 404);
    if (product.stock < quantity) throw new AppError('Insufficient stock', 400);

    let cart = await Cart.findOne({ user: userId });
    if (!cart) cart = await Cart.create({ user: userId, items: [] });

    const price = getEffectivePrice(product.price, product.discountPrice);
    const existingItem = cart.items.find(
      (item) => item.product.toString() === productId && !item.savedForLater,
    );

    if (existingItem) {
      if (product.stock < existingItem.quantity + quantity) {
        throw new AppError('Insufficient stock', 400);
      }
      existingItem.quantity += quantity;
    } else {
      cart.items.push({ product: product._id, quantity, price, savedForLater: false });
    }

    await cart.save();
    return this.getCart(userId);
  }

  async updateQuantity(userId: string, itemId: string, quantity: number) {
    const cart = await Cart.findOne({ user: userId });
    if (!cart) throw new AppError('Cart not found', 404);

    const itemIndex = cart.items.findIndex((i) => String(i._id) === itemId);
    if (itemIndex === -1) throw new AppError('Cart item not found', 404);

    const item = cart.items[itemIndex];
    const product = await Product.findById(item.product);
    if (!product) throw new AppError('Product not found', 404);
    if (product.stock < quantity) throw new AppError('Insufficient stock', 400);

    cart.items[itemIndex].quantity = quantity;
    await cart.save();
    return this.getCart(userId);
  }

  async removeItem(userId: string, itemId: string) {
    const cart = await Cart.findOne({ user: userId });
    if (!cart) throw new AppError('Cart not found', 404);

    const itemIndex = cart.items.findIndex((i) => String(i._id) === itemId);
    if (itemIndex === -1) throw new AppError('Cart item not found', 404);

    cart.items.splice(itemIndex, 1);
    await cart.save();
    return this.getCart(userId);
  }

  async saveForLater(userId: string, itemId: string) {
    const cart = await Cart.findOne({ user: userId });
    if (!cart) throw new AppError('Cart not found', 404);

    const itemIndex = cart.items.findIndex((i) => String(i._id) === itemId);
    if (itemIndex === -1) throw new AppError('Cart item not found', 404);

    cart.items[itemIndex].savedForLater = true;
    await cart.save();
    return this.getCart(userId);
  }

  async moveToCart(userId: string, itemId: string) {
    const cart = await Cart.findOne({ user: userId });
    if (!cart) throw new AppError('Cart not found', 404);

    const itemIndex = cart.items.findIndex((i) => String(i._id) === itemId);
    if (itemIndex === -1) throw new AppError('Cart item not found', 404);

    cart.items[itemIndex].savedForLater = false;
    await cart.save();
    return this.getCart(userId);
  }

  async applyCoupon(userId: string, code: string) {
    const coupon = await Coupon.findOne({
      code: code.toUpperCase(),
      isActive: true,
      validFrom: { $lte: new Date() },
      validUntil: { $gte: new Date() },
    });

    if (!coupon) throw new AppError('Invalid or expired coupon', 400);
    if (coupon.usedCount >= coupon.usageLimit) throw new AppError('Coupon usage limit reached', 400);

    const cart = await Cart.findOne({ user: userId });
    if (!cart) throw new AppError('Cart not found', 404);

    cart.coupon = coupon._id;
    await cart.save();
    return this.getCart(userId);
  }

  async removeCoupon(userId: string) {
    const cart = await Cart.findOne({ user: userId });
    if (!cart) throw new AppError('Cart not found', 404);

    cart.coupon = undefined;
    await cart.save();
    return this.getCart(userId);
  }

  async clearCart(userId: string) {
    await Cart.findOneAndUpdate({ user: userId }, { items: [], coupon: undefined });
  }

  private async formatCart(cart: InstanceType<typeof Cart>) {
    await cart.populate({
      path: 'items.product',
      select: 'name slug images price discountPrice stock unit brand',
    });

    const activeItems = cart.items.filter((item) => !item.savedForLater);
    const savedItems = cart.items.filter((item) => item.savedForLater);

    const subtotal = activeItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    let discount = 0;
    let couponData = null;
    if (cart.coupon) {
      const coupon = await Coupon.findById(cart.coupon);
      if (coupon && subtotal >= coupon.minOrderAmount) {
        if (coupon.discountType === 'percentage') {
          discount = (subtotal * coupon.discountValue) / 100;
          if (coupon.maxDiscount) discount = Math.min(discount, coupon.maxDiscount);
        } else {
          discount = coupon.discountValue;
        }
        couponData = { code: coupon.code, discountType: coupon.discountType, discountValue: coupon.discountValue };
      }
    }

    const afterDiscount = subtotal - discount;
    const deliveryCharge = calculateDeliveryCharge(afterDiscount);
    const tax = calculateTax(afterDiscount);
    const total = afterDiscount + deliveryCharge + tax;

    return {
      _id: cart._id,
      items: activeItems,
      savedForLater: savedItems,
      coupon: couponData,
      summary: {
        subtotal: Math.round(subtotal * 100) / 100,
        discount: Math.round(discount * 100) / 100,
        deliveryCharge,
        tax,
        total: Math.round(total * 100) / 100,
        itemCount: activeItems.reduce((sum, item) => sum + item.quantity, 0),
      },
    };
  }
}

export const cartService = new CartService();
