"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const product_controller_1 = require("../controllers/product.controller");
const auth_middleware_1 = require("../../../middleware/auth.middleware");
const upload_middleware_1 = require("../../../middleware/upload.middleware");
const router = (0, express_1.Router)();
router.get('/', product_controller_1.productController.list);
router.get('/search', product_controller_1.productController.search);
router.get('/home', product_controller_1.productController.getHomeSections);
router.get('/slug/:slug', product_controller_1.productController.getBySlug);
router.get('/:id', product_controller_1.productController.getById);
router.get('/:id/related', product_controller_1.productController.getRelated);
router.post('/:id/reviews', auth_middleware_1.authenticate, product_controller_1.productController.addReview);
router.post('/', auth_middleware_1.authenticate, (0, auth_middleware_1.authorize)('admin'), upload_middleware_1.upload.array('images', 5), product_controller_1.productController.create);
router.put('/:id', auth_middleware_1.authenticate, (0, auth_middleware_1.authorize)('admin'), upload_middleware_1.upload.array('images', 5), product_controller_1.productController.update);
router.delete('/:id', auth_middleware_1.authenticate, (0, auth_middleware_1.authorize)('admin'), product_controller_1.productController.delete);
exports.default = router;
//# sourceMappingURL=product.routes.js.map