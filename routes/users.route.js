import express from "express";
import { body, validationResult } from "express-validator";
import { getusers ,register,login } from "../controllers/users.controller.js";
import{verifytoken} from "../middleware/verifyToken.js"
import { upload } from "../middleware/multer.js";
const router = express.Router();
router.route('/')
.get(verifytoken,getusers)
router.route('/register')
.post(upload.single("avatar"),register)
router.route('/login')
.post(login)
export default router;