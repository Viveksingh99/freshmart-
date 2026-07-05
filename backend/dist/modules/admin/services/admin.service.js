"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.adminService = exports.AdminService = void 0;
const User_model_1 = require("../../users/models/User.model");
const Product_model_1 = require("../../products/models/Product.model");
const Order_model_1 = require("../../orders/models/Order.model");
class AdminService {
    async getDashboardStats() {
        const [totalUsers, totalProducts, totalOrders, revenueData, recentOrders] = await Promise.all([
            User_model_1.User.countDocuments({ role: 'user' }),
            Product_model_1.Product.countDocuments({ isDeleted: false }),
            Order_model_1.Order.countDocuments(),
            Order_model_1.Order.aggregate([
                { $match: { paymentStatus: { $in: ['paid', 'pending'] }, status: { $ne: 'cancelled' } } },
                { $group: { _id: null, total: { $sum: '$total' } } },
            ]),
            Order_model_1.Order.find()
                .populate('user', 'name email')
                .sort({ createdAt: -1 })
                .limit(10)
                .lean(),
        ]);
        const totalRevenue = revenueData[0]?.total || 0;
        const salesByMonth = await Order_model_1.Order.aggregate([
            {
                $match: {
                    createdAt: { $gte: new Date(new Date().setMonth(new Date().getMonth() - 6)) },
                    status: { $ne: 'cancelled' },
                },
            },
            {
                $group: {
                    _id: { $dateToString: { format: '%Y-%m', date: '$createdAt' } },
                    revenue: { $sum: '$total' },
                    orders: { $sum: 1 },
                },
            },
            { $sort: { _id: 1 } },
        ]);
        const ordersByStatus = await Order_model_1.Order.aggregate([
            { $group: { _id: '$status', count: { $sum: 1 } } },
        ]);
        return {
            totalUsers,
            totalProducts,
            totalOrders,
            totalRevenue,
            recentOrders,
            salesByMonth,
            ordersByStatus,
        };
    }
}
exports.AdminService = AdminService;
exports.adminService = new AdminService();
//# sourceMappingURL=admin.service.js.map