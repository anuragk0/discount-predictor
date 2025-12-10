import express from "express";
import dotenv from "dotenv";
dotenv.config();

console.log("Is GEMINI_KEY loaded?", !!process.env.GEMINI_KEY);

import productRoutes from "./src/routes/productRoutes.js";

const app = express();
app.use(express.json());

app.use("/api/products", productRoutes);

const PORT = process.env.PORT || 3004;
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
