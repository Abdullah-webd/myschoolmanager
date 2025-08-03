"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../../redux/slices/authSlice";
import { loginSuccess } from "../../redux/slices/authSlice";
import { postData } from "@/api/api";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { toast } from "react-toastify";

function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "school",
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // Dummy credentials for different roles
  const dummyCredentials = {
    school: [
      {
        email: "admin@springacademy.com",
        password: "admin",
        name: "Spring Academy",
      },
      {
        email: "principal@excellence.edu",
        password: "principal123",
        name: "Excellence High School",
      },
    ],
    teacher: [
      {
        email: "teacher@springacademy.com",
        password: "teacher",
        name: "John Doe",
        subject: "Mathematics",
      },
      {
        email: "sarah@excellence.edu",
        password: "teacher123",
        name: "Sarah Johnson",
        subject: "English",
      },
    ],
    student: [
      {
        email: "student@springacademy.com",
        password: "student",
        name: "Michael Smith",
        class: "Grade 10A",
      },
      {
        email: "jane@excellence.edu",
        password: "student123",
        name: "Jane Doe",
        class: "Grade 11B",
      },
    ],
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    // Clear errors when user starts typing
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: "",
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    postData("/auth/login", {
      email: formData.email,
      password: formData.password,
      accountType: formData.role,
    })
      .then((response) => {
        setIsLoading(false);
        const data = response.data;
        console.log("Login response:", data);
        dispatch(loginSuccess(data));

        // Check for authentication
        if (!data.isAuthenticated) {
          navigate.push("/otp");
          return;
        }

        // Check if user hasn't paid
        if (data.hasPaid === false) {
          navigate.push("/pricing");
          return;
        }

        // Check if user is not onboarded
        if (data.isOnboarded === false) {
          const savedLink = localStorage.getItem("flutterwaveRedirect");
          if (savedLink) {
            navigate.push(savedLink);
          } else {
            toast.error("No saved onboarding link found.");
          }
          return;
        }

        // If all good, go to dashboard
        navigate.push(`/dashboard/${formData.role}`);
      })
      .catch((err) => {
        setIsLoading(false);
        console.error(err);
        toast.error(
          err.response.data.message ||
            err.message ||
            "Login failed. Please check your credentials."
        );
      });

    setIsLoading(true);

    // Simulate API call
    // setTimeout(() => {
    //   const roleCredentials = dummyCredentials[formData.role]
    //   const user = roleCredentials.find(
    //     cred => cred.email === formData.email && cred.password === formData.password
    //   )

    //   if (user) {
    //     // Store user data in localStorage
    //     const userData = {
    //       ...user,
    //       role: formData.role,
    //       loginTime: new Date().toISOString()
    //     }

    //     localStorage.setItem('currentUser', JSON.stringify(userData))
    //     localStorage.setItem('isAuthenticated', 'true')

    //     // Navigate to appropriate dashboard
    //     navigate.push(`/dashboard/${formData.role}`)
    //   } else {
    //     setErrors({ general: 'Invalid email or password for the selected role' })
    //   }

    //   setIsLoading(false)
    //   dispatch(login(formData.password, 'password'))
    // }, 1500)
  };

  const roleOptions = [
    { value: "school", label: "School Admin", icon: "🏫" },
    { value: "teacher", label: "Teacher", icon: "👨‍🏫" },
    { value: "student", label: "Student", icon: "👨‍🎓" },
  ];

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
          <p className="text-gray-500 mt-2">Welcome back to your dashboard</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">
            Sign In
          </h2>
          <p className="text-gray-600 text-center mb-8">Access your account</p>

          {errors.general && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
              {errors.general}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Select Your Role
              </label>
              <div className="grid grid-cols-3 gap-2">
                {roleOptions.map((option) => (
                  <label key={option.value} className="cursor-pointer">
                    <input
                      type="radio"
                      name="role"
                      value={option.value}
                      checked={formData.role === option.value}
                      onChange={handleChange}
                      className="sr-only"
                    />
                    <div
                      className={`p-3 rounded-lg border-2 text-center transition-all ${
                        formData.role === option.value
                          ? "border-blue-500 bg-blue-50 text-blue-700"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="text-2xl mb-1">{option.icon}</div>
                      <div className="text-xs font-medium">{option.label}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-colors ${
                  errors.email
                    ? "border-red-300 focus:border-red-500"
                    : "border-gray-200 focus:border-blue-500"
                }`}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-colors ${
                  errors.password
                    ? "border-red-300 focus:border-red-500"
                    : "border-gray-200 focus:border-blue-500"
                }`}
              />
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-600 text-white py-4 px-4 rounded-lg font-semibold hover:bg-blue-700 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Signing In...
                </div>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          <div className="text-center mt-6">
            <p className="text-gray-600">
              Don't have an account?{" "}
              <Link
                href="/signup"
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Sign up
              </Link>
            </p>
          </div>

          {/* Demo Credentials */}
          <div className="mt-8 pt-6 border-t border-gray-100">
            <p className="text-xs font-medium text-gray-700 mb-3">
              Demo Credentials:
            </p>
            <div className="space-y-2 text-xs text-gray-600">
              <div>
                <strong>School:</strong> admin@springacademy.com / admin123
              </div>
              <div>
                <strong>Teacher:</strong> teacher@springacademy.com / teacher123
              </div>
              <div>
                <strong>Student:</strong> student@springacademy.com / student123
              </div>
            </div>
          </div>
        </div>
      </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}

export default LoginPage;
