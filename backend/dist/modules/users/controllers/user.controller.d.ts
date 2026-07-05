import { Request, Response } from 'express';
export declare class UserController {
    updateProfile: (req: Request, res: Response, next: import("express").NextFunction) => void;
    addAddress: (req: Request, res: Response, next: import("express").NextFunction) => void;
    updateAddress: (req: Request, res: Response, next: import("express").NextFunction) => void;
    deleteAddress: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getAllUsers: (req: Request, res: Response, next: import("express").NextFunction) => void;
    blockUser: (req: Request, res: Response, next: import("express").NextFunction) => void;
}
export declare const userController: UserController;
//# sourceMappingURL=user.controller.d.ts.map