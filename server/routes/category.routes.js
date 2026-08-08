import express from "express";

import {
  getCategories,
  createCategory,
  testParams,
  updateCategory,
  deleteCategory,
} from "../controllers/category.controller.js";

const router = express.Router();

router.get("/", getCategories);
router.post("/", createCategory);
router.get("/test/:id", testParams);
router.patch("/:id", updateCategory);
router.delete("/:id", deleteCategory);

export default router;
