"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.adminController = exports.AdminController = void 0;
const admin_service_1 = require("../services/admin.service");
const helpers_1 = require("../../../utils/helpers");
class AdminController {
    getDashboard = (0, helpers_1.asyncHandler)(async (_req, res) => {
        const stats = await admin_service_1.adminService.getDashboardStats();
        (0, helpers_1.successResponse)(res, stats);
    });
}
exports.AdminController = AdminController;
exports.adminController = new AdminController();
//# sourceMappingURL=admin.controller.js.map