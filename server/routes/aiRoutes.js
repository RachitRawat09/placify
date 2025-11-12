import express from "express";
import { fetchInterviewData } from "../controllers/aiController.js";

const router = express.Router();
router.post("/interview", fetchInterviewData);

export default router;
