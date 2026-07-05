"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notFound = exports.errorHandler = void 0;
const helpers_1 = require("../utils/helpers");
const config_1 = require("../config");
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const errorHandler = (err, _req, res, _next) => {
    if (err instanceof helpers_1.AppError) {
        return res.status(err.statusCode).json({
            success: false,
            message: err.message,
        });
    }
    if (err.name === 'ValidationError') {
        return res.status(400).json({ success: false, message: err.message });
    }
    if (err.name === 'CastError') {
        return res.status(400).json({ success: false, message: 'Invalid ID format' });
    }
    if (err.code === 11000) {
        return res.status(409).json({ success: false, message: 'Duplicate field value' });
    }
    console.error('Unhandled error:', err);
    res.status(500).json({
        success: false,
        message: config_1.config.env === 'production' ? 'Internal server error' : err.message,
    });
};
exports.errorHandler = errorHandler;
const notFound = (_req, _res, next) => {
    next(new helpers_1.AppError('Route not found', 404));
};
exports.notFound = notFound;
//# sourceMappingURL=error.middleware.js.map