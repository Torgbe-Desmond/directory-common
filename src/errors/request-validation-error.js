"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RequestValidationError = void 0;
const custom_error_1 = require("./custom-error");
class RequestValidationError extends custom_error_1.CustomError {
    errors;
    statusCode = 400;
    constructor(errors) {
        super('Invalid request parameters');
        this.errors = errors;
        // Only because we are extending a built in class
        Object.setPrototypeOf(this, RequestValidationError.prototype);
    }
    serializeErrors() {
        return this.errors.map((err) => {
            // Support both older (param) and newer (path) express-validator shapes
            const field = 'path' in err ? err.path : err.param;
            return { message: err.msg, field };
        });
    }
}
exports.RequestValidationError = RequestValidationError;
