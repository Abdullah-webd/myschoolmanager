"use client";
import { useDispatch, useSelector } from "react-redux";
import { markAsRead,setActiveConversation } from "@/redux/slices/messagesSlice"; 
import { setShowNewMessageModal } from "@/redux/slices/uiSlice";

const MessagesList = () => {
  const dispatch = useDispatch();
  const { conversations, activeConversation } = useSelector(
    (state) => state.messages
  );
  const { user } = useSelector((state) => state.auth);

  const handleConversationClick = (conversation) => {
    dispatch(setActiveConversation(conversation));
    if (conversation.unread) {
      dispatch(markAsRead(conversation.id));
    }
  };

  const handleNewMessage = () => {
    dispatch(setShowNewMessageModal(true));
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const isToday = date.toDateString() === now.toDateString();

    if (isToday) {
      return date.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
    }
    return date.toLocaleDateString([], { month: "short", day: "numeric" });
  };

  const getOtherParticipant = (conversation) => {
    return conversation.participants.find((p) => p !== user?.name);
  };

  const getThemeColor = () => {
    switch (user?.role) {
      case "student":
        return "bg-student-500 hover:bg-student-600";
      case "teacher":
        return "bg-teacher-500 hover:bg-teacher-600";
      case "admin":
        return "bg-admin-500 hover:bg-admin-600";
      default:
        return "bg-blue-500 hover:bg-blue-600";
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-3 lg:p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg lg:text-xl font-semibold text-gray-900">
            Messages
          </h2>
          <button
            onClick={handleNewMessage}
            className={`${getThemeColor()} text-white p-2 rounded-lg transition-colors duration-200 touch-manipulation`}
            title="New Message"
          >
            <span className="text-lg">✏️</span>
          </button>
        </div>

        <div className="relative">
          <input
            type="text"
            placeholder="Search messages..."
            className="w-full pl-10 pr-4 py-2 text-sm lg:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <span className="text-gray-400">🔍</span>
          </div>
        </div>
      </div>

      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto">
        {conversations.map((conversation) => (
          <div
            key={conversation.id}
            onClick={() => handleConversationClick(conversation)}
            className={`p-3 lg:p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 active:bg-gray-100 transition-colors duration-200 touch-manipulation ${
              activeConversation?.id === conversation.id
                ? "bg-blue-50 border-blue-200"
                : ""
            }`}
          >
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 lg:w-12 lg:h-12 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-sm lg:text-lg">👤</span>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4
                    className={`text-sm lg:text-base font-medium truncate ${
                      conversation.unread ? "text-gray-900" : "text-gray-700"
                    }`}
                  >
                    {getOtherParticipant(conversation)}
                  </h4>
                  <span className="text-xs text-gray-500 flex-shrink-0 ml-2">
                    {formatTimestamp(conversation.timestamp)}
                  </span>
                </div>

                <p
                  className={`text-xs lg:text-sm truncate mt-1 ${
                    conversation.unread
                      ? "text-gray-900 font-medium"
                      : "text-gray-600"
                  }`}
                >
                  {conversation.lastMessage}
                </p>
              </div>

              {conversation.unread && (
                <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 mt-1"></div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MessagesList;
