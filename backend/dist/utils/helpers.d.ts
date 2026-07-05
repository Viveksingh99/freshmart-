import { Request, Response, NextFunction } from 'express';
export declare class AppError extends Error {
    statusCode: number;
    isOperational: boolean;
    constructor(message: string, statusCode: number);
}
export declare const asyncHandler: (fn: (req: Request, res: Response, next: NextFunction) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction) => void;
export declare const successResponse: <T>(res: Response, data: T, message?: string, statusCode?: number) => void;
export declare const paginatedResponse: <T>(res: Response, data: T[], total: number, page: number, limit: number) => void;
export declare const slugify: (text: string) => string;
export declare const generateOrderNumber: () => string;
export declare const calculateDeliveryCharge: (subtotal: number) => number;
export declare const calculateTax: (subtotal: number) => number;
export declare const getEffectivePrice: (price: number, discountPrice?: number) => number;
//# sourceMappingURL=helpers.d.ts.map