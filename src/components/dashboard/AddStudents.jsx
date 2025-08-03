"use client";
import { useState, useEffect } from "react";
import { fetchData, postData } from "@/api/api";

function AddStudents() {
  const [studentData, setStudentData] = useState({
    email: "",
    name: "",
    class: "",
    parentEmail: "",
  });
  const [students, setStudents] = useState([
    {
      _id: 1,
      fullName: "Michael Smith",
      email: "michael@student.com",
      classLevel: "Grade 10A",
      parentEmail: "parent1@email.com",
      password: "Stud2024!",
      dateAdded: "2024-01-15",
    },
    {
      _id: 2,
      fullName: "Jane Doe",
      email: "jane@student.com",
      classLevel: "Grade 11B",
      parentEmail: "parent2@email.com",
      password: "Stud2024@",
      dateAdded: "2024-01-16",
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [isCredentialLoading, setIsCredentialLoading] = useState(false);

  const classes = [
    "Grade 1A",
    "Grade 1B",
    "Grade 2A",
    "Grade 2B",
    "Grade 3A",
    "Grade 3B",
    "Grade 4A",
    "Grade 4B",
    "Grade 5A",
    "Grade 5B",
    "Grade 6A",
    "Grade 6B",
    "JSS 1A",
    "JSS 1B",
    "JSS 2A",
    "JSS 2B",
    "JSS 3A",
    "JSS 3B",
    "SS 1A",
    "SS 1B",
    "SS 2A",
    "SS 2B",
    "SS 3A",
    "SS 3B",
  ];

  const generatePassword = () => {
    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%";
    let password = "";
    for (let i = 0; i < 10; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
  };

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await fetchData("/students");
        setStudents(res.data.students);
      } catch (err) {
        console.error("Error fetching students:", err);
        showToastMessage("Failed to fetch students");
      }
    };

    fetchStudents();
  }, []);

  const handleChange = (e) => {
    setStudentData({
      ...studentData,
      [e.target.name]: e.target.value,
    });
  };

  const showToastMessage = (message) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !studentData.email ||
      !studentData.name ||
      !studentData.class ||
      !studentData.parentEmail
    ) {
      showToastMessage("Please fill in all fields");
      return;
    }

    setIsLoading(true);
    try {
      const res = await postData("/students/add", {
        fullName: studentData.name,
        email: studentData.email,
        classLevel: studentData.class,
        parentEmail: studentData.parentEmail,
        schoolId: "688d523c7e546d92d4a12892",
      });
      const newStudent = res.data.student;

      setStudents((prev) => [newStudent, ...prev]);
      setStudentData({ email: "", name: "", class: "", parentEmail: "" });
      showToastMessage(
        `Student added successfully! Credentials sent to ${studentData.email} and ${studentData.parentEmail}`
      );
    } catch (err) {
      console.error("Add student failed:", err);
      showToastMessage("Failed to add student");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendCredentials = async (student) => {
    try {
      setIsCredentialLoading(true);
      await postData(`/students/send-details/${student._id}`);
      showToastMessage(
        `Login credentials sent to ${student.email} and parent at ${student.parentEmail}`
      );
      setIsCredentialLoading(false);
    } catch (err) {
      console.error("Failed to resend credentials:", err);
      showToastMessage("Failed to send credentials");
      setIsCredentialLoading(true);
    }
  };

  return (
    <div className="space-y-8">
      {/* Add Student Form */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Add New Student
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Student Name
              </label>
              <input
                type="text"
                name="name"
                value={studentData.name}
                onChange={handleChange}
                placeholder="Enter student's full name"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Student Email
              </label>
              <input
                type="email"
                name="email"
                value={studentData.email}
                onChange={handleChange}
                placeholder="student@email.com"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Class
              </label>
              <select
                name="class"
                value={studentData.class}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
              >
                <option value="">Select class</option>
                {classes.map((className) => (
                  <option key={className} value={className}>
                    {className}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Parent Email
              </label>
              <input
                type="email"
                name="parentEmail"
                value={studentData.parentEmail}
                onChange={handleChange}
                placeholder="parent@email.com"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center">
              <svg
                className="w-5 h-5 text-blue-600 mr-2"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-blue-800 text-sm">
                Login credentials will be sent to both student and parent emails
              </span>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg font-semibold hover:bg-blue-700 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Adding Student...
              </div>
            ) : (
              "Add Student"
            )}
          </button>
        </form>
      </div>

      {/* Students List */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h3 className="text-xl font-bold text-gray-900 mb-6">
          Current Students ({students.length})
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">
                  Name
                </th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">
                  Email
                </th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">
                  Class
                </th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">
                  Parent Email
                </th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">
                  Password
                </th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr
                  key={student._id}
                  className="border-b border-gray-100 hover:bg-gray-50"
                >
                  <td className="py-4 px-4 font-medium text-gray-900">
                    {student.fullName}
                  </td>
                  <td className="py-4 px-4 text-gray-600">{student.email}</td>
                  <td className="py-4 px-4">
                    <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-sm">
                      {student.classLevel}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-gray-600">
                    {student.parentEmail}
                  </td>
                  <td className="py-4 px-4">
                    <code className="bg-gray-100 px-2 py-1 rounded text-sm font-mono">
                      Generated
                    </code>
                  </td>
                  <td className="py-4 px-4">
                    <button
                      disabled={isCredentialLoading}
                      onClick={() => handleSendCredentials(teacher._id)}
                      className="bg-green-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-green-700 transition-colors"
                    >
                      {isCredentialLoading ? (
                        <div className="flex items-center justify-center">
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                          Sendind Credentials...
                        </div>
                      ) : (
                        "Send Credentials"
                      )}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-4 right-4 bg-green-600 text-white px-6 py-4 rounded-lg shadow-lg z-50 animate-slide-up">
          <div className="flex items-center">
            <svg
              className="w-5 h-5 mr-2"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
            {toastMessage}
          </div>
        </div>
      )}
    </div>
  );
}

export default AddStudents;
