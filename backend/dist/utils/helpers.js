"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getEffectivePrice = exports.calculateTax = exports.calculateDeliveryCharge = exports.generateOrderNumber = exports.slugify = exports.paginatedResponse = exports.successResponse = exports.asyncHandler = exports.AppError = void 0;
class AppError extends Error {
    statusCode;
    isOperational;
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
        this.isOperational = true;
        Error.captureStackTrace(this, this.constructor);
    }
}
exports.AppError = AppError;
const asyncHandler = (fn) => (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
};
exports.asyncHandler = asyncHandler;
const successResponse = (res, data, message = 'Success', statusCode = 200) => {
    res.status(statusCode).json({ success: true, message, data });
};
exports.successResponse = successResponse;
const paginatedResponse = (res, data, total, page, limit) => {
    res.status(200).json({
        success: true,
        data,
        pagination: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
            hasNext: page * limit < total,
            hasPrev: page > 1,
        },
    });
};
exports.paginatedResponse = paginatedResponse;
const slugify = (text) => text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
exports.slugify = slugify;
const generateOrderNumber = () => {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `FM${timestamp}${random}`;
};
exports.generateOrderNumber = generateOrderNumber;
const calculateDeliveryCharge = (subtotal) => {
    if (subtotal >= 500)
        return 0;
    return 40;
};
exports.calculateDeliveryCharge = calculateDeliveryCharge;
const calculateTax = (subtotal) => {
    return Math.round(subtotal * 0.05 * 100) / 100;
};
exports.calculateTax = calculateTax;
const getEffectivePrice = (price, discountPrice) => {
    return discountPrice && discountPrice < price ? discountPrice : price;
};
exports.getEffectivePrice = getEffectivePrice;
//# sourceMappingURL=helpers.js.map