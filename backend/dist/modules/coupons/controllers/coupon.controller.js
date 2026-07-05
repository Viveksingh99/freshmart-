"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.couponController = exports.CouponController = void 0;
const coupon_service_1 = require("../services/coupon.service");
const helpers_1 = require("../../../utils/helpers");
const params_1 = require("../../../utils/params");
class CouponController {
    create = (0, helpers_1.asyncHandler)(async (req, res) => {
        const coupon = await coupon_service_1.couponService.create(req.body);
        (0, helpers_1.successResponse)(res, coupon, 'Coupon created', 201);
    });
    update = (0, helpers_1.asyncHandler)(async (req, res) => {
        const coupon = await coupon_service_1.couponService.update((0, params_1.getParam)(req, 'id'), req.body);
        (0, helpers_1.successResponse)(res, coupon, 'Coupon updated');
    });
    delete = (0, helpers_1.asyncHandler)(async (req, res) => {
        const coupon = await coupon_service_1.couponService.delete((0, params_1.getParam)(req, 'id'));
        (0, helpers_1.successResponse)(res, coupon, 'Coupon deleted');
    });
    getAll = (0, helpers_1.asyncHandler)(async (_req, res) => {
        const coupons = await coupon_service_1.couponService.getAll();
        (0, helpers_1.successResponse)(res, coupons);
    });
    validate = (0, helpers_1.asyncHandler)(async (req, res) => {
        const coupon = await coupon_service_1.couponService.validate(req.body.code, req.body.orderAmount);
        (0, helpers_1.successResponse)(res, coupon, 'Coupon is valid');
    });
}
exports.CouponController = CouponController;
exports.couponController = new CouponController();
//# sourceMappingURL=coupon.controller.js.map