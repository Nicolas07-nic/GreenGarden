import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

// Підключаємо маршрути авторизації

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("GreenGarden API is running 🚀");
});

const PORT = 5050;

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
