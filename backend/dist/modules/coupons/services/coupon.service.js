"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.couponService = exports.CouponService = void 0;
const Coupon_model_1 = require("../models/Coupon.model");
const helpers_1 = require("../../../utils/helpers");
class CouponService {
    async create(data) {
        const existing = await Coupon_model_1.Coupon.findOne({ code: data.code?.toUpperCase() });
        if (existing)
            throw new helpers_1.AppError('Coupon code already exists', 409);
        return Coupon_model_1.Coupon.create({ ...data, code: data.code.toUpperCase() });
    }
    async update(id, data) {
        const coupon = await Coupon_model_1.Coupon.findByIdAndUpdate(id, data, { new: true });
        if (!coupon)
            throw new helpers_1.AppError('Coupon not found', 404);
        return coupon;
    }
    async delete(id) {
        const coupon = await Coupon_model_1.Coupon.findByIdAndUpdate(id, { isActive: false }, { new: true });
        if (!coupon)
            throw new helpers_1.AppError('Coupon not found', 404);
        return coupon;
    }
    async getAll() {
        return Coupon_model_1.Coupon.find().sort({ createdAt: -1 }).lean();
    }
    async validate(code, orderAmount) {
        const coupon = await Coupon_model_1.Coupon.findOne({
            code: code.toUpperCase(),
            isActive: true,
            validFrom: { $lte: new Date() },
            validUntil: { $gte: new Date() },
        });
        if (!coupon)
            throw new helpers_1.AppError('Invalid or expired coupon', 400);
        if (coupon.usedCount >= coupon.usageLimit)
            throw new helpers_1.AppError('Coupon usage limit reached', 400);
        if (orderAmount < coupon.minOrderAmount) {
            throw new helpers_1.AppError(`Minimum order amount is ₹${coupon.minOrderAmount}`, 400);
        }
        return coupon;
    }
}
exports.CouponService = CouponService;
exports.couponService = new CouponService();
//# sourceMappingURL=coupon.service.js.map