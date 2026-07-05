export declare class UserService {
    updateProfile(userId: string, data: {
        name?: string;
        phone?: string;
    }, file?: Express.Multer.File): Promise<import("mongoose").Document<unknown, {}, import("../models/User.model").IUser, {}, {}> & import("../models/User.model").IUser & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    addAddress(userId: string, address: Record<string, unknown>): Promise<import("mongoose").Document<unknown, {}, import("../models/User.model").IUser, {}, {}> & import("../models/User.model").IUser & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    updateAddress(userId: string, addressId: string, data: Record<string, unknown>): Promise<import("mongoose").Document<unknown, {}, import("../models/User.model").IUser, {}, {}> & import("../models/User.model").IUser & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    deleteAddress(userId: string, addressId: string): Promise<import("mongoose").Document<unknown, {}, import("../models/User.model").IUser, {}, {}> & import("../models/User.model").IUser & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    getAllUsers(page?: number, limit?: number): Promise<{
        users: (import("mongoose").FlattenMaps<import("../models/User.model").IUser> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        total: number;
        page: number;
        limit: number;
    }>;
    blockUser(userId: string, block: boolean): Promise<import("mongoose").Document<unknown, {}, import("../models/User.model").IUser, {}, {}> & import("../models/User.model").IUser & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
}
export declare const userService: UserService;
//# sourceMappingURL=user.service.d.ts.map