"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.wishlistService = exports.WishlistService = void 0;
const Wishlist_model_1 = require("../models/Wishlist.model");
const Product_model_1 = require("../../products/models/Product.model");
const helpers_1 = require("../../../utils/helpers");
class WishlistService {
    async getWishlist(userId) {
        let wishlist = await Wishlist_model_1.Wishlist.findOne({ user: userId }).populate({
            path: 'products',
            select: 'name slug images price discountPrice stock unit brand rating',
            match: { isDeleted: false, isActive: true },
        });
        if (!wishlist) {
            wishlist = await Wishlist_model_1.Wishlist.create({ user: userId, products: [] });
        }
        return wishlist;
    }
    async addProduct(userId, productId) {
        const product = await Product_model_1.Product.findOne({ _id: productId, isDeleted: false, isActive: true });
        if (!product)
            throw new helpers_1.AppError('Product not found', 404);
        let wishlist = await Wishlist_model_1.Wishlist.findOne({ user: userId });
        if (!wishlist)
            wishlist = await Wishlist_model_1.Wishlist.create({ user: userId, products: [] });
        if (wishlist.products.some((p) => p.toString() === productId)) {
            throw new helpers_1.AppError('Product already in wishlist', 409);
        }
        wishlist.products.push(product._id);
        await wishlist.save();
        return this.getWishlist(userId);
    }
    async removeProduct(userId, productId) {
        const wishlist = await Wishlist_model_1.Wishlist.findOne({ user: userId });
        if (!wishlist)
            throw new helpers_1.AppError('Wishlist not found', 404);
        wishlist.products = wishlist.products.filter((p) => p.toString() !== productId);
        await wishlist.save();
        return this.getWishlist(userId);
    }
    async moveToCart(userId, productId) {
        const { cartService } = await Promise.resolve().then(() => __importStar(require('../../cart/services/cart.service')));
        await this.removeProduct(userId, productId);
        return cartService.addItem(userId, productId);
    }
}
exports.WishlistService = WishlistService;
exports.wishlistService = new WishlistService();
//# sourceMappingURL=wishlist.service.js.map