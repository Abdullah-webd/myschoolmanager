import { createSlice } from '@reduxjs/toolkit';
import { conversations } from '../../data/dummyData';

const initialState = {
  conversations: conversations,
  activeConversation: null,
  loading: false,
  error: null,
};

const messagesSlice = createSlice({
  name: 'messages',
  initialState,
  reducers: {
    setActiveConversation: (state, action) => {
      state.activeConversation = action.payload;
    },
    addMessage: (state, action) => {
      const { conversationId, message } = action.payload;
      const conversation = state.conversations.find(c => c.id === conversationId);
      if (conversation) {
        conversation.messages.push(message);
        conversation.lastMessage = message.content;
        conversation.timestamp = message.timestamp;
      }
    },
    markAsRead: (state, action) => {
      const conversationId = action.payload;
      const conversation = state.conversations.find(c => c.id === conversationId);
      if (conversation) {
        conversation.unread = false;
      }
    },
    createConversation: (state, action) => {
      state.conversations.unshift(action.payload);
    },
  },
});

export const { 
  setActiveConversation, 
  addMessage, 
  markAsRead, 
  createConversation 
} = messagesSlice.actions;

export default messagesSlice.reducer;