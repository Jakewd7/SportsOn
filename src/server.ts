import mongoose from "mongoose";
import dotenv from "dotenv";
import app from "./app";

dotenv.config();

const PORT = process.env.PORT || "5001";
const MONGO_URL = process.env.MONGO_URL || "invalid-url";

mongoose.connect(MONGO_URL)
.then(() => {
    console.log("Connected to mongo db");
    app.listen(PORT, () => {
        console.log(`server running on port: ${PORT}`);
    });
})
.catch((error) => console.error("error connect to database:", error));

