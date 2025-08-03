"use client";
import { useSelector } from 'react-redux';
import MessagesList from './MessagesList';
import MessageThread from './MessageThread';
import NewMessage from './NewMessage';

const Messages = () => {
  const { activeConversation } = useSelector(state => state.messages);
  const { showNewMessageModal } = useSelector(state => state.ui);

  return (
    <div className="flex flex-col lg:flex-row h-full bg-white">
      {/* Messages List */}
      <div className={`w-full lg:w-80 border-r border-gray-200 flex flex-col ${
        activeConversation ? 'hidden lg:flex' : 'flex'
      }`}>
        <MessagesList />
      </div>

      {/* Message Thread */}
      <div className={`flex-1 flex flex-col ${
        activeConversation ? 'flex' : 'hidden lg:flex'
      }`}>
        {activeConversation ? (
          <MessageThread />
        ) : (
          <div className="flex-1 flex items-center justify-center bg-gray-50 p-4">
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💬</span>
              </div>
              <h3 className="text-base lg:text-lg font-medium text-gray-900 mb-2">
                Select a conversation
              </h3>
              <p className="text-sm lg:text-base text-gray-500 text-center">
                Choose a conversation from the list to start messaging
              </p>
            </div>
          </div>
        )}
      </div>

      {/* New Message Modal */}
      {showNewMessageModal && <NewMessage />}
    </div>
  );
};

export default Messages;