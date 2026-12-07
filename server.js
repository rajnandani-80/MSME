import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";

import app from "./app.js";
const PORT = process.env.PORT || 4000;



// Database Connection
mongoose
  .connect(process.env.MONGODB_URI || "mongodb://localhost:27017/MSME")
  .then(() => {
    console.log("MongoDB Connected");

    // Start server
    app.listen(PORT, () => {
      console.log(`Server connected at PORT : ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB Connection Error:", err);
  });
