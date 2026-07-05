"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.productController = exports.ProductController = void 0;
const product_service_1 = require("../services/product.service");
const helpers_1 = require("../../../utils/helpers");
const params_1 = require("../../../utils/params");
class ProductController {
    create = (0, helpers_1.asyncHandler)(async (req, res) => {
        const product = await product_service_1.productService.create(req.body, req.files);
        (0, helpers_1.successResponse)(res, product, 'Product created', 201);
    });
    update = (0, helpers_1.asyncHandler)(async (req, res) => {
        const product = await product_service_1.productService.update((0, params_1.getParam)(req, 'id'), req.body, req.files);
        (0, helpers_1.successResponse)(res, product, 'Product updated');
    });
    delete = (0, helpers_1.asyncHandler)(async (req, res) => {
        const product = await product_service_1.productService.softDelete((0, params_1.getParam)(req, 'id'));
        (0, helpers_1.successResponse)(res, product, 'Product deleted');
    });
    getById = (0, helpers_1.asyncHandler)(async (req, res) => {
        const product = await product_service_1.productService.getById((0, params_1.getParam)(req, 'id'));
        (0, helpers_1.successResponse)(res, product);
    });
    getBySlug = (0, helpers_1.asyncHandler)(async (req, res) => {
        const product = await product_service_1.productService.getBySlug((0, params_1.getParam)(req, 'slug'));
        (0, helpers_1.successResponse)(res, product);
    });
    list = (0, helpers_1.asyncHandler)(async (req, res) => {
        await product_service_1.productService.list({
            category: req.query.category,
            subcategory: req.query.subcategory,
            brand: req.query.brand,
            minPrice: req.query.minPrice ? Number(req.query.minPrice) : undefined,
            maxPrice: req.query.maxPrice ? Number(req.query.maxPrice) : undefined,
            rating: req.query.rating ? Number(req.query.rating) : undefined,
            inStock: req.query.inStock === 'true',
            isBestSeller: req.query.isBestSeller === 'true',
            isNewArrival: req.query.isNewArrival === 'true',
            search: req.query.search,
            sort: req.query.sort,
            page: req.query.page ? Number(req.query.page) : 1,
            limit: req.query.limit ? Number(req.query.limit) : 20,
        }, res);
    });
    search = (0, helpers_1.asyncHandler)(async (req, res) => {
        const suggestions = await product_service_1.productService.searchSuggestions(req.query.q, req.query.category);
        (0, helpers_1.successResponse)(res, suggestions);
    });
    getRelated = (0, helpers_1.asyncHandler)(async (req, res) => {
        const id = (0, params_1.getParam)(req, 'id');
        const product = await product_service_1.productService.getById(id);
        const related = await product_service_1.productService.getRelated(id, product.category.toString());
        (0, helpers_1.successResponse)(res, related);
    });
    addReview = (0, helpers_1.asyncHandler)(async (req, res) => {
        const product = await product_service_1.productService.addReview((0, params_1.getParam)(req, 'id'), req.user.id, req.body.userName, req.body.rating, req.body.comment);
        (0, helpers_1.successResponse)(res, product, 'Review added', 201);
    });
    getHomeSections = (0, helpers_1.asyncHandler)(async (_req, res) => {
        const sections = await product_service_1.productService.getHomeSections();
        (0, helpers_1.successResponse)(res, sections);
    });
}
exports.ProductController = ProductController;
exports.productController = new ProductController();
//# sourceMappingURL=product.controller.js.map