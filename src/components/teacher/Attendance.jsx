import React, { useState, useEffect } from 'react';
import { Calendar, Users, Save, Eye, Printer, ChevronLeft, ChevronRight, Settings, BarChart3 } from 'lucide-react';






const students = [
  "John Doe",
  "Mary Jane", 
  "Tobi Ade",
  "Fatima Yusuf",
  "Grace Okonkwo",
  "Chinedu Okafor",
  "Hauwa Bello",
  "Peter Obi",
  "Sarah Ali",
  "Musa Ibrahim",
  "Kemi Ogunleye",
  "Daniel Ekong",
  "Bisi Adeyemi",
  "Seyi Adetunji",
  "Chika Nwachukwu"
];

const weekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

function Attendance() {
  const [currentView, setCurrentView] = useState('setup');
  const [totalDays, setTotalDays] = useState(100);
  const [currentDay, setCurrentDay] = useState(1);
  const [attendanceData, setAttendanceData] = useState({});
  const [jumpToDay, setJumpToDay] = useState('1');
  const [showToast, setShowToast] = useState(false);
  const [showPrintModal, setShowPrintModal] = useState(false);
  const [printDays, setPrintDays] = useState('1');
  const [printSpecificDays, setPrintSpecificDays] = useState('1, 2, 3');

  // Load data from localStorage on component mount
  useEffect(() => {
    const savedTotalDays = localStorage.getItem('totalDays');
    const savedAttendanceData = localStorage.getItem('attendanceData');
    const savedCurrentDay = localStorage.getItem('currentDay');

    if (savedTotalDays) {
      setTotalDays(parseInt(savedTotalDays));
      setCurrentView('attendance');
    }

    if (savedAttendanceData) {
      setAttendanceData(JSON.parse(savedAttendanceData));
    }

    if (savedCurrentDay) {
      setCurrentDay(parseInt(savedCurrentDay));
      setJumpToDay(savedCurrentDay);
    }
  }, []);

  // Save attendance data to localStorage whenever it changes
  useEffect(() => {
    if (Object.keys(attendanceData).length > 0) {
      localStorage.setItem('attendanceData', JSON.stringify(attendanceData));
    }
  }, [attendanceData]);

  // Save current day to localStorage
  useEffect(() => {
    localStorage.setItem('currentDay', currentDay.toString());
  }, [currentDay]);

  const handleStartAttendance = () => {
    if (totalDays >= 1 && totalDays <= 365) {
      localStorage.setItem('totalDays', totalDays.toString());
      setCurrentView('attendance');
    }
  };

  const handleAttendanceChange = (studentName, day, isPresent) => {
    const dayKey = `Day ${currentDay}`;
    
    setAttendanceData(prev => ({
      ...prev,
      [dayKey]: {
        ...prev[dayKey],
        [studentName]: {
          ...prev[dayKey]?.[studentName],
          [day]: isPresent
        }
      }
    }));
  };

  const saveAttendance = () => {
    localStorage.setItem('attendanceData', JSON.stringify(attendanceData));
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const goToPreviousDay = () => {
    if (currentDay > 1) {
      const newDay = currentDay - 1;
      setCurrentDay(newDay);
      setJumpToDay(newDay.toString());
    }
  };

  const goToNextDay = () => {
    if (currentDay < totalDays) {
      const newDay = currentDay + 1;
      setCurrentDay(newDay);
      setJumpToDay(newDay.toString());
    }
  };

  const handleJumpToDay = () => {
    const day = parseInt(jumpToDay);
    if (day >= 1 && day <= totalDays) {
      setCurrentDay(day);
    }
  };

  const getCurrentDayAttendance = () => {
    const dayKey = `Day ${currentDay}`;
    return attendanceData[dayKey] || {};
  };

  const getStudentSummary = () => {
    return students.map(student => {
      let totalPresent = 0;
      let totalDaysWithData = 0;

      Object.keys(attendanceData).forEach(dayKey => {
        const dayData = attendanceData[dayKey][student];
        if (dayData) {
          totalDaysWithData++;
          const presentCount = Object.values(dayData).filter(Boolean).length;
          totalPresent += presentCount;
        }
      });

      return {
        name: student,
        totalPresent,
        totalPossible: totalDaysWithData * 5, // 5 weekdays
        percentage: totalDaysWithData > 0 ? Math.round((totalPresent / (totalDaysWithData * 5)) * 100) : 0
      };
    });
  };

  const handlePrint = () => {
    const daysToInclude = [];
    
    if (printSpecificDays.trim()) {
      // Parse specific days
      const specificDays = printSpecificDays.split(',').map(d => d.trim()).filter(d => d);
      specificDays.forEach(day => {
        const dayNum = parseInt(day);
        if (dayNum >= 1 && dayNum <= totalDays) {
          daysToInclude.push(`Day ${dayNum}`);
        }
      });
    } else {
      // Use number of days from start
      const numDays = parseInt(printDays);
      for (let i = 1; i <= Math.min(numDays, totalDays); i++) {
        daysToInclude.push(`Day ${i}`);
      }
    }

    // Generate print content
    let printContent = `
      <html>
        <head>
          <title>Attendance Report</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            h1 { text-align: center; color: #333; }
            table { width: 100%; border-collapse: collapse; margin: 20px 0; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: center; }
            th { background-color: #f2f2f2; font-weight: bold; }
            .student-name { text-align: left; font-weight: bold; }
            .present { background-color: #d4edda; }
            .absent { background-color: #f8d7da; }
          </style>
        </head>
        <body>
          <h1>MySchoolManager - Attendance Report</h1>
          <p><strong>Report Date:</strong> ${new Date().toLocaleDateString()}</p>
          <p><strong>Days Included:</strong> ${daysToInclude.join(', ')}</p>
    `;

    daysToInclude.forEach(dayKey => {
      const dayData = attendanceData[dayKey];
      if (dayData) {
        printContent += `
          <h2>${dayKey}</h2>
          <table>
            <thead>
              <tr>
                <th>Student Name</th>
                <th>Monday</th>
                <th>Tuesday</th>
                <th>Wednesday</th>
                <th>Thursday</th>
                <th>Friday</th>
              </tr>
            </thead>
            <tbody>
        `;

        students.forEach(student => {
          const studentData = dayData[student] || {};
          printContent += `
            <tr>
              <td class="student-name">${student}</td>
              ${weekdays.map(day => `
                <td class="${studentData[day] ? 'present' : 'absent'}">
                  ${studentData[day] ? '✓' : '✗'}
                </td>
              `).join('')}
            </tr>
          `;
        });

        printContent += `
            </tbody>
          </table>
        `;
      }
    });

    printContent += `
        </body>
      </html>
    `;

    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(printContent);
      printWindow.document.close();
      printWindow.print();
    }

    setShowPrintModal(false);
  };

  const resetApp = () => {
    localStorage.removeItem('totalDays');
    localStorage.removeItem('attendanceData');
    localStorage.removeItem('currentDay');
    setCurrentView('setup');
    setAttendanceData({});
    setCurrentDay(1);
    setTotalDays(100);
  };

  // Setup Screen
  if (currentView === 'setup') {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center py-8 px-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Calendar className="w-10 h-10 text-indigo-600" />
              <h1 className="text-3xl font-bold text-gray-800">MySchoolManager</h1>
            </div>
            <p className="text-gray-600">Attendance Tracker Setup</p>
          </div>

          <div className="space-y-6">
            <div>
              <label htmlFor="totalDays" className="block text-sm font-semibold text-gray-700 mb-3">
                How many school days will attendance be taken for?
              </label>
              <input
                type="number"
                id="totalDays"
                min="1"
                max="365"
                value={totalDays}
                onChange={(e) => setTotalDays(parseInt(e.target.value) || 1)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none transition-colors text-lg text-center font-semibold"
              />
              <p className="text-xs text-gray-500 mt-2">Choose between 1 and 36 days</p>
            </div>

            <button
              onClick={handleStartAttendance}
              className="w-full bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-600 hover:to-blue-700 text-white font-semibold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center justify-center gap-3"
            >
              <Settings className="w-5 h-5" />
              Start Attendance
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Summary Screen
  if (currentView === 'summary') {
    const summaryData = getStudentSummary();
    
    return (
      <div className="min-h-screen bg-white py-8 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <BarChart3 className="w-8 h-8 text-indigo-600" />
              <h1 className="text-4xl font-bold text-gray-800">MySchoolManager – Attendance Summary</h1>
            </div>
            <p className="text-gray-600 text-lg">Student attendance overview</p>
          </div>

          {/* Navigation */}
          <div className="flex flex-wrap gap-4 justify-center mb-8">
            <button
              onClick={() => setCurrentView('attendance')}
              className="bg-white hover:bg-gray-50 text-gray-700 font-semibold py-3 px-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 flex items-center gap-2"
            >
              <Users className="w-5 h-5" />
              Back to Attendance
            </button>
            <button
              onClick={resetApp}
              className="bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-200"
            >
              Reset App
            </button>
          </div>

          {/* Summary Cards */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {summaryData.map((student, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-200">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-blue-500 rounded-full flex items-center justify-center text-white font-semibold text-sm mr-4">
                    {student.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{student.name}</h3>
                    <p className="text-sm text-gray-500">Student #{index + 1}</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-indigo-600">
                      {student.totalPresent} out of {student.totalPossible}
                    </div>
                    <div className="text-gray-600">days present</div>
                  </div>
                  
                  <div className="flex justify-center">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      student.percentage >= 80 ? 'bg-green-100 text-green-800' : 
                      student.percentage >= 60 ? 'bg-yellow-100 text-yellow-800' : 
                      'bg-red-100 text-red-800'
                    }`}>
                      {student.percentage}% attendance
                    </span>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-300 ${
                        student.percentage >= 80 ? 'bg-green-500' : 
                        student.percentage >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${student.percentage}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Main Attendance Screen
  const currentDayData = getCurrentDayAttendance();

  return (
    <div className="min-h-screen bg-white py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Users className="w-8 h-8 text-indigo-600" />
            <h1 className="text-4xl font-bold text-gray-800">MySchoolManager – Attendance Tracker</h1>
            <Calendar className="w-8 h-8 text-indigo-600" />
          </div>
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="bg-white px-4 py-2 rounded-full shadow-md text-gray-700 font-semibold">
              Day {currentDay} of {totalDays}
            </span>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
          <button
            onClick={goToPreviousDay}
            disabled={currentDay === 1}
            className="bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed text-gray-700 font-semibold py-3 px-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 flex items-center gap-2"
          >
            <ChevronLeft className="w-5 h-5" />
            Previous Day
          </button>

          <div className="flex items-center gap-2">
            <label htmlFor="jumpToDay" className="text-gray-700 font-medium">Jump to Day:</label>
            <input
              type="number"
              id="jumpToDay"
              min="1"
              max={totalDays}
              value={jumpToDay}
              onChange={(e) => setJumpToDay(e.target.value)}
              className="w-20 px-3 py-2 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none text-center font-semibold"
            />
            <button
              onClick={handleJumpToDay}
              className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
            >
              Go
            </button>
          </div>

          <button
            onClick={goToNextDay}
            disabled={currentDay === totalDays}
            className="bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed text-gray-700 font-semibold py-3 px-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 flex items-center gap-2"
          >
            Next Day
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* View Toggle */}
        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setCurrentView('summary')}
            className="bg-white hover:bg-gray-50 text-gray-700 font-semibold py-3 px-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 flex items-center gap-2"
          >
            <Eye className="w-5 h-5" />
            View Summary
          </button>
          <button
            onClick={() => setShowPrintModal(true)}
            className="bg-purple-500 hover:bg-purple-600 text-white font-semibold py-3 px-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 flex items-center gap-2"
          >
            <Printer className="w-5 h-5" />
            Print Attendance
          </button>
        </div>

        {/* Attendance Table */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200 mb-8">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">
                    Student Name
                  </th>
                  {weekdays.map(day => (
                    <th key={day} className="px-6 py-4 text-center text-sm font-semibold uppercase tracking-wider">
                      {day}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {students.map((student, studentIndex) => (
                  <tr 
                    key={studentIndex} 
                    className={`${
                      studentIndex % 2 === 0 ? 'bg-gray-50' : 'bg-white'
                    } hover:bg-blue-50 transition-colors duration-200`}
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-blue-500 rounded-full flex items-center justify-center text-white font-semibold text-sm mr-4">
                          {student.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">{student}</div>
                          <div className="text-xs text-gray-500">Student #{studentIndex + 1}</div>
                        </div>
                      </div>
                    </td>
                    {weekdays.map(day => {
                      const isChecked = currentDayData[student]?.[day] || false;
                      return (
                        <td key={day} className="px-6 py-4 text-center">
                          <div className="flex items-center justify-center">
                            <label className="relative cursor-pointer">
                              <input
                                type="checkbox"
                                checked={isChecked}
                                onChange={(e) => handleAttendanceChange(student, day, e.target.checked)}
                                className="sr-only"
                              />
                              <div 
                                className={`w-6 h-6 rounded-md border-2 transition-all duration-200 ${
                                  isChecked 
                                    ? 'bg-green-500 border-green-500 shadow-md' 
                                    : 'bg-white border-gray-300 hover:border-green-400'
                                }`}
                              >
                                {isChecked && (
                                  <svg 
                                    className="w-4 h-4 text-white absolute top-0.5 left-0.5" 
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
                            </label>
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Save Button */}
        <div className="text-center mb-8">
          <button
            onClick={saveAttendance}
            className="inline-flex items-center gap-3 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold py-4 px-8 rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 text-lg"
          >
            <Save className="w-6 h-6" />
            Save Attendance
          </button>
        </div>

        {/* Reset Button */}
        <div className="text-center">
          <button
            onClick={resetApp}
            className="bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-200"
          >
            Reset App
          </button>
        </div>
      </div>

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-pulse">
          Attendance saved successfully!
        </div>
      )}

      {/* Print Modal */}
      {showPrintModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Print Attendance</h2>
            
            <div className="space-y-6">
              <div>
                <label htmlFor="printDays" className="block text-sm font-semibold text-gray-700 mb-3">
                  How many days do you want to print?
                </label>
                <input
                  type="number"
                  id="printDays"
                  min="1"
                  max={totalDays}
                  value={printDays}
                  onChange={(e) => setPrintDays(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none text-center font-semibold"
                />
              </div>

              <div>
                <label htmlFor="printSpecificDays" className="block text-sm font-semibold text-gray-700 mb-3">
                  Which specific days to print? (comma separated like 2, 4, 5)
                </label>
                <input
                  type="text"
                  id="printSpecificDays"
                  value={printSpecificDays}
                  onChange={(e) => setPrintSpecificDays(e.target.value)}
                  placeholder="1, 2, 3"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none font-semibold"
                />
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setShowPrintModal(false)}
                  className="flex-1 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-3 px-6 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handlePrint}
                  className="flex-1 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 px-6 rounded-xl transition-colors"
                >
                  Print
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Attendance;