// routes/authRoutes.js
import express from 'express';
import { registerUser,loginUser,onbardUser } from '../../controllers/auth/authController.js';
import { protect } from '../../middlewares/authmiddleware.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/onboarding', protect, onbardUser);

export default router;
