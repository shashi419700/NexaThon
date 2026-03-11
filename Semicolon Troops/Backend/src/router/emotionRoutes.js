import express from "express";
import multer from "multer";
import { detectEmotion } from "../controllers/emotionController.js";

const router = express.Router();

const upload = multer();

router.post("/emotion", upload.single("image"), detectEmotion);

export default router;