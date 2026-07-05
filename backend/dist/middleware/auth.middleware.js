"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authorize = exports.optionalAuth = exports.authenticate = void 0;
const jwt_1 = require("../utils/jwt");
const helpers_1 = require("../utils/helpers");
const User_model_1 = require("../modules/users/models/User.model");
const authenticate = async (req, _res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader?.startsWith('Bearer ')) {
            throw new helpers_1.AppError('Authentication required', 401);
        }
        const token = authHeader.split(' ')[1];
        const decoded = (0, jwt_1.verifyAccessToken)(token);
        const user = await User_model_1.User.findById(decoded.userId).select('isBlocked role');
        if (!user)
            throw new helpers_1.AppError('User not found', 401);
        if (user.isBlocked)
            throw new helpers_1.AppError('Your account has been blocked', 403);
        req.user = { ...decoded, id: decoded.userId };
        next();
    }
    catch (error) {
        if (error instanceof helpers_1.AppError)
            return next(error);
        next(new helpers_1.AppError('Invalid or expired token', 401));
    }
};
exports.authenticate = authenticate;
const optionalAuth = async (req, _res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (authHeader?.startsWith('Bearer ')) {
            const token = authHeader.split(' ')[1];
            const decoded = (0, jwt_1.verifyAccessToken)(token);
            req.user = { ...decoded, id: decoded.userId };
        }
        next();
    }
    catch {
        next();
    }
};
exports.optionalAuth = optionalAuth;
const authorize = (...roles) => {
    return (req, _res, next) => {
        if (!req.user)
            return next(new helpers_1.AppError('Authentication required', 401));
        if (!roles.includes(req.user.role)) {
            return next(new helpers_1.AppError('Access denied. Insufficient permissions.', 403));
        }
        next();
    };
};
exports.authorize = authorize;
//# sourceMappingURL=auth.middleware.js.map