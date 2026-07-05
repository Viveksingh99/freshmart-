"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cartController = exports.CartController = void 0;
const cart_service_1 = require("../services/cart.service");
const helpers_1 = require("../../../utils/helpers");
const params_1 = require("../../../utils/params");
class CartController {
    getCart = (0, helpers_1.asyncHandler)(async (req, res) => {
        const cart = await cart_service_1.cartService.getCart(req.user.id);
        (0, helpers_1.successResponse)(res, cart);
    });
    addItem = (0, helpers_1.asyncHandler)(async (req, res) => {
        const cart = await cart_service_1.cartService.addItem(req.user.id, req.body.productId, req.body.quantity);
        (0, helpers_1.successResponse)(res, cart, 'Item added to cart', 201);
    });
    updateQuantity = (0, helpers_1.asyncHandler)(async (req, res) => {
        const cart = await cart_service_1.cartService.updateQuantity(req.user.id, (0, params_1.getParam)(req, 'itemId'), req.body.quantity);
        (0, helpers_1.successResponse)(res, cart, 'Quantity updated');
    });
    removeItem = (0, helpers_1.asyncHandler)(async (req, res) => {
        const cart = await cart_service_1.cartService.removeItem(req.user.id, (0, params_1.getParam)(req, 'itemId'));
        (0, helpers_1.successResponse)(res, cart, 'Item removed');
    });
    saveForLater = (0, helpers_1.asyncHandler)(async (req, res) => {
        const cart = await cart_service_1.cartService.saveForLater(req.user.id, (0, params_1.getParam)(req, 'itemId'));
        (0, helpers_1.successResponse)(res, cart, 'Item saved for later');
    });
    moveToCart = (0, helpers_1.asyncHandler)(async (req, res) => {
        const cart = await cart_service_1.cartService.moveToCart(req.user.id, (0, params_1.getParam)(req, 'itemId'));
        (0, helpers_1.successResponse)(res, cart, 'Item moved to cart');
    });
    applyCoupon = (0, helpers_1.asyncHandler)(async (req, res) => {
        const cart = await cart_service_1.cartService.applyCoupon(req.user.id, req.body.code);
        (0, helpers_1.successResponse)(res, cart, 'Coupon applied');
    });
    removeCoupon = (0, helpers_1.asyncHandler)(async (req, res) => {
        const cart = await cart_service_1.cartService.removeCoupon(req.user.id);
        (0, helpers_1.successResponse)(res, cart, 'Coupon removed');
    });
}
exports.CartController = CartController;
exports.cartController = new CartController();
//# sourceMappingURL=cart.controller.js.map