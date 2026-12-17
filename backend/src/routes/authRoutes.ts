import express from 'express'
import { login, logout, refresh, registerUser } from '../controllers/authController.js'
import { validateRequest } from '../middleware/validateRequest.js'
import { loginSchema, registerSchema } from '../validations/authValidation.js'
import { authenticateToken } from '../middleware/authMiddleware.js'


const router = express.Router()

// router.get('/hello',(req,res)=> {
//     res.json({message: "hello"})
// })

router.post("/register",validateRequest(registerSchema),registerUser)
router.post("/login",validateRequest(loginSchema),login)
router.post("/logout",authenticateToken,logout)
router.post("/refresh",refresh)

export default router
