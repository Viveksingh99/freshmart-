import { Request, Response } from 'express';
export declare class ProductController {
    create: (req: Request, res: Response, next: import("express").NextFunction) => void;
    update: (req: Request, res: Response, next: import("express").NextFunction) => void;
    delete: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getById: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getBySlug: (req: Request, res: Response, next: import("express").NextFunction) => void;
    list: (req: Request, res: Response, next: import("express").NextFunction) => void;
    search: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getRelated: (req: Request, res: Response, next: import("express").NextFunction) => void;
    addReview: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getHomeSections: (req: Request, res: Response, next: import("express").NextFunction) => void;
}
export declare const productController: ProductController;
//# sourceMappingURL=product.controller.d.ts.map