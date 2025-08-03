"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { onboardingSuccess } from "@/redux/slices/authSlice";
import { postData } from "@/api/api";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { toast } from "react-toastify";

function OnboardingPage() {
  const navigate = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const status = searchParams.get("status");
  const tx_ref = searchParams.get("tx_ref");
  const transaction_id = searchParams.get("transaction_id");
  const [currentStep, setCurrentStep] = useState(1);
  const [schoolData, setSchoolData] = useState(null);
  const [isLoadingUser, setIsLoadingUser] = useState(true);
  const [shouldRender, setShouldRender] = useState(false); // 👈 This is key

  const [onboardingData, setOnboardingData] = useState({
    schoolName: "",
    location: "",
    studentCapacity: "",
    schoolType: "",
    subjectsOffered: [],
    academicYear: "",
    contactPhone: "",
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const totalSteps = 3;

  // example: in payment redirect component (after Flutterwave redirects)
  useEffect(() => {
    if (status === "successful" && tx_ref && transaction_id) {
      localStorage.setItem(
        "flutterwaveRedirect",
        JSON.stringify({
          status,
          tx_ref,
          transaction_id,
        })
      );
      navigate.push(
        `/onboarding?status=${status}&tx_ref=${tx_ref}&transaction_id=${transaction_id}`
      );
    }
  }, []);

  useEffect(() => {


    if (status === "successful" && tx_ref && transaction_id) {
      const onboardingLink = `/onboarding?status=${status}&tx_ref=${tx_ref}&transaction_id=${transaction_id}`;
localStorage.setItem("flutterwaveRedirect", onboardingLink);

    }
    // Check if it's a canceled or failed payment
    if (status === "cancelled" || status === "failed") {
      navigate.push("/payment");
      return;
    }

    // Check if user tried to skip payment entirely
    if (!status && !tx_ref && !transaction_id) {
      navigate.push("/payment");
      return;
    }

    // ✅ Passed all checks, now show onboarding
    setShouldRender(true);
  }, [status, tx_ref, transaction_id]);

  useEffect(() => {
    if (!user) return; // wait until user is available
    setSchoolData(user);
    console.log("User data loaded:", user);
    setOnboardingData({
      schoolName: user.schoolName,
      location: "",
      studentCapacity: "",
      schoolType: "",
      subjectsOffered: [],
      academicYear: "",
      contactPhone: "",
    });
    setIsLoadingUser(false); // 🟢 done loading
    console.log("User data loads:", user);
  }, [user]);

  const schoolTypes = [
    "Primary School",
    "Secondary School",
    "Primary & Secondary",
    "Nursery & Primary",
    "Complete School (Nursery - Secondary)",
    "Technical College",
    "Vocational School",
  ];

  const availableSubjects = [
    "Mathematics",
    "English Language",
    "Physics",
    "Chemistry",
    "Biology",
    "Geography",
    "History",
    "Economics",
    "Government",
    "Literature",
    "Computer Science",
    "Agricultural Science",
    "Fine Arts",
    "Music",
    "Physical Education",
    "French",
    "Arabic",
    "Technical Drawing",
    "Home Economics",
    "Business Studies",
    "Civic Education",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setOnboardingData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear errors
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSubjectToggle = (subject) => {
    setOnboardingData((prev) => ({
      ...prev,
      subjectsOffered: prev.subjectsOffered.includes(subject)
        ? prev.subjectsOffered.filter((s) => s !== subject)
        : [...prev.subjectsOffered, subject],
    }));
  };

  const validateStep = (step) => {
    const newErrors = {};

    if (step === 1) {
      if (!onboardingData.schoolName.trim()) {
        newErrors.schoolName = "School name is required";
      }
      if (!onboardingData.location.trim()) {
        newErrors.location = "Location is required";
      }
      if (!onboardingData.contactPhone.trim()) {
        newErrors.contactPhone = "Contact phone is required";
      }
    }

    if (step === 2) {
      if (!onboardingData.studentCapacity) {
        newErrors.studentCapacity = "Student capacity is required";
      }
      if (!onboardingData.schoolType) {
        newErrors.schoolType = "School type is required";
      }
      if (!onboardingData.academicYear) {
        newErrors.academicYear = "Academic year is required";
      }
    }

    if (step === 3) {
      if (onboardingData.subjectsOffered.length === 0) {
        newErrors.subjectsOffered = "Please select at least one subject";
      }
    }

    return newErrors;
  };

  const handleNext = () => {
    const newErrors = validateStep(currentStep);

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    const newErrors = validateStep(currentStep);

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);

    // Simulate onboarding completion
    setTimeout(async () => {
      // Update school data with onboarding info
      const completeSchoolData = {
        ...schoolData,
        ...onboardingData,
        onboardingCompleted: true,
        onboardingDate: new Date().toISOString(),
        subscriptionStatus: "active",
      };

      localStorage.setItem("schoolData", JSON.stringify(completeSchoolData));
      localStorage.setItem(
        "currentUser",
        JSON.stringify({
          ...completeSchoolData,
          role: "school",
          email: completeSchoolData.adminEmail,
        })
      );
      localStorage.setItem("isAuthenticated", "true");
      localStorage.removeItem("pendingOnboarding");

      setIsLoading(false);
      navigate.push("/dashboard/school");

      dispatch(
        onboardingSuccess({
          ...completeSchoolData,
          role: "school",
          email: completeSchoolData.adminEmail,
        })
      );

      console.log("Onboarding data:", {
        ...completeSchoolData,
        role: "school",
        email: completeSchoolData.adminEmail,
      });

      try {
        const response = await postData("/auth/onboarding", {
          schoolName: completeSchoolData.schoolName,
          location: completeSchoolData.location,
          studentCapacity: completeSchoolData.studentCapacity,
          subjects: [completeSchoolData.subjectsOffered],
          accademicYear: completeSchoolData.academicYear,
          phoneNumber: completeSchoolData.contactPhone,
        });

        if (response.status === 200) {
          console.log("Onboarding data sent successfully");
          toast.success("Onboarding completed successfully!");
          // inside handleSubmit in onboarding page, after success
          localStorage.removeItem("flutterwaveRedirect");

          console.log("Complete school data :", response.data);
        }
      } catch (error) {
        console.error("Error sending onboarding data:", error);
        toast.error(
          error.message || "Failed to complete onboarding. Please try again."
        );
      }
    }, 2000);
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

  if (!shouldRender) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin h-10 w-10 border-4 border-blue-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 py-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-blue-600">
              My School Manager
            </h1>
            <div className="text-sm text-gray-500">
              Step {currentStep} of {totalSteps}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900">
              Complete Your School Setup
            </h2>
            <span className="text-sm text-gray-500">
              {Math.round((currentStep / totalSteps) * 100)}% Complete
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-8">
          {/* Step 1: Basic Information */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Basic School Information
                </h3>
                <p className="text-gray-600">
                  Let's start with your school's basic details
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  School Name
                </label>
                <input
                  type="text"
                  name="schoolName"
                  value={onboardingData.schoolName}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-colors ${
                    errors.schoolName
                      ? "border-red-300 focus:border-red-500"
                      : "border-gray-200 focus:border-blue-500"
                  }`}
                />
                {errors.schoolName && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.schoolName}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  School Location
                </label>
                <input
                  type="text"
                  name="location"
                  value={onboardingData.location}
                  onChange={handleChange}
                  placeholder="e.g., Lagos, Nigeria"
                  className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-colors ${
                    errors.location
                      ? "border-red-300 focus:border-red-500"
                      : "border-gray-200 focus:border-blue-500"
                  }`}
                />
                {errors.location && (
                  <p className="text-red-500 text-sm mt-1">{errors.location}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Contact Phone
                </label>
                <input
                  type="tel"
                  name="contactPhone"
                  value={onboardingData.contactPhone}
                  onChange={handleChange}
                  placeholder="e.g., +234 801 234 5678"
                  className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-colors ${
                    errors.contactPhone
                      ? "border-red-300 focus:border-red-500"
                      : "border-gray-200 focus:border-blue-500"
                  }`}
                />
                {errors.contactPhone && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.contactPhone}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Step 2: School Details */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  School Capacity & Type
                </h3>
                <p className="text-gray-600">
                  Help us understand your school's structure
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Estimated Student Capacity
                </label>
                <select
                  name="studentCapacity"
                  value={onboardingData.studentCapacity}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-colors ${
                    errors.studentCapacity
                      ? "border-red-300 focus:border-red-500"
                      : "border-gray-200 focus:border-blue-500"
                  }`}
                >
                  <option value="">Select capacity range</option>
                  <option value="1-50">1 - 50 students</option>
                  <option value="51-100">51 - 100 students</option>
                  <option value="101-300">101 - 300 students</option>
                  <option value="301-500">301 - 500 students</option>
                  <option value="501-1000">501 - 1000 students</option>
                  <option value="1000+">1000+ students</option>
                </select>
                {errors.studentCapacity && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.studentCapacity}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  School Type
                </label>
                <select
                  name="schoolType"
                  value={onboardingData.schoolType}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-colors ${
                    errors.schoolType
                      ? "border-red-300 focus:border-red-500"
                      : "border-gray-200 focus:border-blue-500"
                  }`}
                >
                  <option value="">Select school type</option>
                  {schoolTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                {errors.schoolType && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.schoolType}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Current Academic Year
                </label>
                <select
                  name="academicYear"
                  value={onboardingData.academicYear}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-colors ${
                    errors.academicYear
                      ? "border-red-300 focus:border-red-500"
                      : "border-gray-200 focus:border-blue-500"
                  }`}
                >
                  <option value="">Select academic year</option>
                  <option value="2024/2025">2024/2025</option>
                  <option value="2025/2026">2025/2026</option>
                </select>
                {errors.academicYear && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.academicYear}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Step 3: Subjects */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-purple-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Subjects Offered
                </h3>
                <p className="text-gray-600">
                  Select the subjects your school teaches
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-4">
                  Select Subjects ({onboardingData.subjectsOffered.length}{" "}
                  selected)
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-h-96 overflow-y-auto border border-gray-200 rounded-lg p-4">
                  {availableSubjects.map((subject) => (
                    <label
                      key={subject}
                      className="flex items-center cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={onboardingData.subjectsOffered.includes(
                          subject
                        )}
                        onChange={() => handleSubjectToggle(subject)}
                        className="sr-only"
                      />
                      <div
                        className={`flex items-center w-full p-3 rounded-lg border-2 transition-all ${
                          onboardingData.subjectsOffered.includes(subject)
                            ? "border-blue-500 bg-blue-50 text-blue-700"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <div
                          className={`w-4 h-4 rounded border-2 mr-3 flex items-center justify-center ${
                            onboardingData.subjectsOffered.includes(subject)
                              ? "border-blue-500 bg-blue-500"
                              : "border-gray-300"
                          }`}
                        >
                          {onboardingData.subjectsOffered.includes(subject) && (
                            <svg
                              className="w-3 h-3 text-white"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path
                                fillRule="evenodd"
                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                clipRule="evenodd"
                              />
                            </svg>
                          )}
                        </div>
                        <span className="text-sm font-medium">{subject}</span>
                      </div>
                    </label>
                  ))}
                </div>
                {errors.subjectsOffered && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.subjectsOffered}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
            <button
              onClick={handlePrevious}
              disabled={currentStep === 1}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>

            {currentStep < totalSteps ? (
              <button
                onClick={handleNext}
                className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300"
              >
                Next Step
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={isLoading}
                className="px-8 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {isLoading ? (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Completing Setup...
                  </div>
                ) : (
                  "Complete Setup"
                )}
              </button>
            )}
          </div>
        </div>
      </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}

export default OnboardingPage;
