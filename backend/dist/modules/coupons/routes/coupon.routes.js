"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const coupon_controller_1 = require("../controllers/coupon.controller");
const auth_middleware_1 = require("../../../middleware/auth.middleware");
const router = (0, express_1.Router)();
router.post('/validate', auth_middleware_1.authenticate, coupon_controller_1.couponController.validate);
router.get('/', auth_middleware_1.authenticate, (0, auth_middleware_1.authorize)('admin'), coupon_controller_1.couponController.getAll);
router.post('/', auth_middleware_1.authenticate, (0, auth_middleware_1.authorize)('admin'), coupon_controller_1.couponController.create);
router.put('/:id', auth_middleware_1.authenticate, (0, auth_middleware_1.authorize)('admin'), coupon_controller_1.couponController.update);
router.delete('/:id', auth_middleware_1.authenticate, (0, auth_middleware_1.authorize)('admin'), coupon_controller_1.couponController.delete);
exports.default = router;
//# sourceMappingURL=coupon.routes.js.map