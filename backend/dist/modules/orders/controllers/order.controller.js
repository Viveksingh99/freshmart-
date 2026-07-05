"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.orderController = exports.OrderController = void 0;
const order_service_1 = require("../services/order.service");
const helpers_1 = require("../../../utils/helpers");
const params_1 = require("../../../utils/params");
class OrderController {
    create = (0, helpers_1.asyncHandler)(async (req, res) => {
        const order = await order_service_1.orderService.createOrder(req.user.id, req.body);
        (0, helpers_1.successResponse)(res, order, 'Order placed successfully', 201);
    });
    verifyPayment = (0, helpers_1.asyncHandler)(async (req, res) => {
        const order = await order_service_1.orderService.verifyPayment(req.body.orderId, req.body.razorpayPaymentId, req.body.razorpaySignature);
        (0, helpers_1.successResponse)(res, order, 'Payment verified');
    });
    getUserOrders = (0, helpers_1.asyncHandler)(async (req, res) => {
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;
        const result = await order_service_1.orderService.getUserOrders(req.user.id, page, limit);
        (0, helpers_1.paginatedResponse)(res, result.orders, result.total, page, limit);
    });
    getOrder = (0, helpers_1.asyncHandler)(async (req, res) => {
        const isAdmin = req.user.role === 'admin';
        const order = await order_service_1.orderService.getOrderByNumber((0, params_1.getParam)(req, 'orderNumber'), isAdmin ? undefined : req.user.id);
        (0, helpers_1.successResponse)(res, order);
    });
    updateStatus = (0, helpers_1.asyncHandler)(async (req, res) => {
        const order = await order_service_1.orderService.updateStatus((0, params_1.getParam)(req, 'id'), req.body.status, req.body.note);
        (0, helpers_1.successResponse)(res, order, 'Order status updated');
    });
    getAllOrders = (0, helpers_1.asyncHandler)(async (req, res) => {
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 20;
        const result = await order_service_1.orderService.getAllOrders(page, limit, req.query.status);
        (0, helpers_1.paginatedResponse)(res, result.orders, result.total, page, limit);
    });
}
exports.OrderController = OrderController;
exports.orderController = new OrderController();
//# sourceMappingURL=order.controller.js.map