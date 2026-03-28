import { centralErrorHandler } from "../utils/ErrorHandler.js";

// Global Express error handler
const errorHandler = (err, req, res, next) => {
    return centralErrorHandler.handleError(err, res);
};

export { errorHandler };
