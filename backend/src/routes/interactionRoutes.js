import express from "express";

import protect from "../middleware/authMiddleware.js";

import {
  toggleLike,
  toggleSave,
  addComment,
} from "../controllers/interactionController.js";

const router = express.Router();


// LIKE / UNLIKE
router.post(
  "/like/:postId",
  protect,
  toggleLike
);


// SAVE / UNSAVE
router.post(
  "/save/:postId",
  protect,
  toggleSave
);


// COMMENT
router.post(
  "/comment/:postId",
  protect,
  addComment
);

export default router;