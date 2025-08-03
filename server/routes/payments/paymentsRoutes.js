import express from 'express';
import { initiatePayment,
  verifyPayment,
  cancelPlan } from '../../controllers/payments/payments.js';
import { protect } from '../../middlewares/authmiddleware.js';
const router = express.Router();

router.post('/initiate',protect, initiatePayment);
router.get('/verify', verifyPayment);
router.put('/cancel/:tx_ref', cancelPlan);

export default router;
