import { Request, Response } from 'express';
import { adminService } from '../services/admin.service';
import { asyncHandler, successResponse } from '../../../utils/helpers';

export class AdminController {
  getDashboard = asyncHandler(async (_req: Request, res: Response) => {
    const stats = await adminService.getDashboardStats();
    successResponse(res, stats);
  });
}

export const adminController = new AdminController();
