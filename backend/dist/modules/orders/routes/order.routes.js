"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const order_controller_1 = require("../controllers/order.controller");
const auth_middleware_1 = require("../../../middleware/auth.middleware");
const router = (0, express_1.Router)();
router.use(auth_middleware_1.authenticate);
router.get('/admin/all', (0, auth_middleware_1.authorize)('admin'), order_controller_1.orderController.getAllOrders);
router.patch('/admin/:id/status', (0, auth_middleware_1.authorize)('admin'), order_controller_1.orderController.updateStatus);
router.post('/', order_controller_1.orderController.create);
router.post('/verify-payment', order_controller_1.orderController.verifyPayment);
router.get('/', order_controller_1.orderController.getUserOrders);
router.get('/:orderNumber', order_controller_1.orderController.getOrder);
exports.default = router;
//# sourceMappingURL=order.routes.js.map