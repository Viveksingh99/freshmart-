import { ICoupon } from '../models/Coupon.model';
export declare class CouponService {
    create(data: Partial<ICoupon>): Promise<import("mongoose").Document<unknown, {}, ICoupon, {}, {}> & ICoupon & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    update(id: string, data: Partial<ICoupon>): Promise<import("mongoose").Document<unknown, {}, ICoupon, {}, {}> & ICoupon & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    delete(id: string): Promise<import("mongoose").Document<unknown, {}, ICoupon, {}, {}> & ICoupon & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    getAll(): Promise<(import("mongoose").FlattenMaps<ICoupon> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    validate(code: string, orderAmount: number): Promise<import("mongoose").Document<unknown, {}, ICoupon, {}, {}> & ICoupon & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
}
export declare const couponService: CouponService;
//# sourceMappingURL=coupon.service.d.ts.map