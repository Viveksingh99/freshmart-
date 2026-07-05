import Razorpay from 'razorpay';
import crypto from 'crypto';
import { Order, IOrder, OrderStatus } from '../models/Order.model';
import { Product } from '../../products/models/Product.model';
import { User } from '../../users/models/User.model';
import { Coupon } from '../../coupons/models/Coupon.model';
import { cartService } from '../../cart/services/cart.service';
import { AppError, generateOrderNumber } from '../../../utils/helpers';
import { sendEmail, emailTemplates } from '../../../config/email';
import { config } from '../../../config';

const razorpay = config.razorpay.keyId
  ? new Razorpay({ key_id: config.razorpay.keyId, key_secret: config.razorpay.keySecret })
  : null;

export class OrderService {
  async createOrder(
    userId: string,
    data: {
      addressId?: string;
      shippingAddress?: IOrder['shippingAddress'];
      paymentMethod: IOrder['paymentMethod'];
      notes?: string;
    },
  ) {
    const user = await User.findById(userId);
    if (!user) throw new AppError('User not found', 404);

    const cart = await cartService.getCart(userId);
    if (!cart.items.length) throw new AppError('Cart is empty', 400);

    let shippingAddress = data.shippingAddress;
    if (data.addressId) {
      const address = user.addresses.find((a) => a._id?.toString() === data.addressId);
      if (!address) throw new AppError('Address not found', 404);
      shippingAddress = {
        fullName: address.fullName,
        phone: address.phone,
        addressLine1: address.addressLine1,
        addressLine2: address.addressLine2,
        city: address.city,
        state: address.state,
        pincode: address.pincode,
      };
    }

    if (!shippingAddress) throw new AppError('Shipping address is required', 400);

    for (const item of cart.items) {
      const product = await Product.findById(item.product);
      if (!product || product.stock < item.quantity) {
        throw new AppError(`Insufficient stock for ${product?.name || 'a product'}`, 400);
      }
    }

    const orderItems = cart.items.map((item) => {
      const product = item.product as unknown as {
        _id: string;
        name: string;
        images: string[];
        unit: string;
      };
      return {
        product: product._id,
        name: product.name,
        image: product.images[0] || '',
        price: item.price,
        quantity: item.quantity,
        unit: product.unit,
      };
    });

    const order = await Order.create({
      orderNumber: generateOrderNumber(),
      user: userId,
      items: orderItems,
      shippingAddress,
      subtotal: cart.summary.subtotal,
      discount: cart.summary.discount,
      deliveryCharge: cart.summary.deliveryCharge,
      tax: cart.summary.tax,
      total: cart.summary.total,
      couponCode: cart.coupon?.code,
      paymentMethod: data.paymentMethod,
      paymentStatus: data.paymentMethod === 'cod' ? 'pending' : 'pending',
      status: 'pending',
      statusHistory: [{ status: 'pending', timestamp: new Date() }],
      notes: data.notes,
    });

    if (data.paymentMethod !== 'cod' && razorpay) {
      const razorpayOrder = await razorpay.orders.create({
        amount: Math.round(order.total * 100),
        currency: 'INR',
        receipt: order.orderNumber,
      });
      order.razorpayOrderId = razorpayOrder.id;
      await order.save();
    }

    if (data.paymentMethod === 'cod') {
      await this.confirmOrder(order._id.toString());
    }

    return order;
  }

  async verifyPayment(orderId: string, razorpayPaymentId: string, razorpaySignature: string) {
    const order = await Order.findById(orderId);
    if (!order) throw new AppError('Order not found', 404);

    const body = order.razorpayOrderId + '|' + razorpayPaymentId;
    const expectedSignature = crypto
      .createHmac('sha256', config.razorpay.keySecret)
      .update(body)
      .digest('hex');

    if (expectedSignature !== razorpaySignature) {
      order.paymentStatus = 'failed';
      await order.save();
      throw new AppError('Payment verification failed', 400);
    }

    order.razorpayPaymentId = razorpayPaymentId;
    await this.confirmOrder(orderId);
    return order;
  }

  private async confirmOrder(orderId: string) {
    const order = await Order.findById(orderId).populate('user', 'name email');
    if (!order) throw new AppError('Order not found', 404);

    for (const item of order.items) {
      await Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } });
    }

    if (order.couponCode) {
      await Coupon.findOneAndUpdate({ code: order.couponCode }, { $inc: { usedCount: 1 } });
    }

    order.paymentStatus = order.paymentMethod === 'cod' ? 'pending' : 'paid';
    order.status = 'processing';
    order.statusHistory.push({ status: 'processing', timestamp: new Date() });
    await order.save();

    await cartService.clearCart(order.user.toString());

    const user = order.user as unknown as { name: string; email: string };
    const emailContent = emailTemplates.orderConfirmation(user.name, order.orderNumber, order.total);
    await sendEmail({ to: user.email, ...emailContent });

    return order;
  }

  async getUserOrders(userId: string, page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    const [orders, total] = await Promise.all([
      Order.find({ user: userId }).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      Order.countDocuments({ user: userId }),
    ]);
    return { orders, total, page, limit };
  }

  async getOrderByNumber(orderNumber: string, userId?: string) {
    const query: Record<string, unknown> = { orderNumber };
    if (userId) query.user = userId;

    const order = await Order.findOne(query).populate('user', 'name email phone');
    if (!order) throw new AppError('Order not found', 404);
    return order;
  }

  async updateStatus(orderId: string, status: OrderStatus, note?: string) {
    const order = await Order.findById(orderId);
    if (!order) throw new AppError('Order not found', 404);

    order.status = status;
    order.statusHistory.push({ status, timestamp: new Date(), note });
    await order.save();
    return order;
  }

  async getAllOrders(page = 1, limit = 20, status?: OrderStatus) {
    const skip = (page - 1) * limit;
    const query: Record<string, unknown> = {};
    if (status) query.status = status;

    const [orders, total] = await Promise.all([
      Order.find(query)
        .populate('user', 'name email')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Order.countDocuments(query),
    ]);

    return { orders, total, page, limit };
  }
}

export const orderService = new OrderService();
