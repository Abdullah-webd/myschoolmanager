import { fetchData } from "@/api/api";
import { useState, useEffect } from "react";

function AssignStudents() {
  const [allStudents, setAllStudents] = useState([]);
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [assignedStudents, setAssignedStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [dummyStudents, setDummyStudents] = useState([]);
  // Dummy students data
  //   let dummyStudents = [
  //   { _id: '1', fullName: 'Michael Smith', email: 'michael@student.com', classLevel: 'Grade 10A' },
  //   { _id: '2', fullName: 'Jane Doe', email: 'jane@student.com', classLevel: 'Grade 11B' },
  //   { _id: '3', fullName: 'David Johnson', email: 'david@student.com', classLevel: 'Grade 10A' },
  //   { _id: '4', fullName: 'Sarah Wilson', email: 'sarah@student.com', classLevel: 'Grade 11B' },
  //   { _id: '5', fullName: 'Emily Brown', email: 'emily@student.com', classLevel: 'Grade 10B' },
  // ]

  useEffect(() => {
    const fetchStudents = async () => {
      setIsLoading(true);
      try {
        const res = await fetchData("/students"); // Or your real backend URL if it's external
        if (res.status === 200) {
          setDummyStudents(res.data.students);
          console.log("student got successfully!", res);
          setIsLoading(false);
        }
      } catch (error) {
        console.error("Error fetching students:", error);
        setIsLoading(false);
      }
    };

    fetchStudents();
  }, []);

  const currentUser = {
    _id: "u1234567890",
    name: "Abdullah Ajala",
    email: "abdullahajala@example.com",
    subject: "chemistry",
    role: "teacher", // or 'student'
    profilePic: "https://i.pravatar.cc/150?img=3", // Optional
    createdAt: new Date().toISOString(),
  };

  useEffect(() => {
    // Load assigned students from localStorage

    const storageKey = `assignedStudents`;
    const stored = localStorage.getItem(storageKey);

    if (stored) {
      const assigned = JSON.parse(stored);
      setAssignedStudents(assigned);

      // Filter out already assigned students
      const available = dummyStudents.filter(
        (student) => !assigned.some((assigned) => assigned._id === student._id)
      );

      setAllStudents(available);
    } else {
      setAllStudents(dummyStudents);
    }
  }, [dummyStudents]);

  const showToastMessage = (message) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleStudentSelect = (student) => {
    setSelectedStudents((prev) => {
      const isSelected = prev.some((s) => s._id === student._id);

      if (isSelected) {
        return prev.filter((s) => s._id !== student._id);
      } else {
        return [...prev, student];
      }
    });
  };

  const handleAssignStudents = () => {
    if (selectedStudents.length === 0) {
      showToastMessage("Please select at least one student");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      const currentUser = JSON.parse(localStorage.getItem("currentUser"));
      const storageKey = `assignedStudents`;

      // Add selected students to assigned list
      const newAssigned = [...assignedStudents, ...selectedStudents];
      setAssignedStudents(newAssigned);

      // Save to localStorage
      localStorage.setItem(storageKey, JSON.stringify(newAssigned));

      // Remove assigned students from available list
      const remainingStudents = allStudents.filter(
        (student) =>
          !selectedStudents.some((selected) => selected._id === student._id)
      );

      setAllStudents(remainingStudents);

      // Clear selection
      setSelectedStudents([]);
      setIsLoading(false);

      showToastMessage(
        `${selectedStudents.length} student(s) assigned to your ${currentUser.subject} class`
      );
    }, 1500);
  };

  const filteredStudents = allStudents.filter(
    (student) =>
      student.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.classLevel?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Assign Students to My Subject
        </h2>
        <p className="text-gray-600 mb-6">
          Select students from the school to add them to your subject class.
          Already assigned students are hidden from this list.
        </p>

        {/* Search */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Search Students
          </label>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name, email, or class..."
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
          />
        </div>

        {/* Selected Count */}
        {selectedStudents.length > 0 && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <p className="text-blue-800">
              {selectedStudents.length} student(s) selected for assignment
            </p>
          </div>
        )}
      </div>

      {/* Students List */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <div className="flex justify-between items-center mb-6">
          {dummyStudents && (
            <h3 className="text-xl font-bold text-gray-900">
              Available Students ({filteredStudents.length})
            </h3>
          )}
          {selectedStudents.length > 0 && (
            <button
              onClick={handleAssignStudents}
              disabled={isLoading}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Assigning...
                </div>
              ) : (
                `Assign ${selectedStudents.length} Student(s)`
              )}
            </button>
          )}
        </div>

        {filteredStudents.length > 0 ? (
          <div className="grid gap-4">
            {filteredStudents.map((student) => (
              <div
                key={student._id}
                className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  selectedStudents.some((s) => s._id === student._id)
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200 hover:border-gray-300"
                }`}
                onClick={() => handleStudentSelect(student)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div
                      className={`w-5 h-5 rounded border-2 mr-4 flex items-center justify-center ${
                        selectedStudents.some((s) => s._id === student._id)
                          ? "border-blue-500 bg-blue-500"
                          : "border-gray-300"
                      }`}
                    >
                      {selectedStudents.some((s) => s._id === student._id) && (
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
                    <div>
                      <h4 className="font-semibold text-gray-900">
                        {student.fullName}
                      </h4>
                      <p className="text-gray-600">{student.email}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                      {student.classLevel}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : isLoading ? (
          <div className="min-h-screen flex items-center justify-center bg-white">
            <div className="animate-spin h-10 w-10 border-4 border-blue-500 border-t-transparent rounded-full" />
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">👥</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No Students Available
            </h3>
            <p className="text-gray-600">
              {searchTerm
                ? "No students match your search criteria."
                : "All students have been assigned to your subject."}
            </p>
          </div>
        )}
      </div>

      {/* Currently Assigned Students Summary */}
      {dummyStudents && assignedStudents.length > 0 && (
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            Currently Assigned Students ({assignedStudents.length})
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {assignedStudents.map((student) => (
              <div
                key={student._id}
                className="p-4 bg-green-50 border border-green-200 rounded-lg"
              >
                <h4 className="font-semibold text-gray-900">
                  {student.fullName}
                </h4>
                <p className="text-gray-600 text-sm">{student.email}</p>
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                  {student.classLevel}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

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

export default AssignStudents;
