// models/User.js
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    schoolName: {
      type: String,
      required: true,
    },
    otp: {
      type: String,
    },
    expiresAt: {
      type: Date,
    },
    location:{
      type: String
    },
    phoneNumber:{
      type: String
    },
    studentCapacity:{
      type: String
    },
    accademicYear:{
      type: String
    },
    subjects:{
      type: [String]
    },
    isAuthenticated:{
      type: Boolean,
      default: false,
    },
    isOnboarded:{
      type: Boolean,
      default: false,
    },
    hasPaid:{
      type: Boolean,
      default: false,
    },
    accountType:{
      type:String,
      required:true,
      enum : ["school","teacher","student"],
      default:"school"
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model('User', userSchema);
export default User;
