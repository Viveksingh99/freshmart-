"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const user_controller_1 = require("../controllers/user.controller");
const auth_middleware_1 = require("../../../middleware/auth.middleware");
const upload_middleware_1 = require("../../../middleware/upload.middleware");
const router = (0, express_1.Router)();
router.use(auth_middleware_1.authenticate);
router.put('/profile', upload_middleware_1.upload.single('profileImage'), user_controller_1.userController.updateProfile);
router.post('/addresses', user_controller_1.userController.addAddress);
router.put('/addresses/:addressId', user_controller_1.userController.updateAddress);
router.delete('/addresses/:addressId', user_controller_1.userController.deleteAddress);
router.get('/', (0, auth_middleware_1.authorize)('admin'), user_controller_1.userController.getAllUsers);
router.patch('/:id/block', (0, auth_middleware_1.authorize)('admin'), user_controller_1.userController.blockUser);
exports.default = router;
//# sourceMappingURL=user.routes.js.map