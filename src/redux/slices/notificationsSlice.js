import { createSlice } from '@reduxjs/toolkit';
import { notifications } from '../../data/dummyData';

const initialState = {
  notifications: notifications,
  loading: false,
  error: null,
};

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    markAsRead: (state, action) => {
      const { role, notificationId } = action.payload;
      const notification = state.notifications[role].find(n => n.id === notificationId);
      if (notification) {
        notification.read = true;
      }
    },
    markAllAsRead: (state, action) => {
      const role = action.payload;
      state.notifications[role].forEach(notification => {
        notification.read = true;
      });
    },
    addNotification: (state, action) => {
      const { role, notification } = action.payload;
      state.notifications[role].unshift(notification);
    },
  },
});

export const { markAsRead, markAllAsRead, addNotification } = notificationsSlice.actions;

export default notificationsSlice.reducer;