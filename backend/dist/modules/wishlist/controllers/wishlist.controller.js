"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.wishlistController = exports.WishlistController = void 0;
const wishlist_service_1 = require("../services/wishlist.service");
const helpers_1 = require("../../../utils/helpers");
const params_1 = require("../../../utils/params");
class WishlistController {
    getWishlist = (0, helpers_1.asyncHandler)(async (req, res) => {
        const wishlist = await wishlist_service_1.wishlistService.getWishlist(req.user.id);
        (0, helpers_1.successResponse)(res, wishlist);
    });
    addProduct = (0, helpers_1.asyncHandler)(async (req, res) => {
        const wishlist = await wishlist_service_1.wishlistService.addProduct(req.user.id, req.body.productId);
        (0, helpers_1.successResponse)(res, wishlist, 'Added to wishlist', 201);
    });
    removeProduct = (0, helpers_1.asyncHandler)(async (req, res) => {
        const wishlist = await wishlist_service_1.wishlistService.removeProduct(req.user.id, (0, params_1.getParam)(req, 'productId'));
        (0, helpers_1.successResponse)(res, wishlist, 'Removed from wishlist');
    });
    moveToCart = (0, helpers_1.asyncHandler)(async (req, res) => {
        const cart = await wishlist_service_1.wishlistService.moveToCart(req.user.id, (0, params_1.getParam)(req, 'productId'));
        (0, helpers_1.successResponse)(res, cart, 'Moved to cart');
    });
}
exports.WishlistController = WishlistController;
exports.wishlistController = new WishlistController();
//# sourceMappingURL=wishlist.controller.js.map