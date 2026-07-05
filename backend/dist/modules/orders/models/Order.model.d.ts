import mongoose, { Document } from 'mongoose';
export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
export type PaymentMethod = 'cod' | 'razorpay' | 'upi' | 'credit_card' | 'debit_card';
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded';
export interface IOrderItem {
    product: mongoose.Types.ObjectId;
    name: string;
    image: string;
    price: number;
    quantity: number;
    unit: string;
}
export interface IOrder extends Document {
    orderNumber: string;
    user: mongoose.Types.ObjectId;
    items: IOrderItem[];
    shippingAddress: {
        fullName: string;
        phone: string;
        addressLine1: string;
        addressLine2?: string;
        city: string;
        state: string;
        pincode: string;
    };
    subtotal: number;
    discount: number;
    deliveryCharge: number;
    tax: number;
    total: number;
    coupon?: mongoose.Types.ObjectId;
    couponCode?: string;
    paymentMethod: PaymentMethod;
    paymentStatus: PaymentStatus;
    razorpayOrderId?: string;
    razorpayPaymentId?: string;
    status: OrderStatus;
    statusHistory: {
        status: OrderStatus;
        timestamp: Date;
        note?: string;
    }[];
    trackingNumber?: string;
    invoiceUrl?: string;
    notes?: string;
    createdAt: Date;
    updatedAt: Date;
}
export declare const Order: mongoose.Model<IOrder, {}, {}, {}, mongoose.Document<unknown, {}, IOrder, {}, {}> & IOrder & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=Order.model.d.ts.map