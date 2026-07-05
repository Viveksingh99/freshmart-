import { Request, Response } from 'express';
import { userService } from '../services/user.service';
import { asyncHandler, successResponse, paginatedResponse } from '../../../utils/helpers';
import { getParam } from '../../../utils/params';

export class UserController {
  updateProfile = asyncHandler(async (req: Request, res: Response) => {
    const user = await userService.updateProfile(req.user!.id, req.body, req.file);
    successResponse(res, user, 'Profile updated');
  });

  addAddress = asyncHandler(async (req: Request, res: Response) => {
    const user = await userService.addAddress(req.user!.id, req.body);
    successResponse(res, user.addresses, 'Address added', 201);
  });

  updateAddress = asyncHandler(async (req: Request, res: Response) => {
    const user = await userService.updateAddress(req.user!.id, getParam(req, 'addressId'), req.body);
    successResponse(res, user.addresses, 'Address updated');
  });

  deleteAddress = asyncHandler(async (req: Request, res: Response) => {
    const user = await userService.deleteAddress(req.user!.id, getParam(req, 'addressId'));
    successResponse(res, user.addresses, 'Address deleted');
  });

  getAllUsers = asyncHandler(async (req: Request, res: Response) => {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 20;
    const result = await userService.getAllUsers(page, limit);
    paginatedResponse(res, result.users, result.total, page, limit);
  });

  blockUser = asyncHandler(async (req: Request, res: Response) => {
    const user = await userService.blockUser(getParam(req, 'id'), req.body.block);
    successResponse(res, user, req.body.block ? 'User blocked' : 'User unblocked');
  });
}

export const userController = new UserController();
