import { Coupon, ICoupon } from '../models/Coupon.model';
import { AppError } from '../../../utils/helpers';

export class CouponService {
  async create(data: Partial<ICoupon>) {
    const existing = await Coupon.findOne({ code: data.code?.toUpperCase() });
    if (existing) throw new AppError('Coupon code already exists', 409);
    return Coupon.create({ ...data, code: data.code!.toUpperCase() });
  }

  async update(id: string, data: Partial<ICoupon>) {
    const coupon = await Coupon.findByIdAndUpdate(id, data, { new: true });
    if (!coupon) throw new AppError('Coupon not found', 404);
    return coupon;
  }

  async delete(id: string) {
    const coupon = await Coupon.findByIdAndUpdate(id, { isActive: false }, { new: true });
    if (!coupon) throw new AppError('Coupon not found', 404);
    return coupon;
  }

  async getAll() {
    return Coupon.find().sort({ createdAt: -1 }).lean();
  }

  async validate(code: string, orderAmount: number) {
    const coupon = await Coupon.findOne({
      code: code.toUpperCase(),
      isActive: true,
      validFrom: { $lte: new Date() },
      validUntil: { $gte: new Date() },
    });

    if (!coupon) throw new AppError('Invalid or expired coupon', 400);
    if (coupon.usedCount >= coupon.usageLimit) throw new AppError('Coupon usage limit reached', 400);
    if (orderAmount < coupon.minOrderAmount) {
      throw new AppError(`Minimum order amount is ₹${coupon.minOrderAmount}`, 400);
    }

    return coupon;
  }
}

export const couponService = new CouponService();
