import { Request, Response } from 'express';
export declare class OrderController {
    create: (req: Request, res: Response, next: import("express").NextFunction) => void;
    verifyPayment: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getUserOrders: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getOrder: (req: Request, res: Response, next: import("express").NextFunction) => void;
    updateStatus: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getAllOrders: (req: Request, res: Response, next: import("express").NextFunction) => void;
}
export declare const orderController: OrderController;
//# sourceMappingURL=order.controller.d.ts.map