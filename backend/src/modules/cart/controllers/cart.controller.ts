import { Request, Response } from 'express';
import { cartService } from '../services/cart.service';
import { asyncHandler, successResponse } from '../../../utils/helpers';
import { getParam } from '../../../utils/params';

export class CartController {
  getCart = asyncHandler(async (req: Request, res: Response) => {
    const cart = await cartService.getCart(req.user!.id);
    successResponse(res, cart);
  });

  addItem = asyncHandler(async (req: Request, res: Response) => {
    const cart = await cartService.addItem(req.user!.id, req.body.productId, req.body.quantity);
    successResponse(res, cart, 'Item added to cart', 201);
  });

  updateQuantity = asyncHandler(async (req: Request, res: Response) => {
    const cart = await cartService.updateQuantity(req.user!.id, getParam(req, 'itemId'), req.body.quantity);
    successResponse(res, cart, 'Quantity updated');
  });

  removeItem = asyncHandler(async (req: Request, res: Response) => {
    const cart = await cartService.removeItem(req.user!.id, getParam(req, 'itemId'));
    successResponse(res, cart, 'Item removed');
  });

  saveForLater = asyncHandler(async (req: Request, res: Response) => {
    const cart = await cartService.saveForLater(req.user!.id, getParam(req, 'itemId'));
    successResponse(res, cart, 'Item saved for later');
  });

  moveToCart = asyncHandler(async (req: Request, res: Response) => {
    const cart = await cartService.moveToCart(req.user!.id, getParam(req, 'itemId'));
    successResponse(res, cart, 'Item moved to cart');
  });

  applyCoupon = asyncHandler(async (req: Request, res: Response) => {
    const cart = await cartService.applyCoupon(req.user!.id, req.body.code);
    successResponse(res, cart, 'Coupon applied');
  });

  removeCoupon = asyncHandler(async (req: Request, res: Response) => {
    const cart = await cartService.removeCoupon(req.user!.id);
    successResponse(res, cart, 'Coupon removed');
  });
}

export const cartController = new CartController();
