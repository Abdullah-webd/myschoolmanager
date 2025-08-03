"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import Link from "next/link";
import { loginSuccess } from "@/redux/slices/authSlice";
import { loginFailure } from "@/redux/slices/authSlice";
import { postData } from "@/api/api";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { toast } from "react-toastify";
import { Eye, EyeOff } from "lucide-react";

function SignUpPage() {
  const navigate = useRouter();
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { user } = useSelector((state) => state.auth);
  const [passwordStrength, setPasswordStrength] = useState({
    length: false,
    hasNumber: false,
    hasSymbol: false,
    hasUpper: false,
  });

  const isPasswordValid =
    passwordStrength.length &&
    passwordStrength.hasUpper &&
    passwordStrength.hasNumber &&
    passwordStrength.hasSymbol;

  const checkPasswordStrength = (password) => {
    setPasswordStrength({
      length: password.length >= 8,
      hasNumber: /\d/.test(password),
      hasSymbol: /[!@#$%^&*(),.?":{}|<>]/.test(password),
      hasUpper: /[A-Z]/.test(password),
    });
  };

  const [formData, setFormData] = useState({
    schoolName: "",
    adminEmail: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    if (e.target.name === "password") {
      checkPasswordStrength(e.target.value);
    }

    // Clear error when user starts typing
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: "",
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.schoolName.trim()) {
      newErrors.schoolName = "School name is required";
    }

    if (!formData.adminEmail.trim()) {
      newErrors.adminEmail = " email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.adminEmail)) {
      newErrors.adminEmail = "Please enter a valid email address";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    return newErrors;
  };

  useEffect(() => {
    if (user) {
      console.log("User from Redux:", user);
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);

    try {
      const response = await postData("/auth/register", {
        schoolName: formData.schoolName,
        email: formData.adminEmail, // or use formData.email — just be consistent
        password: formData.password,
        accountType: "school",
      });
      toast.success(response.data.message || "Account created successfully");
      dispatch(loginSuccess(response.data)); // set user in Redux
      setTimeout(() => {
        navigate.push("/otp");
      }, 3000);
    } catch (error) {
      const errMsg =
        error?.response?.data?.message ||
        error?.message ||
        "Signup failed. Please try again.";

      toast.error(errMsg, {
        position: "top-right",
        autoClose: 5000,
      });

      console.error("Signup error:", errMsg);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link
            href="/"
            className="text-blue-600 hover:text-blue-700 transition-colors"
          >
            <h1 className="text-3xl font-bold">My School Manager</h1>
          </Link>
          <p className="text-gray-500 mt-2">
            Join thousands of schools worldwide
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">
            Create School Account
          </h2>
          <p className="text-gray-600 text-center mb-8">
            Start your 30-day free trial today
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                School Name *
              </label>
              <input
                type="text"
                name="schoolName"
                value={formData.schoolName}
                onChange={handleChange}
                placeholder="Enter your school name"
                className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-colors ${
                  errors.schoolName
                    ? "border-red-300 focus:border-red-500"
                    : "border-gray-200 focus:border-blue-500"
                }`}
              />
              {errors.schoolName && (
                <p className="text-red-500 text-sm mt-1">{errors.schoolName}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Admin Email *
              </label>
              <input
                type="email"
                name="adminEmail"
                value={formData.adminEmail}
                onChange={handleChange}
                placeholder="admin@yourschool.com"
                className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-colors ${
                  errors.adminEmail
                    ? "border-red-300 focus:border-red-500"
                    : "border-gray-200 focus:border-blue-500"
                }`}
              />
              {errors.adminEmail && (
                <p className="text-red-500 text-sm mt-1">{errors.adminEmail}</p>
              )}
            </div>

            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password *
              </label>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a secure password"
                className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-colors ${
                  errors.password
                    ? "border-red-300 focus:border-red-500"
                    : "border-gray-200 focus:border-blue-500"
                }`}
              />
              <button
                type="button"
                className=" absolute inset-y-0 right-0 flex items-center pr-3 pt-5"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <Eye className="h-5 w-5 text-black" />
                ) : (
                  <EyeOff className="h-5 w-5 text-black" />
                )}
              </button>
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password}</p>
              )}
            </div>

            <div className="text-sm mt-2 space-y-1 text-gray-600">
              <p
                className={
                  passwordStrength.length ? "text-green-600" : "text-gray-600"
                }
              >
                {passwordStrength.length ? "✅" : "❌"} At least 8 characters
              </p>
              <p
                className={
                  passwordStrength.hasUpper ? "text-green-600" : "text-gray-600"
                }
              >
                {passwordStrength.hasUpper ? "✅" : "❌"} Contains an uppercase
                letter
              </p>
              <p
                className={
                  passwordStrength.hasNumber
                    ? "text-green-600"
                    : "text-gray-600"
                }
              >
                {passwordStrength.hasNumber ? "✅" : "❌"} Includes a number
              </p>
              <p
                className={
                  passwordStrength.hasSymbol
                    ? "text-green-600"
                    : "text-gray-600"
                }
              >
                {passwordStrength.hasSymbol ? "✅" : "❌"} Has a symbol (e.g.
                !@#)
              </p>
            </div>

            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Confirm Password *
              </label>
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm your password"
                className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-colors ${
                  errors.confirmPassword
                    ? "border-red-300 focus:border-red-500"
                    : "border-gray-200 focus:border-blue-500"
                }`}
              />
              <button
                type="button"
                className=" absolute inset-y-0 right-0 flex items-center pr-3 pt-5"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? (
                  <Eye className="h-5 w-5 text-black" />
                ) : (
                  <EyeOff className="h-5 w-5 text-black" />
                )}
              </button>
              {errors.confirmPassword && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.confirmPassword}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading || !isPasswordValid}
              className="w-full bg-blue-600 text-white py-4 px-4 rounded-lg font-semibold hover:bg-blue-700 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Creating Account...
                </div>
              ) : (
                "Create School Account"
              )}
            </button>
          </form>

          <div className="text-center mt-6">
            <p className="text-gray-600">
              Already have an account?{" "}
              <Link
                href="/login"
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Sign in
              </Link>
            </p>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-100">
            <p className="text-xs text-gray-500 text-center">
              By creating an account, you agree to our Terms of Service and
              Privacy Policy
            </p>
            <ToastContainer position="top-right" autoClose={3000} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignUpPage;
