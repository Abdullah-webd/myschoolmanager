import { useSelector } from 'react-redux';

const Settings = () => {
  const { user } = useSelector(state => state.auth);

  const getThemeColor = () => {
    switch (user?.role) {
      case 'student': return 'bg-student-500 hover:bg-student-600';
      case 'teacher': return 'bg-teacher-500 hover:bg-teacher-600';
      case 'admin': return 'bg-admin-500 hover:bg-admin-600';
      default: return 'bg-blue-500 hover:bg-blue-600';
    }
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="p-4 lg:p-6 border-b border-gray-200">
        <h2 className="text-xl lg:text-2xl font-bold text-gray-900">Settings</h2>
        <p className="text-sm lg:text-base text-gray-600 mt-1">Manage your account preferences</p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 lg:p-6">
        <div className="max-w-2xl space-y-6 lg:space-y-8">
          {/* Profile Section */}
          <div className="bg-gray-50 rounded-lg p-4 lg:p-6">
            <h3 className="text-base lg:text-lg font-semibold text-gray-900 mb-4">Profile Information</h3>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 lg:w-16 lg:h-16 bg-gray-200 rounded-full flex items-center justify-center">
                  <span className="text-lg lg:text-2xl">
                    {user?.role === 'student' ? '🎓' : user?.role === 'teacher' ? '👨‍🏫' : '🏫'}
                  </span>
                </div>
                <div>
                  <h4 className="text-sm lg:text-base font-medium text-gray-900">{user?.name}</h4>
                  <p className="text-sm lg:text-base text-gray-600">{user?.email}</p>
                  <p className="text-sm text-gray-500 capitalize">{user?.role}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input
                    type="text"
                    value={user?.name || ''}
                    className="w-full px-3 py-2 text-sm lg:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    readOnly
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    value={user?.email || ''}
                    className="w-full px-3 py-2 text-sm lg:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    readOnly
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Notification Preferences */}
          <div className="bg-gray-50 rounded-lg p-4 lg:p-6">
            <h3 className="text-base lg:text-lg font-semibold text-gray-900 mb-4">Notification Preferences</h3>
            
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-2 sm:space-y-0">
                <div>
                  <h4 className="text-sm lg:text-base font-medium text-gray-900">Email Notifications</h4>
                  <p className="text-sm text-gray-600">Receive notifications via email</p>
                </div>
                <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm touch-manipulation self-start sm:self-auto">
                  Enabled
                </button>
              </div>
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-2 sm:space-y-0">
                <div>
                  <h4 className="text-sm lg:text-base font-medium text-gray-900">Push Notifications</h4>
                  <p className="text-sm text-gray-600">Receive push notifications in browser</p>
                </div>
                <button className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-4 py-2 rounded-lg text-sm touch-manipulation self-start sm:self-auto">
                  Disabled
                </button>
              </div>
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-2 sm:space-y-0">
                <div>
                  <h4 className="text-sm lg:text-base font-medium text-gray-900">SMS Notifications</h4>
                  <p className="text-sm text-gray-600">Receive important alerts via SMS</p>
                </div>
                <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm touch-manipulation self-start sm:self-auto">
                  Enabled
                </button>
              </div>
            </div>
          </div>

          {/* Security Settings */}
          <div className="bg-gray-50 rounded-lg p-4 lg:p-6">
            <h3 className="text-base lg:text-lg font-semibold text-gray-900 mb-4">Security Settings</h3>
            
            <div className="space-y-4">
              <button className={`w-full ${getThemeColor()} text-white px-4 py-2 rounded-lg text-sm lg:text-base transition-colors duration-200 touch-manipulation`}>
                Change Password
              </button>
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-2 sm:space-y-0">
                <div>
                  <h4 className="text-sm lg:text-base font-medium text-gray-900">Two-Factor Authentication</h4>
                  <p className="text-sm text-gray-600">Add an extra layer of security</p>
                </div>
                <button className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-4 py-2 rounded-lg text-sm touch-manipulation self-start sm:self-auto">
                  Setup
                </button>
              </div>
            </div>
          </div>

          {/* Theme Settings */}
          <div className="bg-gray-50 rounded-lg p-4 lg:p-6">
            <h3 className="text-base lg:text-lg font-semibold text-gray-900 mb-4">Appearance</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Theme</label>
                <select className="w-full px-3 py-2 text-sm lg:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option>Light</option>
                  <option>Dark</option>
                  <option>Auto</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Language</label>
                <select className="w-full px-3 py-2 text-sm lg:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option>English</option>
                  <option>Spanish</option>
                  <option>French</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;