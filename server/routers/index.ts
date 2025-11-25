import { Router, json } from "express";
import { signupController } from "../controllers/signupController.js";

const router = Router();

router.use(json())

router.post('/signup', signupController)

export default router


