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
exports.authController = exports.AuthController = void 0;
const auth_service_1 = require("../services/auth.service");
const helpers_1 = require("../../../utils/helpers");
class AuthController {
    register = (0, helpers_1.asyncHandler)(async (req, res) => {
        const result = await auth_service_1.authService.register(req.body);
        (0, helpers_1.successResponse)(res, result, 'Registration successful', 201);
    });
    login = (0, helpers_1.asyncHandler)(async (req, res) => {
        const result = await auth_service_1.authService.login(req.body.email, req.body.password);
        (0, helpers_1.successResponse)(res, result, 'Login successful');
    });
    logout = (0, helpers_1.asyncHandler)(async (req, res) => {
        await auth_service_1.authService.logout(req.user.id);
        (0, helpers_1.successResponse)(res, null, 'Logged out successfully');
    });
    forgotPassword = (0, helpers_1.asyncHandler)(async (req, res) => {
        const result = await auth_service_1.authService.forgotPassword(req.body.email);
        (0, helpers_1.successResponse)(res, result, result.message);
    });
    resetPassword = (0, helpers_1.asyncHandler)(async (req, res) => {
        const result = await auth_service_1.authService.resetPassword(req.body.token, req.body.password);
        (0, helpers_1.successResponse)(res, result, result.message);
    });
    changePassword = (0, helpers_1.asyncHandler)(async (req, res) => {
        const result = await auth_service_1.authService.changePassword(req.user.id, req.body.currentPassword, req.body.newPassword);
        (0, helpers_1.successResponse)(res, result, result.message);
    });
    verifyEmail = (0, helpers_1.asyncHandler)(async (req, res) => {
        const result = await auth_service_1.authService.verifyEmail(req.query.token);
        (0, helpers_1.successResponse)(res, result, result.message);
    });
    refreshToken = (0, helpers_1.asyncHandler)(async (req, res) => {
        const result = await auth_service_1.authService.refreshAccessToken(req.body.refreshToken);
        (0, helpers_1.successResponse)(res, result, 'Token refreshed');
    });
    getMe = (0, helpers_1.asyncHandler)(async (req, res) => {
        const { User } = await Promise.resolve().then(() => __importStar(require('../../users/models/User.model')));
        const user = await User.findById(req.user.id);
        (0, helpers_1.successResponse)(res, user);
    });
}
exports.AuthController = AuthController;
exports.authController = new AuthController();
//# sourceMappingURL=auth.controller.js.map