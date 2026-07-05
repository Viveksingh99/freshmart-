"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getQuery = exports.getParam = void 0;
const getParam = (req, key) => {
    const value = req.params[key];
    return Array.isArray(value) ? value[0] : value;
};
exports.getParam = getParam;
const getQuery = (req, key) => {
    const value = req.query[key];
    if (Array.isArray(value))
        return value[0];
    return value;
};
exports.getQuery = getQuery;
//# sourceMappingURL=params.js.map