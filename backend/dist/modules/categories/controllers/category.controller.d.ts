import { Request, Response } from 'express';
export declare class CategoryController {
    create: (req: Request, res: Response, next: import("express").NextFunction) => void;
    update: (req: Request, res: Response, next: import("express").NextFunction) => void;
    delete: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getAll: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getWithSubcategories: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getBySlug: (req: Request, res: Response, next: import("express").NextFunction) => void;
}
export declare const categoryController: CategoryController;
//# sourceMappingURL=category.controller.d.ts.map