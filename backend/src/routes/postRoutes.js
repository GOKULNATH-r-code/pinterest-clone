import express from "express";

import protect from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

import {
  createPost,
  getAllPosts,
  getPostById,
} from "../controllers/postController.js";

const router = express.Router();

router.get("/", getAllPosts);

router.get("/:id", getPostById);

router.post(
  "/",
  upload.single("image"),
  protect,
  createPost
);
export default router;