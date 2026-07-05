"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_controller_1 = require("../controllers/auth.controller");
const auth_middleware_1 = require("../../../middleware/auth.middleware");
const validate_middleware_1 = require("../../../middleware/validate.middleware");
const auth_validator_1 = require("../validators/auth.validator");
const router = (0, express_1.Router)();
/**
 * @swagger
 * /auth/register:
 *   post:
 *     tags: [Auth]
 *     summary: Register a new user
 */
router.post('/register', (0, validate_middleware_1.validate)(auth_validator_1.registerValidator), auth_controller_1.authController.register);
/**
 * @swagger
 * /auth/login:
 *   post:
 *     tags: [Auth]
 *     summary: Login user
 */
router.post('/login', (0, validate_middleware_1.validate)(auth_validator_1.loginValidator), auth_controller_1.authController.login);
router.post('/logout', auth_middleware_1.authenticate, auth_controller_1.authController.logout);
router.post('/forgot-password', (0, validate_middleware_1.validate)(auth_validator_1.forgotPasswordValidator), auth_controller_1.authController.forgotPassword);
router.post('/reset-password', (0, validate_middleware_1.validate)(auth_validator_1.resetPasswordValidator), auth_controller_1.authController.resetPassword);
router.post('/change-password', auth_middleware_1.authenticate, (0, validate_middleware_1.validate)(auth_validator_1.changePasswordValidator), auth_controller_1.authController.changePassword);
router.get('/verify-email', auth_controller_1.authController.verifyEmail);
router.post('/refresh-token', auth_controller_1.authController.refreshToken);
router.get('/me', auth_middleware_1.authenticate, auth_controller_1.authController.getMe);
exports.default = router;
//# sourceMappingURL=auth.routes.js.map