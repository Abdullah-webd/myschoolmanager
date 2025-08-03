import axios from 'axios';
import { v4 as uuidv4 } from 'uuid';
import Payment from '../../models/payments/payments.js';
import User from '../../models/user/user.js';

const FLW_SECRET_KEY = 'FLWSECK_TEST-769e9db540aef513a9973427f66f4daf-X';

export const initiatePayment = async (req, res) => {
  const { amount, email, fullName, plan, autorenew } = req.body;
  const tx_ref = uuidv4();

  console.log(req.user);

  if(!req.user.id){
    return res.status(401).json({ error: 'User not authenticated' });
  }

  try {
    const response = await axios.post(
      'https://api.flutterwave.com/v3/payments',
      {
        tx_ref,
        amount,
        currency: 'NGN',
        redirect_url: 'http://localhost:3000/onboarding',
        customer: {
          email,
          name: fullName
        },
        customizations: {
          title: 'Your App Name',
          description: `Payment for ${plan} plan`
        }
      },
      {
        headers: {
          Authorization: `Bearer ${FLW_SECRET_KEY}`
        }
      }
    );

    await Payment.create({
      user: req.user.id, // Assuming user is authenticated and req.user is set
      tx_ref,
      email,
      fullName,
      amount,
      plan,
      autorenew,
      status: 'pending'
    });
      const user = await User.findById(req.user.id);
      user.hasPaid= true; // Mark user as paid
      await user.save();
      console.log(user)

    res.status(200).json({ link: response.data.data.link,tx_ref });
  } catch (err) {
    console.error('Payment Error:', err.message);
    res.status(500).json({ error: 'Payment initiation failed' });
  }
};

export const verifyPayment = async (req, res) => {
  const { tx_ref } = req.query;

  if (!tx_ref) {
    return res.status(400).json({ error: 'Missing tx_ref in query' });
  }

  try {
    // 1. Check local DB first
    const payment = await Payment.findOne({ tx_ref });


    if (!payment) {
      return res.status(404).json({
        status: 'not-found',
        message: 'No payment record found for this reference',
      });
    }

    // 2. If already verified
    if (payment.status && payment.status !== 'pending') {
      return res.status(200).json({
        status: payment.status,
        message: `Payment already marked as ${payment.status}`,
        payment,
      });
    }


    // 3. Try verifying with Flutterwave
    const flutterRes = await axios.get(
      `https://api.flutterwave.com/v3/transactions/verify_by_reference?tx_ref=${tx_ref}`,
      {
        headers: {
          Authorization: `Bearer ${FLW_SECRET_KEY}`,
        },
      }
    );

    const flutterData = flutterRes.data?.data;

    if (!flutterData) {
      return res.status(200).json({
        status: 'pending',
        message: 'Payment still pending or not yet made',
        payment,
      });
    }

    // 4. Update status in DB
    payment.status = flutterData.status;
    
    await payment.save();

    return res.status(200).json({
      status: flutterData.status,
      message: `Payment ${flutterData.status}`,
      payment,
      flutterwave: flutterData,
    });
  } catch (err) {
    console.error('Verification error:', err.response?.data || err.message);

    return res.status(500).json({
      status: 'error',
      message: 'Something went wrong during verification',
      details: err.response?.data || err.message,
    });
  }
};

export const cancelPlan = async (req, res) => {
  const { tx_ref } = req.params;

  try {
    const payment = await Payment.findOne({ tx_ref });
    if (!payment) return res.status(404).json({ error: 'Payment not found' });

    payment.status = 'cancelled';
    await payment.save();

    res.status(200).json({ message: 'Plan cancelled successfully' });
  } catch (err) {
    console.error('Cancel error:', err.message);
    res.status(500).json({ error: 'Failed to cancel plan' });
  }
};
