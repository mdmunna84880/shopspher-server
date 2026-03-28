import cors from "cors";
import express from "express";
import morgan from "morgan";
import { errorHandler } from "./middlewares/error.middleware.js";
import { ApiError } from "./utils/ApiError.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Server health route
app.get("/", (_, res) => {
    res.send("Server is running");   
});

// Must be the last middleware
app.use(errorHandler);

export default app;