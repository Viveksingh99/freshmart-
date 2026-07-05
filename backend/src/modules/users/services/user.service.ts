import { User } from '../models/User.model';
import { AppError } from '../../../utils/helpers';
import { uploadToCloudinary } from '../../../config/cloudinary';

export class UserService {
  async updateProfile(userId: string, data: { name?: string; phone?: string }, file?: Express.Multer.File) {
    const user = await User.findById(userId);
    if (!user) throw new AppError('User not found', 404);

    if (data.name) user.name = data.name;
    if (data.phone) user.phone = data.phone;

    if (file) {
      const result = await uploadToCloudinary(file, 'freshmart/profiles');
      user.profileImage = result.url;
    }

    return user.save();
  }

  async addAddress(userId: string, address: Record<string, unknown>) {
    const user = await User.findById(userId);
    if (!user) throw new AppError('User not found', 404);

    if (address.isDefault) {
      user.addresses.forEach((a) => (a.isDefault = false));
    }

    user.addresses.push(address as never);
    return user.save();
  }

  async updateAddress(userId: string, addressId: string, data: Record<string, unknown>) {
    const user = await User.findById(userId);
    if (!user) throw new AppError('User not found', 404);

    const address = user.addresses.find((a) => a._id?.toString() === addressId);
    if (!address) throw new AppError('Address not found', 404);

    if (data.isDefault) {
      user.addresses.forEach((a) => (a.isDefault = false));
    }

    Object.assign(address, data);
    return user.save();
  }

  async deleteAddress(userId: string, addressId: string) {
    const user = await User.findById(userId);
    if (!user) throw new AppError('User not found', 404);

    user.addresses = user.addresses.filter((a) => a._id?.toString() !== addressId);
    return user.save();
  }

  async getAllUsers(page = 1, limit = 20) {
    const skip = (page - 1) * limit;
    const [users, total] = await Promise.all([
      User.find().select('-password').sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      User.countDocuments(),
    ]);
    return { users, total, page, limit };
  }

  async blockUser(userId: string, block: boolean) {
    const user = await User.findByIdAndUpdate(userId, { isBlocked: block }, { new: true }).select(
      '-password',
    );
    if (!user) throw new AppError('User not found', 404);
    return user;
  }
}

export const userService = new UserService();
