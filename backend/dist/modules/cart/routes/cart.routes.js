"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const cart_controller_1 = require("../controllers/cart.controller");
const auth_middleware_1 = require("../../../middleware/auth.middleware");
const router = (0, express_1.Router)();
router.use(auth_middleware_1.authenticate);
router.get('/', cart_controller_1.cartController.getCart);
router.post('/items', cart_controller_1.cartController.addItem);
router.put('/items/:itemId', cart_controller_1.cartController.updateQuantity);
router.delete('/items/:itemId', cart_controller_1.cartController.removeItem);
router.post('/items/:itemId/save-for-later', cart_controller_1.cartController.saveForLater);
router.post('/items/:itemId/move-to-cart', cart_controller_1.cartController.moveToCart);
router.post('/coupon', cart_controller_1.cartController.applyCoupon);
router.delete('/coupon', cart_controller_1.cartController.removeCoupon);
exports.default = router;
//# sourceMappingURL=cart.routes.js.map