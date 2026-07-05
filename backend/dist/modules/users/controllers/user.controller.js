"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userController = exports.UserController = void 0;
const user_service_1 = require("../services/user.service");
const helpers_1 = require("../../../utils/helpers");
const params_1 = require("../../../utils/params");
class UserController {
    updateProfile = (0, helpers_1.asyncHandler)(async (req, res) => {
        const user = await user_service_1.userService.updateProfile(req.user.id, req.body, req.file);
        (0, helpers_1.successResponse)(res, user, 'Profile updated');
    });
    addAddress = (0, helpers_1.asyncHandler)(async (req, res) => {
        const user = await user_service_1.userService.addAddress(req.user.id, req.body);
        (0, helpers_1.successResponse)(res, user.addresses, 'Address added', 201);
    });
    updateAddress = (0, helpers_1.asyncHandler)(async (req, res) => {
        const user = await user_service_1.userService.updateAddress(req.user.id, (0, params_1.getParam)(req, 'addressId'), req.body);
        (0, helpers_1.successResponse)(res, user.addresses, 'Address updated');
    });
    deleteAddress = (0, helpers_1.asyncHandler)(async (req, res) => {
        const user = await user_service_1.userService.deleteAddress(req.user.id, (0, params_1.getParam)(req, 'addressId'));
        (0, helpers_1.successResponse)(res, user.addresses, 'Address deleted');
    });
    getAllUsers = (0, helpers_1.asyncHandler)(async (req, res) => {
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 20;
        const result = await user_service_1.userService.getAllUsers(page, limit);
        (0, helpers_1.paginatedResponse)(res, result.users, result.total, page, limit);
    });
    blockUser = (0, helpers_1.asyncHandler)(async (req, res) => {
        const user = await user_service_1.userService.blockUser((0, params_1.getParam)(req, 'id'), req.body.block);
        (0, helpers_1.successResponse)(res, user, req.body.block ? 'User blocked' : 'User unblocked');
    });
}
exports.UserController = UserController;
exports.userController = new UserController();
//# sourceMappingURL=user.controller.js.map