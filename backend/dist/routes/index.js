"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_routes_1 = __importDefault(require("../modules/auth/routes/auth.routes"));
const product_routes_1 = __importDefault(require("../modules/products/routes/product.routes"));
const category_routes_1 = __importDefault(require("../modules/categories/routes/category.routes"));
const cart_routes_1 = __importDefault(require("../modules/cart/routes/cart.routes"));
const wishlist_routes_1 = __importDefault(require("../modules/wishlist/routes/wishlist.routes"));
const order_routes_1 = __importDefault(require("../modules/orders/routes/order.routes"));
const user_routes_1 = __importDefault(require("../modules/users/routes/user.routes"));
const coupon_routes_1 = __importDefault(require("../modules/coupons/routes/coupon.routes"));
const admin_routes_1 = __importDefault(require("../modules/admin/routes/admin.routes"));
const router = (0, express_1.Router)();
router.use('/auth', auth_routes_1.default);
router.use('/products', product_routes_1.default);
router.use('/categories', category_routes_1.default);
router.use('/cart', cart_routes_1.default);
router.use('/wishlist', wishlist_routes_1.default);
router.use('/orders', order_routes_1.default);
router.use('/users', user_routes_1.default);
router.use('/coupons', coupon_routes_1.default);
router.use('/admin', admin_routes_1.default);
exports.default = router;
//# sourceMappingURL=index.js.map