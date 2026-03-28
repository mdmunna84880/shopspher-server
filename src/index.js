import { env } from "./config/env.js";
import connectToDB from "./config/db.js";
import app from "./app.js";
import { centralErrorHandler } from "./utils/ErrorHandler.js";

// Connect to Data base
connectToDB(env.MONGO_URI);

const server = app.listen(env.PORT, () => {
    console.log(`\n${new Date().toLocaleTimeString()} ${new Date().toLocaleDateString()}: Server is started on Port ${env.PORT}`);
});

// Catch unhandled promises and throw them to uncaughtException
process.on("unhandledRejection", (reason) => {
    throw reason;
});

// Handle fatal errors that bypass Express
process.on("uncaughtException", (error) => {
    centralErrorHandler.handleError(error);
    
    // Shut down gracefully on untrusted errors to prevent memory leaks or corrupted state
    if (!centralErrorHandler.isOperationalError(error)) {
        console.error("Shutting down server due to unhandled exception.");
        server.close(() => process.exit(1));
        
        setTimeout(() => process.exit(1), 3000).unref();
    }
});