import { User } from '../../users/models/User.model';
import { AppError } from '../../../utils/helpers';
import {
  generateAccessToken,
  generateRefreshToken,
  generateRandomToken,
  hashToken,
} from '../../../utils/jwt';
import { sendEmail, emailTemplates } from '../../../config/email';

export class AuthService {
  async register(data: { name: string; email: string; password: string; phone?: string }) {
    const existing = await User.findOne({ email: data.email });
    if (existing) throw new AppError('Email already registered', 409);

    const verificationToken = generateRandomToken();
    const user = await User.create({
      ...data,
      emailVerificationToken: hashToken(verificationToken),
      emailVerificationExpires: new Date(Date.now() + 24 * 60 * 60 * 1000),
    });

    const emailContent = emailTemplates.verification(user.name, verificationToken);
    await sendEmail({ to: user.email, ...emailContent });

    const tokens = this.generateTokens(user);
    await User.findByIdAndUpdate(user._id, { refreshToken: tokens.refreshToken });

    const userObj = user.toObject();
    delete (userObj as unknown as Record<string, unknown>).password;

    return { user: userObj, ...tokens };
  }

  async login(email: string, password: string) {
    const user = await User.findOne({ email }).select('+password +refreshToken');
    if (!user) throw new AppError('Invalid email or password', 401);
    if (user.isBlocked) throw new AppError('Your account has been blocked', 403);

    const isMatch = await user.comparePassword(password);
    if (!isMatch) throw new AppError('Invalid email or password', 401);

    const tokens = this.generateTokens(user);
    user.refreshToken = tokens.refreshToken;
    await user.save();

    const userObj = user.toObject();
    delete (userObj as unknown as Record<string, unknown>).password;
    delete (userObj as unknown as Record<string, unknown>).refreshToken;

    return { user: userObj, ...tokens };
  }

  async logout(userId: string) {
    await User.findByIdAndUpdate(userId, { refreshToken: null });
  }

  async forgotPassword(email: string) {
    const user = await User.findOne({ email });
    if (!user) throw new AppError('No account found with this email', 404);

    const resetToken = generateRandomToken();
    user.resetPasswordToken = hashToken(resetToken);
    user.resetPasswordExpires = new Date(Date.now() + 60 * 60 * 1000);
    await user.save();

    const emailContent = emailTemplates.resetPassword(user.name, resetToken);
    await sendEmail({ to: user.email, ...emailContent });

    return { message: 'Password reset email sent' };
  }

  async resetPassword(token: string, password: string) {
    const user = await User.findOne({
      resetPasswordToken: hashToken(token),
      resetPasswordExpires: { $gt: Date.now() },
    }).select('+resetPasswordToken +resetPasswordExpires');

    if (!user) throw new AppError('Invalid or expired reset token', 400);

    user.password = password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    return { message: 'Password reset successful' };
  }

  async changePassword(userId: string, currentPassword: string, newPassword: string) {
    const user = await User.findById(userId).select('+password');
    if (!user) throw new AppError('User not found', 404);

    const isMatch = await user.comparePassword(currentPassword);
    if (!isMatch) throw new AppError('Current password is incorrect', 400);

    user.password = newPassword;
    await user.save();

    return { message: 'Password changed successfully' };
  }

  async verifyEmail(token: string) {
    const user = await User.findOne({
      emailVerificationToken: hashToken(token),
      emailVerificationExpires: { $gt: Date.now() },
    }).select('+emailVerificationToken +emailVerificationExpires');

    if (!user) throw new AppError('Invalid or expired verification token', 400);

    user.isEmailVerified = true;
    user.emailVerificationToken = undefined;
    user.emailVerificationExpires = undefined;
    await user.save();

    return { message: 'Email verified successfully' };
  }

  async refreshAccessToken(refreshToken: string) {
    const { verifyRefreshToken } = await import('../../../utils/jwt');
    const decoded = verifyRefreshToken(refreshToken);

    const user = await User.findById(decoded.userId).select('+refreshToken');
    if (!user || user.refreshToken !== refreshToken) {
      throw new AppError('Invalid refresh token', 401);
    }

    const tokens = this.generateTokens(user);
    user.refreshToken = tokens.refreshToken;
    await user.save();

    return tokens;
  }

  private generateTokens(user: { _id: unknown; email: string; role: string }) {
    const payload = {
      userId: String(user._id),
      email: user.email,
      role: user.role,
    };
    return {
      accessToken: generateAccessToken(payload),
      refreshToken: generateRefreshToken(payload),
    };
  }
}

export const authService = new AuthService();
