import { Request, Response } from 'express';
export declare class CartController {
    getCart: (req: Request, res: Response, next: import("express").NextFunction) => void;
    addItem: (req: Request, res: Response, next: import("express").NextFunction) => void;
    updateQuantity: (req: Request, res: Response, next: import("express").NextFunction) => void;
    removeItem: (req: Request, res: Response, next: import("express").NextFunction) => void;
    saveForLater: (req: Request, res: Response, next: import("express").NextFunction) => void;
    moveToCart: (req: Request, res: Response, next: import("express").NextFunction) => void;
    applyCoupon: (req: Request, res: Response, next: import("express").NextFunction) => void;
    removeCoupon: (req: Request, res: Response, next: import("express").NextFunction) => void;
}
export declare const cartController: CartController;
//# sourceMappingURL=cart.controller.d.ts.map