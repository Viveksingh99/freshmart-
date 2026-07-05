import { Request, Response } from 'express';
import { couponService } from '../services/coupon.service';
import { asyncHandler, successResponse } from '../../../utils/helpers';
import { getParam } from '../../../utils/params';

export class CouponController {
  create = asyncHandler(async (req: Request, res: Response) => {
    const coupon = await couponService.create(req.body);
    successResponse(res, coupon, 'Coupon created', 201);
  });

  update = asyncHandler(async (req: Request, res: Response) => {
    const coupon = await couponService.update(getParam(req, 'id'), req.body);
    successResponse(res, coupon, 'Coupon updated');
  });

  delete = asyncHandler(async (req: Request, res: Response) => {
    const coupon = await couponService.delete(getParam(req, 'id'));
    successResponse(res, coupon, 'Coupon deleted');
  });

  getAll = asyncHandler(async (_req: Request, res: Response) => {
    const coupons = await couponService.getAll();
    successResponse(res, coupons);
  });

  validate = asyncHandler(async (req: Request, res: Response) => {
    const coupon = await couponService.validate(req.body.code, req.body.orderAmount);
    successResponse(res, coupon, 'Coupon is valid');
  });
}

export const couponController = new CouponController();
