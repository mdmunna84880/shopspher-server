import dotenv from "dotenv";

dotenv.config();

// Exporting all the environment variable from one place
export const env = {
    PORT: process.env.PORT || 3000,
    MONGO_URI: process.env.MONGO_URI,
};