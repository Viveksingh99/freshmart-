"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.swaggerSpec = void 0;
const swagger_jsdoc_1 = __importDefault(require("swagger-jsdoc"));
const index_1 = require("./index");
const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'FreshMart Grocery API',
            version: '1.0.0',
            description: 'Production-ready grocery e-commerce REST API',
            contact: { name: 'FreshMart Support', email: 'support@freshmart.com' },
        },
        servers: [
            { url: `http://localhost:${index_1.config.port}/api/${index_1.config.apiVersion}`, description: 'Development' },
            { url: `https://api.freshmart.com/api/${index_1.config.apiVersion}`, description: 'Production' },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                },
            },
        },
        security: [{ bearerAuth: [] }],
    },
    apis: ['./src/modules/**/routes/*.ts', './src/modules/**/controllers/*.ts'],
};
exports.swaggerSpec = (0, swagger_jsdoc_1.default)(options);
//# sourceMappingURL=swagger.js.map