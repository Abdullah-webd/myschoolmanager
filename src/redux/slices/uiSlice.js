import { createSlice } from '@reduxjs/toolkit';
import { TABS } from '../../utils/constants';

const initialState = {
  activeTab: TABS.MESSAGES,
  sidebarOpen: false,
  showNewMessageModal: false,
  theme: 'light',
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setActiveTab: (state, action) => {
      state.activeTab = action.payload;
    },
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSidebarOpen: (state, action) => {
      state.sidebarOpen = action.payload;
    },
    setShowNewMessageModal: (state, action) => {
      state.showNewMessageModal = action.payload;
    },
    setTheme: (state, action) => {
      state.theme = action.payload;
    },
  },
});

export const { 
  setActiveTab, 
  toggleSidebar, 
  setSidebarOpen, 
  setShowNewMessageModal, 
  setTheme 
} = uiSlice.actions;

export default uiSlice.reducer;