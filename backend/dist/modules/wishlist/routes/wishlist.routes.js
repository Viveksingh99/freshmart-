"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const wishlist_controller_1 = require("../controllers/wishlist.controller");
const auth_middleware_1 = require("../../../middleware/auth.middleware");
const router = (0, express_1.Router)();
router.use(auth_middleware_1.authenticate);
router.get('/', wishlist_controller_1.wishlistController.getWishlist);
router.post('/', wishlist_controller_1.wishlistController.addProduct);
router.delete('/:productId', wishlist_controller_1.wishlistController.removeProduct);
router.post('/:productId/move-to-cart', wishlist_controller_1.wishlistController.moveToCart);
exports.default = router;
//# sourceMappingURL=wishlist.routes.js.map