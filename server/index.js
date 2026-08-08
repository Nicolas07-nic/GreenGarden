import "dotenv/config";

import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes.js";

import categoryRoutes from "./routes/category.routes.js";

import productRoutes from "./routes/product.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

// Маршрути категорій
app.use("/api/categories", categoryRoutes);

// Маршрути продуктів
app.use("/api/products", productRoutes);

// Маршрути авторизації
app.use("/api/auth", authRoutes);

// Головний маршрут
app.get("/", (req, res) => {
  res.send("GreenGarden API is running 🚀");
});

const PORT = process.env.PORT || 5050;

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
