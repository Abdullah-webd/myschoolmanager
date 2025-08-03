// models/paymentModel.js
import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User", // optional but good if you're linking to a User model
    required: true,
  },
  tx_ref: { 
    type: String, 
    required: true 
  },
  email: { 
    type: String 
  },
  fullName: { 
    type: String 
  },
  amount: { 
    type: Number, 
    enum: [15000, 30000, 300000],
    required: true
  },
  plan: { 
    type: String, 
    enum: ["small", "monthly", "yearly"], 
    required: true 
  },
  autorenew: { 
    type: Boolean, 
    default: false 
  },
  status: { 
    type: String, 
    enum: ["pending", "successful", "failed", "cancelled"], 
    default: "pending" 
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  },
});

const Payment = mongoose.model("Payment", paymentSchema);
export default Payment;
