import { Request, Response } from 'express';
import { authService } from '../services/auth.service';
import { asyncHandler, successResponse } from '../../../utils/helpers';

export class AuthController {
  register = asyncHandler(async (req: Request, res: Response) => {
    const result = await authService.register(req.body);
    successResponse(res, result, 'Registration successful', 201);
  });

  login = asyncHandler(async (req: Request, res: Response) => {
    const result = await authService.login(req.body.email, req.body.password);
    successResponse(res, result, 'Login successful');
  });

  logout = asyncHandler(async (req: Request, res: Response) => {
    await authService.logout(req.user!.id);
    successResponse(res, null, 'Logged out successfully');
  });

  forgotPassword = asyncHandler(async (req: Request, res: Response) => {
    const result = await authService.forgotPassword(req.body.email);
    successResponse(res, result, result.message);
  });

  resetPassword = asyncHandler(async (req: Request, res: Response) => {
    const result = await authService.resetPassword(req.body.token, req.body.password);
    successResponse(res, result, result.message);
  });

  changePassword = asyncHandler(async (req: Request, res: Response) => {
    const result = await authService.changePassword(
      req.user!.id,
      req.body.currentPassword,
      req.body.newPassword,
    );
    successResponse(res, result, result.message);
  });

  verifyEmail = asyncHandler(async (req: Request, res: Response) => {
    const result = await authService.verifyEmail(req.query.token as string);
    successResponse(res, result, result.message);
  });

  refreshToken = asyncHandler(async (req: Request, res: Response) => {
    const result = await authService.refreshAccessToken(req.body.refreshToken);
    successResponse(res, result, 'Token refreshed');
  });

  getMe = asyncHandler(async (req: Request, res: Response) => {
    const { User } = await import('../../users/models/User.model');
    const user = await User.findById(req.user!.id);
    successResponse(res, user);
  });
}

export const authController = new AuthController();
