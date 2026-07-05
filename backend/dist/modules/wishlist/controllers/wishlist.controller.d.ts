import { Request, Response } from 'express';
export declare class WishlistController {
    getWishlist: (req: Request, res: Response, next: import("express").NextFunction) => void;
    addProduct: (req: Request, res: Response, next: import("express").NextFunction) => void;
    removeProduct: (req: Request, res: Response, next: import("express").NextFunction) => void;
    moveToCart: (req: Request, res: Response, next: import("express").NextFunction) => void;
}
export declare const wishlistController: WishlistController;
//# sourceMappingURL=wishlist.controller.d.ts.map