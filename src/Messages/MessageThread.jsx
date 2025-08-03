"use client";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addMessage,
  setActiveConversation, } from "@/redux/slices/messagesSlice";


const MessageThread = () => {
  const [newMessage, setNewMessage] = useState("");
  const dispatch = useDispatch();
  const { activeConversation } = useSelector((state) => state.messages);
  const { user } = useSelector((state) => state.auth);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (newMessage.trim()) {
      const message = {
        id: Date.now(),
        senderId: user.id,
        senderName: user.name,
        content: newMessage,
        timestamp: new Date().toISOString(),
        avatar: user.avatar,
      };

      dispatch(
        addMessage({
          conversationId: activeConversation.id,
          message,
        })
      );

      setNewMessage("");
    }
  };

  const handleBackToList = () => {
    dispatch(setActiveConversation(null));
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  const getOtherParticipant = () => {
    return activeConversation.participants.find((p) => p !== user?.name);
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

  if (!activeConversation) return null;

  return (
    <div className="flex flex-col h-[80vh]">
      {/* Header */}
      <div className="p-3 lg:p-4 border-b border-gray-200 bg-white">
        <div className="flex items-center space-x-3">
          {/* Back Button for Mobile */}
          <button
            onClick={handleBackToList}
            className="lg:hidden text-gray-600 hover:text-gray-800 p-1 touch-manipulation"
          >
            <span className="text-lg">←</span>
          </button>

          <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
            <span className="text-sm">👤</span>
          </div>
          <div>
            <h3 className="text-sm lg:text-base font-semibold text-gray-900">
              {getOtherParticipant()}
            </h3>
            <p className="text-sm text-gray-500">Online</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-3 lg:p-4 bg-gray-50">
        <div className="space-y-4">
          {activeConversation.messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${
                message.senderId === user.id ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  message.senderId === user.id
                    ? "bg-blue-500 text-white rounded-br-sm"
                    : "bg-white text-gray-900 border border-gray-200"
                }`}
              >
                <p className="text-sm">{message.content}</p>
                <p
                  className={`text-xs mt-1 ${
                    message.senderId === user.id
                      ? "text-blue-100"
                      : "text-gray-500"
                  }`}
                >
                  {formatTimestamp(message.timestamp)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Message Input */}
      <div className="p-3 lg:p-4 border-t border-gray-200 bg-white">
        <form onSubmit={handleSendMessage} className="flex space-x-2 items-end">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 px-3 lg:px-4 py-2 text-sm lg:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          />
          <button
            type="submit"
            disabled={!newMessage.trim()}
            className={`px-4 lg:px-6 py-2 text-sm lg:text-base ${getThemeColor()} text-black rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed touch-manipulation`}
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
};

export default MessageThread;
