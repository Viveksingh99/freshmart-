import { Request, Response } from 'express';
import { wishlistService } from '../services/wishlist.service';
import { asyncHandler, successResponse } from '../../../utils/helpers';
import { getParam } from '../../../utils/params';

export class WishlistController {
  getWishlist = asyncHandler(async (req: Request, res: Response) => {
    const wishlist = await wishlistService.getWishlist(req.user!.id);
    successResponse(res, wishlist);
  });

  addProduct = asyncHandler(async (req: Request, res: Response) => {
    const wishlist = await wishlistService.addProduct(req.user!.id, req.body.productId);
    successResponse(res, wishlist, 'Added to wishlist', 201);
  });

  removeProduct = asyncHandler(async (req: Request, res: Response) => {
    const wishlist = await wishlistService.removeProduct(req.user!.id, getParam(req, 'productId'));
    successResponse(res, wishlist, 'Removed from wishlist');
  });

  moveToCart = asyncHandler(async (req: Request, res: Response) => {
    const cart = await wishlistService.moveToCart(req.user!.id, getParam(req, 'productId'));
    successResponse(res, cart, 'Moved to cart');
  });
}

export const wishlistController = new WishlistController();
