import { useDispatch, useSelector } from 'react-redux';
import { markAsRead, markAllAsRead } from '@/redux/slices/notificationsSlice';

const Notifications = () => {
  const dispatch = useDispatch();
  const { notifications } = useSelector(state => state.notifications);
  const { user } = useSelector(state => state.auth);

  const userNotifications = notifications[user?.role] || [];
  const unreadCount = userNotifications.filter(n => !n.read).length;

  const handleMarkAsRead = (notificationId) => {
    dispatch(markAsRead({ role: user.role, notificationId }));
  };

  const handleMarkAllAsRead = () => {
    dispatch(markAllAsRead(user.role));
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      return `${diffInDays}d ago`;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'assignment': return 'bg-blue-100 text-blue-800';
      case 'grade': return 'bg-green-100 text-green-800';
      case 'event': return 'bg-purple-100 text-purple-800';
      case 'meeting': return 'bg-orange-100 text-orange-800';
      case 'reminder': return 'bg-yellow-100 text-yellow-800';
      case 'report': return 'bg-indigo-100 text-indigo-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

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
        <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-3 sm:space-y-0">
          <div>
            <h2 className="text-xl lg:text-2xl font-bold text-gray-900">Notifications</h2>
            <p className="text-sm lg:text-base text-gray-600 mt-1">
              {unreadCount > 0 ? `${unreadCount} unread notifications` : 'All caught up!'}
            </p>
          </div>
          
          {unreadCount > 0 && (
            <button
              onClick={handleMarkAllAsRead}
              className={`px-4 py-2 text-sm lg:text-base ${getThemeColor()} text-white rounded-lg transition-colors duration-200 touch-manipulation self-start sm:self-auto`}
            >
              Mark all as read
            </button>
          )}
        </div>
      </div>

      {/* Notifications List */}
      <div className="flex-1 overflow-y-auto">
        {userNotifications.length === 0 ? (
          <div className="flex items-center justify-center h-full p-4">
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔔</span>
              </div>
              <h3 className="text-base lg:text-lg font-medium text-gray-900 mb-2">
                No notifications yet
              </h3>
              <p className="text-sm lg:text-base text-gray-500 text-center">
                You'll see notifications here when they arrive
              </p>
            </div>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {userNotifications.map((notification) => (
              <div
                key={notification.id}
                className={`p-4 lg:p-6 hover:bg-gray-50 active:bg-gray-100 transition-colors duration-200 touch-manipulation ${
                  !notification.read ? 'bg-blue-50' : ''
                }`}
              >
                <div className="flex items-start space-x-3 lg:space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 lg:w-10 lg:h-10 bg-gray-200 rounded-full flex items-center justify-center">
                      <span className="text-sm lg:text-lg">{notification.icon}</span>
                    </div>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-2 sm:space-y-0">
                      <div className="flex flex-col sm:flex-row sm:items-center space-y-1 sm:space-y-0 sm:space-x-2">
                        <h4 className={`text-sm lg:text-base font-medium ${!notification.read ? 'text-gray-900' : 'text-gray-700'}`}>
                          {notification.title}
                        </h4>
                        <span className={`px-2 py-1 text-xs rounded-full ${getTypeColor(notification.type)}`}>
                          {notification.type}
                        </span>
                      </div>
                      
                      <div className="flex flex-col sm:flex-row sm:items-center space-y-1 sm:space-y-0 sm:space-x-2">
                        <span className="text-sm text-gray-500">
                          {formatTimestamp(notification.timestamp)}
                        </span>
                        {!notification.read && (
                          <button
                            onClick={() => handleMarkAsRead(notification.id)}
                            className="text-blue-500 hover:text-blue-700 text-sm font-medium touch-manipulation self-start sm:self-auto"
                          >
                            Mark as read
                          </button>
                        )}
                      </div>
                    </div>
                    
                    <p className={`text-xs lg:text-sm mt-1 ${!notification.read ? 'text-gray-900' : 'text-gray-600'}`}>
                      {notification.message}
                    </p>
                  </div>
                  
                  {!notification.read && (
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Notifications;