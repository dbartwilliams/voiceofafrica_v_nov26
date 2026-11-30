import express from "express";
const router = express.Router();

import {
    getUsers,
} from "../controllers/userController.js";

import { verifyToken } from "../middleware/verifyToken.js";

router.get('/',verifyToken, getUsers);

export default router;