"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.categoryController = exports.CategoryController = void 0;
const category_service_1 = require("../services/category.service");
const helpers_1 = require("../../../utils/helpers");
const params_1 = require("../../../utils/params");
class CategoryController {
    create = (0, helpers_1.asyncHandler)(async (req, res) => {
        const category = await category_service_1.categoryService.create(req.body, req.file);
        (0, helpers_1.successResponse)(res, category, 'Category created', 201);
    });
    update = (0, helpers_1.asyncHandler)(async (req, res) => {
        const category = await category_service_1.categoryService.update((0, params_1.getParam)(req, 'id'), req.body, req.file);
        (0, helpers_1.successResponse)(res, category, 'Category updated');
    });
    delete = (0, helpers_1.asyncHandler)(async (req, res) => {
        const category = await category_service_1.categoryService.delete((0, params_1.getParam)(req, 'id'));
        (0, helpers_1.successResponse)(res, category, 'Category deleted');
    });
    getAll = (0, helpers_1.asyncHandler)(async (req, res) => {
        const categories = await category_service_1.categoryService.getAll(req.query.all === 'true');
        (0, helpers_1.successResponse)(res, categories);
    });
    getWithSubcategories = (0, helpers_1.asyncHandler)(async (_req, res) => {
        const categories = await category_service_1.categoryService.getWithSubcategories();
        (0, helpers_1.successResponse)(res, categories);
    });
    getBySlug = (0, helpers_1.asyncHandler)(async (req, res) => {
        const category = await category_service_1.categoryService.getBySlug((0, params_1.getParam)(req, 'slug'));
        (0, helpers_1.successResponse)(res, category);
    });
}
exports.CategoryController = CategoryController;
exports.categoryController = new CategoryController();
//# sourceMappingURL=category.controller.js.map