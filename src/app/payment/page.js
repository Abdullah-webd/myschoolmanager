"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useSelector, useDispatch } from "react-redux";
import { postData } from "@/api/api";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { toast } from "react-toastify";
import { updateData } from "@/redux/slices/authSlice";
import { paidSuccess } from "@/redux/slices/authSlice";

function PaymentPage() {
  const navigate = useRouter();
  const [schoolData, setSchoolData] = useState(null);
  const [paymentData, setPaymentData] = useState({});
  const [errors, setErrors] = useState({});
  const [paymentStep, setPaymentStep] = useState("form");
  const [isLoadingUser, setIsLoadingUser] = useState(true); // 👈 loader state
  const [redirectLink, setRedirectLink] = useState();
  const[loading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  // ⏳ Wait for user from Redux
  useEffect(() => {
    if (!user) return; // wait until user is available
    setSchoolData(user);
    setIsLoadingUser(false); // 🟢 done loading
    console.log("User data loaded:", user);
  }, [user]);

  const handleChange = (e) => {
    let value = e.target.value;

    // Format card number

    setPaymentData({
      ...paymentData,
      [e.target.name]: value,
    });

    // Clear errors
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: "",
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    return newErrors;
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response = await postData("/payments/initiate", {amount: 15000, fullNme: schoolData.schoolName, email: schoolData.email, plan: 'small',autorenew: true});
      if (response.status === 200) {
        toast.success("Payment initiated successfully!");
        setRedirectLink(response.data.link);
        console.log("Payment link:", response.data.link);
        dispatch(updateData({ isPendindingOnboarding: true }));
        dispatch(paidSuccess());
        navigate.push(response.data.link);
        setLoading(false);
      }

    } catch (error) {
      toast.error("Payment initiation failed. Please try again.");
      console.error("Payment error:", error);
      setLoading(false);
    }
    
  };

    if (isLoadingUser) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin h-10 w-10 border-4 border-blue-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  // 🧠 Edge case: No user in Redux
  if (!schoolData) {
    navigate.push("/signup");
    return null;
  }


  return (
    <div className="min-h-screen bg-white">
      {/* Paystack-style Header */}
      <div className="bg-white border-b border-gray-200 py-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="text-blue-600 hover:text-blue-700 transition-colors"
            >
              <h1 className="text-xl font-bold">My School Manager</h1>
            </Link>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <svg
                className="w-4 h-4 text-green-600"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                  clipRule="evenodd"
                />
              </svg>
              <span>Secured by SSL</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-5 gap-8">
          {/* Payment Form - Takes more space */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl border border-gray-200 p-8">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Complete Your Payment
                </h2>
                <p className="text-gray-600">
                  Enter your card details to activate your subscription
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={schoolData.email}
                    disabled
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-500"
                  />
                </div>

                

                <button
                  onClick={(e)=>handleSubmit(e)}
                  disabled={loading}
                  className="w-full bg-blue-600 text-white py-4 px-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-all duration-300"
                >
                  {loading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Processing...
                </div>
              ) : (
                `Pay ${schoolData.price} Now`
              )}
                  
                </button>
              </form>
            </div>
          </div>

          {/* Order Summary - Smaller sidebar */}
          <div className="lg:col-span-2">
            <div className="bg-gray-50 rounded-2xl p-6 sticky top-8">
              <h3 className="text-lg font-bold text-gray-900 mb-6">
                Order Summary
              </h3>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">School:</span>
                  <span className="font-medium text-right">
                    {schoolData.schoolName}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Plan:</span>
                  <span className="font-medium">{schoolData.plan}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Billing:</span>
                  <span className="font-medium">Monthly</span>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4 mb-6">
                <div className="flex justify-between items-center text-xl font-bold">
                  <span>Total:</span>
                  <span className="text-blue-600">₦9,999</span>
                </div>
                <p className="text-sm text-gray-500 mt-1">per month</p>
              </div>

              <div className="space-y-3 text-sm text-gray-600">
                <div className="flex items-center">
                  <svg
                    className="w-4 h-4 text-green-600 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  30-day free trial
                </div>
                <div className="flex items-center">
                  <svg
                    className="w-4 h-4 text-green-600 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Cancel anytime
                </div>
                <div className="flex items-center">
                  <svg
                    className="w-4 h-4 text-green-600 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  24/7 support included
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}

export default PaymentPage;
