import express from "express";
const router = express.Router();

import { feedback } from "../controllers/feedbackController.js";


router.post('/', feedback);

export default router;