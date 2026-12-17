import express from "express";
import { authenticateToken } from "../middleware/authMiddleware.js";
import { getMyProfileController, getUsersController } from "../controllers/userController.js";

const router = express.Router()

router.get("/",authenticateToken,getUsersController)
router.get("/me",authenticateToken,getMyProfileController)

export default router