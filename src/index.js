import { env } from "./config/env.js";
import connectToDB from "./config/db.js";
import app from "./app.js";

// Connect to Data base
connectToDB(env.MONGO_URI);

app.listen(env.PORT, () => {
    console.log(`\n${new Date().toLocaleTimeString()} ${new Date().toLocaleDateString()}: Server is started on Port ${env.PORT}`);
});