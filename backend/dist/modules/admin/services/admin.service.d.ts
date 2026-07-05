export declare class AdminService {
    getDashboardStats(): Promise<{
        totalUsers: number;
        totalProducts: number;
        totalOrders: number;
        totalRevenue: any;
        recentOrders: (import("mongoose").FlattenMaps<import("../../orders/models/Order.model").IOrder> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        salesByMonth: any[];
        ordersByStatus: any[];
    }>;
}
export declare const adminService: AdminService;
//# sourceMappingURL=admin.service.d.ts.map