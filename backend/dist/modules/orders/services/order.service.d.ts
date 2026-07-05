import { IOrder, OrderStatus } from '../models/Order.model';
export declare class OrderService {
    createOrder(userId: string, data: {
        addressId?: string;
        shippingAddress?: IOrder['shippingAddress'];
        paymentMethod: IOrder['paymentMethod'];
        notes?: string;
    }): Promise<import("mongoose").Document<unknown, {}, IOrder, {}, {}> & IOrder & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    verifyPayment(orderId: string, razorpayPaymentId: string, razorpaySignature: string): Promise<import("mongoose").Document<unknown, {}, IOrder, {}, {}> & IOrder & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    private confirmOrder;
    getUserOrders(userId: string, page?: number, limit?: number): Promise<{
        orders: (import("mongoose").FlattenMaps<IOrder> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        total: number;
        page: number;
        limit: number;
    }>;
    getOrderByNumber(orderNumber: string, userId?: string): Promise<import("mongoose").Document<unknown, {}, IOrder, {}, {}> & IOrder & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    updateStatus(orderId: string, status: OrderStatus, note?: string): Promise<import("mongoose").Document<unknown, {}, IOrder, {}, {}> & IOrder & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    getAllOrders(page?: number, limit?: number, status?: OrderStatus): Promise<{
        orders: (import("mongoose").FlattenMaps<IOrder> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        total: number;
        page: number;
        limit: number;
    }>;
}
export declare const orderService: OrderService;
//# sourceMappingURL=order.service.d.ts.map