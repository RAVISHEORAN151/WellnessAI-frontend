import { app } from "./app.js";
import { connectDB } from "./db/index.js";
import { env } from "./config/env.js";

connectDB()
  .then(() => app.listen(env.PORT, () => console.log(`Server on port ${env.PORT}`)))
  .catch((err) => {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  });