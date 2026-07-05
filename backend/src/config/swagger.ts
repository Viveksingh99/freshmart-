import swaggerJsdoc from 'swagger-jsdoc';
import { config } from './index';

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'FreshMart Grocery API',
      version: '1.0.0',
      description: 'Production-ready grocery e-commerce REST API',
      contact: { name: 'FreshMart Support', email: 'support@freshmart.com' },
    },
    servers: [
      { url: `http://localhost:${config.port}/api/${config.apiVersion}`, description: 'Development' },
      { url: `https://api.freshmart.com/api/${config.apiVersion}`, description: 'Production' },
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

export const swaggerSpec = swaggerJsdoc(options);
