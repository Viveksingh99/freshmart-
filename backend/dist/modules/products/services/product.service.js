"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.productService = exports.ProductService = void 0;
const Product_model_1 = require("../models/Product.model");
const helpers_1 = require("../../../utils/helpers");
const cloudinary_1 = require("../../../config/cloudinary");
class ProductService {
    async create(data, files) {
        const slug = (0, helpers_1.slugify)(data.name);
        const existing = await Product_model_1.Product.findOne({ slug });
        if (existing)
            throw new helpers_1.AppError('Product with this name already exists', 409);
        const images = [];
        const imagePublicIds = [];
        if (files?.length) {
            for (const file of files) {
                const result = await (0, cloudinary_1.uploadToCloudinary)(file);
                images.push(result.url);
                imagePublicIds.push(result.publicId);
            }
        }
        return Product_model_1.Product.create({ ...data, slug, images, imagePublicIds });
    }
    async update(id, data, files) {
        const product = await Product_model_1.Product.findOne({ _id: id, isDeleted: false });
        if (!product)
            throw new helpers_1.AppError('Product not found', 404);
        if (data.name && data.name !== product.name) {
            data.slug = (0, helpers_1.slugify)(data.name);
        }
        if (files?.length) {
            for (const file of files) {
                const result = await (0, cloudinary_1.uploadToCloudinary)(file);
                product.images.push(result.url);
                product.imagePublicIds.push(result.publicId);
            }
        }
        Object.assign(product, data);
        return product.save();
    }
    async softDelete(id) {
        const product = await Product_model_1.Product.findByIdAndUpdate(id, { isDeleted: true, isActive: false }, { new: true });
        if (!product)
            throw new helpers_1.AppError('Product not found', 404);
        return product;
    }
    async getById(id) {
        const product = await Product_model_1.Product.findOne({ _id: id, isDeleted: false, isActive: true })
            .populate('category', 'name slug')
            .populate('subcategory', 'name slug');
        if (!product)
            throw new helpers_1.AppError('Product not found', 404);
        return product;
    }
    async getBySlug(slug) {
        const product = await Product_model_1.Product.findOne({ slug, isDeleted: false, isActive: true })
            .populate('category', 'name slug')
            .populate('subcategory', 'name slug');
        if (!product)
            throw new helpers_1.AppError('Product not found', 404);
        return product;
    }
    async list(filters, res) {
        const page = filters.page || 1;
        const limit = filters.limit || 20;
        const skip = (page - 1) * limit;
        const query = { isDeleted: false, isActive: true };
        if (filters.category)
            query.category = filters.category;
        if (filters.subcategory)
            query.subcategory = filters.subcategory;
        if (filters.brand)
            query.brand = new RegExp(filters.brand, 'i');
        if (filters.isBestSeller)
            query.isBestSeller = true;
        if (filters.isNewArrival)
            query.isNewArrival = true;
        if (filters.inStock)
            query.stock = { $gt: 0 };
        if (filters.minPrice || filters.maxPrice) {
            query.$or = [
                { discountPrice: { $gte: filters.minPrice || 0, $lte: filters.maxPrice || Infinity } },
                {
                    discountPrice: { $exists: false },
                    price: { $gte: filters.minPrice || 0, $lte: filters.maxPrice || Infinity },
                },
            ];
        }
        if (filters.rating)
            query.rating = { $gte: filters.rating };
        if (filters.search) {
            query.$text = { $search: filters.search };
        }
        let sort = { createdAt: -1 };
        switch (filters.sort) {
            case 'price_asc':
                sort = { discountPrice: 1, price: 1 };
                break;
            case 'price_desc':
                sort = { discountPrice: -1, price: -1 };
                break;
            case 'rating':
                sort = { rating: -1 };
                break;
            case 'name':
                sort = { name: 1 };
                break;
            case 'relevance':
                if (filters.search)
                    sort = { score: { $meta: 'textScore' } };
                break;
        }
        const [products, total] = await Promise.all([
            Product_model_1.Product.find(query)
                .populate('category', 'name slug')
                .sort(sort)
                .skip(skip)
                .limit(limit)
                .lean(),
            Product_model_1.Product.countDocuments(query),
        ]);
        (0, helpers_1.paginatedResponse)(res, products, total, page, limit);
    }
    async searchSuggestions(query, categoryId) {
        const filter = {
            isDeleted: false,
            isActive: true,
            $or: [
                { name: new RegExp(query, 'i') },
                { brand: new RegExp(query, 'i') },
                { tags: new RegExp(query, 'i') },
            ],
        };
        if (categoryId)
            filter.category = categoryId;
        return Product_model_1.Product.find(filter)
            .select('name slug brand images price discountPrice category')
            .populate('category', 'name slug')
            .limit(10)
            .lean();
    }
    async getRelated(productId, categoryId) {
        return Product_model_1.Product.find({
            _id: { $ne: productId },
            category: categoryId,
            isDeleted: false,
            isActive: true,
        })
            .limit(8)
            .lean();
    }
    async addReview(productId, userId, userName, rating, comment) {
        const product = await Product_model_1.Product.findById(productId);
        if (!product)
            throw new helpers_1.AppError('Product not found', 404);
        const existingReview = product.reviews.find((r) => r.user.toString() === userId);
        if (existingReview)
            throw new helpers_1.AppError('You have already reviewed this product', 409);
        product.reviews.push({ user: userId, userName, rating, comment, createdAt: new Date() });
        const totalRating = product.reviews.reduce((sum, r) => sum + r.rating, 0);
        product.rating = Math.round((totalRating / product.reviews.length) * 10) / 10;
        product.reviewCount = product.reviews.length;
        return product.save();
    }
    async getHomeSections() {
        const [bestSellers, newArrivals, trending, discounted] = await Promise.all([
            Product_model_1.Product.find({ isBestSeller: true, isDeleted: false, isActive: true }).limit(12).lean(),
            Product_model_1.Product.find({ isNewArrival: true, isDeleted: false, isActive: true }).limit(12).lean(),
            Product_model_1.Product.find({ isDeleted: false, isActive: true }).sort({ rating: -1 }).limit(12).lean(),
            Product_model_1.Product.find({
                isDeleted: false,
                isActive: true,
                discountPrice: { $exists: true, $gt: 0 },
            })
                .limit(12)
                .lean(),
        ]);
        return { bestSellers, newArrivals, trending, discounted };
    }
    getEffectivePrice(price, discountPrice) {
        return (0, helpers_1.getEffectivePrice)(price, discountPrice);
    }
}
exports.ProductService = ProductService;
exports.productService = new ProductService();
//# sourceMappingURL=product.service.js.map