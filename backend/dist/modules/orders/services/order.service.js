"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.orderService = exports.OrderService = void 0;
const razorpay_1 = __importDefault(require("razorpay"));
const crypto_1 = __importDefault(require("crypto"));
const Order_model_1 = require("../models/Order.model");
const Product_model_1 = require("../../products/models/Product.model");
const User_model_1 = require("../../users/models/User.model");
const Coupon_model_1 = require("../../coupons/models/Coupon.model");
const cart_service_1 = require("../../cart/services/cart.service");
const helpers_1 = require("../../../utils/helpers");
const email_1 = require("../../../config/email");
const config_1 = require("../../../config");
const razorpay = config_1.config.razorpay.keyId
    ? new razorpay_1.default({ key_id: config_1.config.razorpay.keyId, key_secret: config_1.config.razorpay.keySecret })
    : null;
class OrderService {
    async createOrder(userId, data) {
        const user = await User_model_1.User.findById(userId);
        if (!user)
            throw new helpers_1.AppError('User not found', 404);
        const cart = await cart_service_1.cartService.getCart(userId);
        if (!cart.items.length)
            throw new helpers_1.AppError('Cart is empty', 400);
        let shippingAddress = data.shippingAddress;
        if (data.addressId) {
            const address = user.addresses.find((a) => a._id?.toString() === data.addressId);
            if (!address)
                throw new helpers_1.AppError('Address not found', 404);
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
        if (!shippingAddress)
            throw new helpers_1.AppError('Shipping address is required', 400);
        for (const item of cart.items) {
            const product = await Product_model_1.Product.findById(item.product);
            if (!product || product.stock < item.quantity) {
                throw new helpers_1.AppError(`Insufficient stock for ${product?.name || 'a product'}`, 400);
            }
        }
        const orderItems = cart.items.map((item) => {
            const product = item.product;
            return {
                product: product._id,
                name: product.name,
                image: product.images[0] || '',
                price: item.price,
                quantity: item.quantity,
                unit: product.unit,
            };
        });
        const order = await Order_model_1.Order.create({
            orderNumber: (0, helpers_1.generateOrderNumber)(),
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
    async verifyPayment(orderId, razorpayPaymentId, razorpaySignature) {
        const order = await Order_model_1.Order.findById(orderId);
        if (!order)
            throw new helpers_1.AppError('Order not found', 404);
        const body = order.razorpayOrderId + '|' + razorpayPaymentId;
        const expectedSignature = crypto_1.default
            .createHmac('sha256', config_1.config.razorpay.keySecret)
            .update(body)
            .digest('hex');
        if (expectedSignature !== razorpaySignature) {
            order.paymentStatus = 'failed';
            await order.save();
            throw new helpers_1.AppError('Payment verification failed', 400);
        }
        order.razorpayPaymentId = razorpayPaymentId;
        await this.confirmOrder(orderId);
        return order;
    }
    async confirmOrder(orderId) {
        const order = await Order_model_1.Order.findById(orderId).populate('user', 'name email');
        if (!order)
            throw new helpers_1.AppError('Order not found', 404);
        for (const item of order.items) {
            await Product_model_1.Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } });
        }
        if (order.couponCode) {
            await Coupon_model_1.Coupon.findOneAndUpdate({ code: order.couponCode }, { $inc: { usedCount: 1 } });
        }
        order.paymentStatus = order.paymentMethod === 'cod' ? 'pending' : 'paid';
        order.status = 'processing';
        order.statusHistory.push({ status: 'processing', timestamp: new Date() });
        await order.save();
        await cart_service_1.cartService.clearCart(order.user.toString());
        const user = order.user;
        const emailContent = email_1.emailTemplates.orderConfirmation(user.name, order.orderNumber, order.total);
        await (0, email_1.sendEmail)({ to: user.email, ...emailContent });
        return order;
    }
    async getUserOrders(userId, page = 1, limit = 10) {
        const skip = (page - 1) * limit;
        const [orders, total] = await Promise.all([
            Order_model_1.Order.find({ user: userId }).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
            Order_model_1.Order.countDocuments({ user: userId }),
        ]);
        return { orders, total, page, limit };
    }
    async getOrderByNumber(orderNumber, userId) {
        const query = { orderNumber };
        if (userId)
            query.user = userId;
        const order = await Order_model_1.Order.findOne(query).populate('user', 'name email phone');
        if (!order)
            throw new helpers_1.AppError('Order not found', 404);
        return order;
    }
    async updateStatus(orderId, status, note) {
        const order = await Order_model_1.Order.findById(orderId);
        if (!order)
            throw new helpers_1.AppError('Order not found', 404);
        order.status = status;
        order.statusHistory.push({ status, timestamp: new Date(), note });
        await order.save();
        return order;
    }
    async getAllOrders(page = 1, limit = 20, status) {
        const skip = (page - 1) * limit;
        const query = {};
        if (status)
            query.status = status;
        const [orders, total] = await Promise.all([
            Order_model_1.Order.find(query)
                .populate('user', 'name email')
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit)
                .lean(),
            Order_model_1.Order.countDocuments(query),
        ]);
        return { orders, total, page, limit };
    }
}
exports.OrderService = OrderService;
exports.orderService = new OrderService();
//# sourceMappingURL=order.service.js.map