import express from 'express';
import {verifyOtp } from '../../controllers/otp/otp.js';

const router = express.Router();

router.post('/verify', verifyOtp);

export default router;
