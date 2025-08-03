"use client";

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createConversation } from "@/redux/slices/messagesSlice";
import { setShowNewMessageModal } from "@/redux/slices/uiSlice";

const NewMessage = () => {
  const [recipient, setRecipient] = useState("");
  const [message, setMessage] = useState("");
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (recipient && message.trim()) {
      const newConversation = {
        id: Date.now(),
        participants: [user.name, recipient],
        participantIds: [user.id, Date.now() + 1],
        lastMessage: message,
        timestamp: new Date().toISOString(),
        unread: false,
        messages: [
          {
            id: Date.now(),
            senderId: user.id,
            senderName: user.name,
            content: message,
            timestamp: new Date().toISOString(),
            avatar: user.avatar,
          },
        ],
      };

      dispatch(createConversation(newConversation));
      dispatch(setShowNewMessageModal(false));
      setRecipient("");
      setMessage("");
    }
  };

  const handleClose = () => {
    dispatch(setShowNewMessageModal(false));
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
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="p-4 lg:p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base lg:text-lg font-semibold text-gray-900">
              New Message
            </h3>
            <button
              onClick={handleClose}
              className="text-gray-400 hover:text-gray-600 transition-colors duration-200 p-1 touch-manipulation"
            >
              <span className="text-xl">×</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                To:
              </label>
              <input
                type="text"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                placeholder="Enter recipient name..."
                className="w-full px-3 py-2 text-sm lg:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Message:
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your message..."
                rows="4"
                className="w-full px-3 py-2 text-sm lg:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                required
              />
            </div>

            <div className="flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-3 pt-4">
              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-2 text-sm lg:text-base text-gray-600 hover:text-gray-800 transition-colors duration-200 touch-manipulation"
              >
                Cancel
              </button>
              <button
                type="submit"
                className={`px-6 py-2 text-sm lg:text-base ${getThemeColor()} text-black rounded-lg transition-colors duration-200 touch-manipulation`}
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default NewMessage;
