"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userService = exports.UserService = void 0;
const User_model_1 = require("../models/User.model");
const helpers_1 = require("../../../utils/helpers");
const cloudinary_1 = require("../../../config/cloudinary");
class UserService {
    async updateProfile(userId, data, file) {
        const user = await User_model_1.User.findById(userId);
        if (!user)
            throw new helpers_1.AppError('User not found', 404);
        if (data.name)
            user.name = data.name;
        if (data.phone)
            user.phone = data.phone;
        if (file) {
            const result = await (0, cloudinary_1.uploadToCloudinary)(file, 'freshmart/profiles');
            user.profileImage = result.url;
        }
        return user.save();
    }
    async addAddress(userId, address) {
        const user = await User_model_1.User.findById(userId);
        if (!user)
            throw new helpers_1.AppError('User not found', 404);
        if (address.isDefault) {
            user.addresses.forEach((a) => (a.isDefault = false));
        }
        user.addresses.push(address);
        return user.save();
    }
    async updateAddress(userId, addressId, data) {
        const user = await User_model_1.User.findById(userId);
        if (!user)
            throw new helpers_1.AppError('User not found', 404);
        const address = user.addresses.find((a) => a._id?.toString() === addressId);
        if (!address)
            throw new helpers_1.AppError('Address not found', 404);
        if (data.isDefault) {
            user.addresses.forEach((a) => (a.isDefault = false));
        }
        Object.assign(address, data);
        return user.save();
    }
    async deleteAddress(userId, addressId) {
        const user = await User_model_1.User.findById(userId);
        if (!user)
            throw new helpers_1.AppError('User not found', 404);
        user.addresses = user.addresses.filter((a) => a._id?.toString() !== addressId);
        return user.save();
    }
    async getAllUsers(page = 1, limit = 20) {
        const skip = (page - 1) * limit;
        const [users, total] = await Promise.all([
            User_model_1.User.find().select('-password').sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
            User_model_1.User.countDocuments(),
        ]);
        return { users, total, page, limit };
    }
    async blockUser(userId, block) {
        const user = await User_model_1.User.findByIdAndUpdate(userId, { isBlocked: block }, { new: true }).select('-password');
        if (!user)
            throw new helpers_1.AppError('User not found', 404);
        return user;
    }
}
exports.UserService = UserService;
exports.userService = new UserService();
//# sourceMappingURL=user.service.js.map