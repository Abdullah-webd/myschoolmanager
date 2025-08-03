"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

// Teacher Dashboard Components
import AssignStudents from "@/components/teacher/AssignStudents";
import ViewMyStudents from "@/components/teacher/ViewMyStudents";
import CreateQuestions from "@/components/teacher/CreateQuestions";
import SubmitQuestions from "@/components/teacher/SubmitQuestions";
import AssignAssignments from "@/components/teacher/AssignAssignments";
import ViewSubmissions from "@/components/teacher/ViewSubmissions";
import Messages from "@/Messages/Messages";
import Notifications from '@/Notifications/Notifications'
import Settings from '@/Settings/Settings'
import { MessageCircle, Bell } from 'lucide-react';
import { SlidersHorizontal,BookMinus } from 'lucide-react';
import CoursesPage from "./courses/page";
import CreateCourse from "@/components/teacher/CreateCourse";
import Attendance from "@/components/teacher/Attendance";

function TeacherDashboard() {
  const navigate = useRouter();
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [stats, setStats] = useState({
    myStudents: 45,
    pendingGrades: 12,
    questionsCreated: 8,
    assignmentsActive: 5,
  });

  // useEffect(() => {
  //   const currentUser = localStorage.getItem("currentUser");
  //   const isAuthenticated = localStorage.getItem("isAuthenticated");

  //   if (!currentUser || !isAuthenticated) {
  //     navigate.push("/login");
  //     return;
  //   }

  //   const userData = JSON.parse(currentUser);
  //   if (userData.role !== "teacher") {
  //     navigate.push("/login");
  //     return;
  //   }

  //   setUser(userData);
  // }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("isAuthenticated");
    navigate.push("/");
  };

  const sidebarItems = [
    { id: "overview", name: "Dashboard", icon: "🏠" },
    { id: "assign-students", name: "Assign Students", icon: "👥" },
    { id: "my-students", name: "My Students", icon: "📚" },
    { id: "create-questions", name: "Create Questions", icon: "❓" },
    { id: "submit-questions", name: "Submit Questions", icon: "📤" },
    { id: "assign-assignments", name: "Assign Work", icon: "📝" },
    { id: "view-submissions", name: "View Submissions", icon: "📋" },
    { id: "courses", name: "Couses", icon: <BookMinus/> },
    { id: "attendance", name: "Attendance", icon: "📋" },
    { id: "create-courses", name: "Create Couses", icon: "📋" },
    { id: "messages", name: "Messages", icon: <MessageCircle/> },
    { id: "notifications", name: "Notifications", icon: <Bell/> },
    { id: "settings", name: "Settings", icon: <SlidersHorizontal className="w-6 h-6 text-gray-600"/> },
  ];

  // if (!user) {
  //   return (
  //     <div className="min-h-screen bg-white flex items-center justify-center">
  //       <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
  //     </div>
  //   );
  // }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0`}
      >
        <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200">
          <Link href="/" className="text-blue-600 font-bold text-lg">
            My School Manager
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-gray-500 hover:text-gray-700"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <nav className="mt-8">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center px-6 py-3 text-left hover:bg-blue-50 transition-colors ${
                activeTab === item.id
                  ? "bg-blue-50 text-blue-600 border-r-2 border-blue-600"
                  : "text-gray-700 hover:text-blue-600"
              }`}
            >
              <span className="text-xl mr-3">{item.icon}</span>
              <span className="font-medium">{item.name}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Main Content */}
      <div className="flex-1 lg:ml-0">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
              <div className="flex items-center">
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="lg:hidden text-gray-500 hover:text-gray-700 mr-4"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                </button>
                <h1 className="text-2xl font-bold text-gray-900">
                  Teacher Dashboard
                </h1>
              </div>

              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">
                    Tayo
                  </p>
                  <p className="text-sm text-gray-500">
                    Chemisry Teacher
                  </p>
                </div>
                <button
                  onClick={handleLogout}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="p-4 sm:p-6 lg:p-8 ">
          {activeTab === "overview" && (
            <div>
              {/* Welcome Section */}
              <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Welcome back, Tayo! 👨‍🏫
                </h2>
                <p className="text-gray-600 text-lg">
                  Ready to inspire young minds today? Here's your teaching
                  overview for Chemisry.
                </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                  <div className="flex items-center">
                    <div className="p-3 bg-blue-100 rounded-full">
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
                          d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"
                        />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-500">
                        My Students
                      </p>
                      <p className="text-2xl font-bold text-gray-900">
                        {stats.myStudents}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                  <div className="flex items-center">
                    <div className="p-3 bg-yellow-100 rounded-full">
                      <svg
                        className="w-8 h-8 text-yellow-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
                        />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-500">
                        Pending Grades
                      </p>
                      <p className="text-2xl font-bold text-gray-900">
                        {stats.pendingGrades}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                  <div className="flex items-center">
                    <div className="p-3 bg-green-100 rounded-full">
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
                          d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-500">
                        Questions Created
                      </p>
                      <p className="text-2xl font-bold text-gray-900">
                        {stats.questionsCreated}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                  <div className="flex items-center">
                    <div className="p-3 bg-purple-100 rounded-full">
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
                          d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 4h6m-6 4h6m-7 4h8"
                        />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-500">
                        Active Assignments
                      </p>
                      <p className="text-2xl font-bold text-gray-900">
                        {stats.assignmentsActive}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-2xl shadow-lg p-8 ">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Quick Actions
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {sidebarItems.slice(1).map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className="p-6 border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all text-left"
                    >
                      <div className="text-3xl mb-3">{item.icon}</div>
                      <h4 className="font-semibold text-gray-900 mb-2">
                        {item.name}
                      </h4>
                      <p className="text-gray-600 text-sm">
                        {item.id === "assign-students" &&
                          "Add students to your subject class"}
                        {item.id === "my-students" &&
                          "View all students in your subject"}
                        {item.id === "create-questions" &&
                          "Generate exam questions with AI"}
                        {item.id === "submit-questions" &&
                          "Submit questions to school pool"}
                        {item.id === "assign-assignments" &&
                          "Create and assign homework"}
                        {item.id === "view-submissions" &&
                          "Grade student submissions"}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

      
            {activeTab === "assign-students" && <AssignStudents />}
            {activeTab === "my-students" && <ViewMyStudents />}
            {activeTab === "create-questions" && <CreateQuestions />}
            {activeTab === "submit-questions" && <SubmitQuestions />}
            {activeTab === "assign-assignments" && <AssignAssignments />}
            {activeTab === "view-submissions" && <ViewSubmissions />}
            {activeTab === "courses" && <CoursesPage />}
            {activeTab === "attendance" && <Attendance />}
            {activeTab === "create-courses" && <CreateCourse />}
            {activeTab === "messages" && <Messages />}
            {activeTab === "notifications" && <Notifications />}
            {activeTab === "settings" && <Settings />}

        </main>
      </div>
    </div>
  );
}

export default TeacherDashboard;
