"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.categoryService = exports.CategoryService = void 0;
const Category_model_1 = require("../models/Category.model");
const helpers_1 = require("../../../utils/helpers");
const cloudinary_1 = require("../../../config/cloudinary");
class CategoryService {
    async create(data, file) {
        const slug = (0, helpers_1.slugify)(data.name);
        const existing = await Category_model_1.Category.findOne({ slug });
        if (existing)
            throw new helpers_1.AppError('Category already exists', 409);
        let image;
        if (file) {
            const result = await (0, cloudinary_1.uploadToCloudinary)(file, 'freshmart/categories');
            image = result.url;
        }
        return Category_model_1.Category.create({ ...data, slug, image });
    }
    async update(id, data, file) {
        const category = await Category_model_1.Category.findById(id);
        if (!category)
            throw new helpers_1.AppError('Category not found', 404);
        if (data.name)
            data.slug = (0, helpers_1.slugify)(data.name);
        if (file) {
            const result = await (0, cloudinary_1.uploadToCloudinary)(file, 'freshmart/categories');
            data.image = result.url;
        }
        Object.assign(category, data);
        return category.save();
    }
    async delete(id) {
        const category = await Category_model_1.Category.findByIdAndUpdate(id, { isActive: false }, { new: true });
        if (!category)
            throw new helpers_1.AppError('Category not found', 404);
        return category;
    }
    async getAll(includeInactive = false) {
        const query = includeInactive ? {} : { isActive: true };
        return Category_model_1.Category.find(query).sort({ sortOrder: 1, name: 1 }).lean();
    }
    async getWithSubcategories() {
        const categories = await Category_model_1.Category.find({ parent: null, isActive: true })
            .sort({ sortOrder: 1 })
            .lean();
        const result = await Promise.all(categories.map(async (cat) => {
            const subcategories = await Category_model_1.Category.find({ parent: cat._id, isActive: true })
                .sort({ sortOrder: 1 })
                .lean();
            return { ...cat, subcategories };
        }));
        return result;
    }
    async getBySlug(slug) {
        const category = await Category_model_1.Category.findOne({ slug, isActive: true });
        if (!category)
            throw new helpers_1.AppError('Category not found', 404);
        return category;
    }
}
exports.CategoryService = CategoryService;
exports.categoryService = new CategoryService();
//# sourceMappingURL=category.service.js.map