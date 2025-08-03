"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { BookOpen, Mail } from "lucide-react";
import Link from "next/link";
import { otpSuccess } from "@/redux/slices/authSlice";
import { postData } from "@/api/api";
import { useDispatch, useSelector } from "react-redux";
import { fetchData } from "@/api/api";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { toast } from "react-toastify";

const VerifyOTPPage = () => {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const navigate = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const [shouldRender, setShouldRender] = useState(false); // 👈 This is key
  const [hasSentOTP, setHasSentOTP] = useState(false);

  const { userId, email, otp: devOtp } = {};

  useEffect(() => {
    const currentPath = window.location.pathname;

    if (!user) {
      navigate.push("/login");
    } else if (isAuthenticated && currentPath !== "/verify") {
      navigate.push("/dashboard/school");
    } else {
      setShouldRender(true); // All checks passed
    }
  }, [user, navigate]);

  // Timer effect
  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs.toString().padStart(2, "0")}`;
  };

  const handleChange = (value, index) => {
    if (value.length > 1) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      if (prevInput) prevInput.focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const otpCode = otp.join("");

    if (otpCode.length !== 6) {
      toast.error("Please enter complete OTP");
      return;
    }
    setIsLoading(true);

    postData("/otp/verify", { userId: user._id, otp: otpCode })
      .then((response) => {
        if (response.status === 200) {
          console.log(response.data);
          toast.success("OTP sent successfully");
          dispatch(otpSuccess());
          navigate.push("/pricing");
          setIsLoading(false);
        }
      })
      .catch((err) => {
        toast.error(
          err.response.data.message || err.message || "Failed to send OTP"
        );
        setIsLoading(false);
        console.error(err);
      });
  };

  if (!shouldRender) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin h-10 w-10 border-4 border-blue-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-md w-full space-y-8"
      >
        {/* Header */}
        <div className="text-center">
          <Link
            href="/"
            className="text-blue-600 hover:text-blue-700 transition-colors"
          >
            <h1 className="text-3xl font-bold">My School Manager</h1>
          </Link>
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
            <Mail className="h-8 w-8 text-primary-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2 text-center">
            Verify Your Email
          </h2>

          <p className="text-sm text-gray-600 mb-1 text-center">
            We’ve sent a 6-digit OTP to your email address.
          </p>

          <p className="text-sm text-blue-600 font-medium mb-4 text-center">
            📩 {email || "your email"}{" "}
            {/* dynamically show user's email if available */}
          </p>
        </div>

        {/* Form */}
        <div className="card p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 text-center mb-4">
                Enter Verification Code
              </label>
              <div className="flex justify-center space-x-3">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    id={`otp-${index}`}
                    type="text"
                    maxLength="1"
                    className="w-12 h-12 text-center text-lg font-semibold border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    value={digit}
                    onChange={(e) => handleChange(e.target.value, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                  />
                ))}
              </div>
            </div>

            <div className="text-center">
              <p className="text-sm text-gray-600">
                Time remaining:{" "}
                <span className="font-semibold text-primary-600">
                  {formatTime(timeLeft)}
                </span>
              </p>
            </div>

            <button
              type="submit"
              disabled={isLoading || timeLeft === 0}
              className="w-full bg-blue-600 text-white py-4 px-4 rounded-lg font-semibold hover:bg-blue-700 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isLoading ? <div className="loading-spinner mr-2"></div> : null}
              {isLoading ? "Verifying..." : "Verify Email"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600 text-sm">
              Didn't receive the code?{" "}
              <button
                className="text-blue-600 hover:text-primary-500 font-medium"
                onClick={() =>
                  toast.info("Resend functionality not implemented yet")
                }
              >
                Resend
              </button>
            </p>
          </div>

          {/* Development helper */}
          {devOtp && (
            <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-xs text-yellow-800">
                <strong>Development Mode:</strong> OTP is {devOtp}
              </p>
            </div>
          )}
        </div>
      </motion.div>
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default VerifyOTPPage;
