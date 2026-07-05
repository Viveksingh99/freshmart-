"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
const config_1 = require("./config");
const database_1 = require("./config/database");
const startServer = async () => {
    await (0, database_1.connectDB)();
    app_1.default.listen(config_1.config.port, () => {
        console.log(`Server running on port ${config_1.config.port} in ${config_1.config.env} mode`);
        console.log(`API Docs: http://localhost:${config_1.config.port}/api/${config_1.config.apiVersion}/docs`);
    });
};
startServer();
//# sourceMappingURL=server.js.map