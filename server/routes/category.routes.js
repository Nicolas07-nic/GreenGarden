import express from "express";

import {
  getCategories,
  createCategory,
  testParams,
  updateCategory,
} from "../controllers/category.controller.js";

const router = express.Router();

router.get("/", getCategories);
router.post("/", createCategory);
router.get("/test/:id", testParams);
router.patch("/:id", updateCategory);

export default router;
