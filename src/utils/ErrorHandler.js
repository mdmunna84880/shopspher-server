import { ApiError } from "./ApiError.js";

class ErrorHandler {
    // Check if error is a trusted ApiError or an unknown bug
    isOperationalError(error) {
        if (error instanceof ApiError) return error.isOperational;
        return false;
    }

    handleError(err, res = null) {
        console.error("Error:", err.message || err);
        
        if (process.env.NODE_ENV === "development" && err.stack) {
            console.error(err.stack);
        }
        let handledError = err;

        // Coerce unknown native errors into an ApiError format
        if (!(handledError instanceof ApiError)) {
            const statusCode = handledError.statusCode || 500;
            const message = handledError.message || "Internal Server Error";
            handledError = new ApiError(statusCode, message, handledError?.errors || [], handledError.stack);
            handledError.isOperational = false; 
        }

        const responsePayload = {
            success: false,
            message: handledError.message,
            errors: handledError.errors || [],
            ...(process.env.NODE_ENV === "development" ? { stack: handledError.stack } : {})
        };

        return res?.status(handledError.statusCode).json(responsePayload);
    }
}

export const centralErrorHandler = new ErrorHandler();
