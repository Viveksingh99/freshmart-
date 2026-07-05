"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const category_controller_1 = require("../controllers/category.controller");
const auth_middleware_1 = require("../../../middleware/auth.middleware");
const upload_middleware_1 = require("../../../middleware/upload.middleware");
const router = (0, express_1.Router)();
router.get('/', category_controller_1.categoryController.getAll);
router.get('/tree', category_controller_1.categoryController.getWithSubcategories);
router.get('/slug/:slug', category_controller_1.categoryController.getBySlug);
router.post('/', auth_middleware_1.authenticate, (0, auth_middleware_1.authorize)('admin'), upload_middleware_1.upload.single('image'), category_controller_1.categoryController.create);
router.put('/:id', auth_middleware_1.authenticate, (0, auth_middleware_1.authorize)('admin'), upload_middleware_1.upload.single('image'), category_controller_1.categoryController.update);
router.delete('/:id', auth_middleware_1.authenticate, (0, auth_middleware_1.authorize)('admin'), category_controller_1.categoryController.delete);
exports.default = router;
//# sourceMappingURL=category.routes.js.map