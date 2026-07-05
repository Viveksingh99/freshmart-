"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.authService = exports.AuthService = void 0;
const User_model_1 = require("../../users/models/User.model");
const helpers_1 = require("../../../utils/helpers");
const jwt_1 = require("../../../utils/jwt");
const email_1 = require("../../../config/email");
class AuthService {
    async register(data) {
        const existing = await User_model_1.User.findOne({ email: data.email });
        if (existing)
            throw new helpers_1.AppError('Email already registered', 409);
        const verificationToken = (0, jwt_1.generateRandomToken)();
        const user = await User_model_1.User.create({
            ...data,
            emailVerificationToken: (0, jwt_1.hashToken)(verificationToken),
            emailVerificationExpires: new Date(Date.now() + 24 * 60 * 60 * 1000),
        });
        const emailContent = email_1.emailTemplates.verification(user.name, verificationToken);
        await (0, email_1.sendEmail)({ to: user.email, ...emailContent });
        const tokens = this.generateTokens(user);
        await User_model_1.User.findByIdAndUpdate(user._id, { refreshToken: tokens.refreshToken });
        const userObj = user.toObject();
        delete userObj.password;
        return { user: userObj, ...tokens };
    }
    async login(email, password) {
        const user = await User_model_1.User.findOne({ email }).select('+password +refreshToken');
        if (!user)
            throw new helpers_1.AppError('Invalid email or password', 401);
        if (user.isBlocked)
            throw new helpers_1.AppError('Your account has been blocked', 403);
        const isMatch = await user.comparePassword(password);
        if (!isMatch)
            throw new helpers_1.AppError('Invalid email or password', 401);
        const tokens = this.generateTokens(user);
        user.refreshToken = tokens.refreshToken;
        await user.save();
        const userObj = user.toObject();
        delete userObj.password;
        delete userObj.refreshToken;
        return { user: userObj, ...tokens };
    }
    async logout(userId) {
        await User_model_1.User.findByIdAndUpdate(userId, { refreshToken: null });
    }
    async forgotPassword(email) {
        const user = await User_model_1.User.findOne({ email });
        if (!user)
            throw new helpers_1.AppError('No account found with this email', 404);
        const resetToken = (0, jwt_1.generateRandomToken)();
        user.resetPasswordToken = (0, jwt_1.hashToken)(resetToken);
        user.resetPasswordExpires = new Date(Date.now() + 60 * 60 * 1000);
        await user.save();
        const emailContent = email_1.emailTemplates.resetPassword(user.name, resetToken);
        await (0, email_1.sendEmail)({ to: user.email, ...emailContent });
        return { message: 'Password reset email sent' };
    }
    async resetPassword(token, password) {
        const user = await User_model_1.User.findOne({
            resetPasswordToken: (0, jwt_1.hashToken)(token),
            resetPasswordExpires: { $gt: Date.now() },
        }).select('+resetPasswordToken +resetPasswordExpires');
        if (!user)
            throw new helpers_1.AppError('Invalid or expired reset token', 400);
        user.password = password;
        user.resetPasswordToken = undefined;
        user.resetPasswordExpires = undefined;
        await user.save();
        return { message: 'Password reset successful' };
    }
    async changePassword(userId, currentPassword, newPassword) {
        const user = await User_model_1.User.findById(userId).select('+password');
        if (!user)
            throw new helpers_1.AppError('User not found', 404);
        const isMatch = await user.comparePassword(currentPassword);
        if (!isMatch)
            throw new helpers_1.AppError('Current password is incorrect', 400);
        user.password = newPassword;
        await user.save();
        return { message: 'Password changed successfully' };
    }
    async verifyEmail(token) {
        const user = await User_model_1.User.findOne({
            emailVerificationToken: (0, jwt_1.hashToken)(token),
            emailVerificationExpires: { $gt: Date.now() },
        }).select('+emailVerificationToken +emailVerificationExpires');
        if (!user)
            throw new helpers_1.AppError('Invalid or expired verification token', 400);
        user.isEmailVerified = true;
        user.emailVerificationToken = undefined;
        user.emailVerificationExpires = undefined;
        await user.save();
        return { message: 'Email verified successfully' };
    }
    async refreshAccessToken(refreshToken) {
        const { verifyRefreshToken } = await Promise.resolve().then(() => __importStar(require('../../../utils/jwt')));
        const decoded = verifyRefreshToken(refreshToken);
        const user = await User_model_1.User.findById(decoded.userId).select('+refreshToken');
        if (!user || user.refreshToken !== refreshToken) {
            throw new helpers_1.AppError('Invalid refresh token', 401);
        }
        const tokens = this.generateTokens(user);
        user.refreshToken = tokens.refreshToken;
        await user.save();
        return tokens;
    }
    generateTokens(user) {
        const payload = {
            userId: String(user._id),
            email: user.email,
            role: user.role,
        };
        return {
            accessToken: (0, jwt_1.generateAccessToken)(payload),
            refreshToken: (0, jwt_1.generateRefreshToken)(payload),
        };
    }
}
exports.AuthService = AuthService;
exports.authService = new AuthService();
//# sourceMappingURL=auth.service.js.map