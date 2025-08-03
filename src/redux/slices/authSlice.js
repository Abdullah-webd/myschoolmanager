import { createSlice } from '@reduxjs/toolkit';
import { users } from '../../data/dummyData';

const initialState = {
  user: null,
  schoolData:null,
  isAuthenticated: false,
  hasPaid: false,
  isOnboarded: false,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    loginSuccess: (state, action) => {
      state.loading = false;
      state.user = action.payload;
      state.error = null;
    },
    loginFailure: (state, action) => {
      state.loading = false;
      state.isAuthenticated = false;
      state.user = null;
      state.error = action.payload;
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.error = null;
    },
    otpSuccess: (state, action) => {
      state.isAuthenticated = true;
    },
    updateData: (state, action) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
      }
    },
    onboardingSuccess: (state, action) => {
      state.loading = false;
      state.schoolData = action.payload;
      state.isOnboarded = true;
      state.error = null;
    },
    paidSuccess: (state) => {
      state.hasPaid = true;
      state.error = null;
    },
  },
});

export const { loginStart, loginSuccess, loginFailure, logout,otpSuccess,updateData,onboardingSucces,onboardingSuccess,paidSuccess } = authSlice.actions;

// Thunk for login
export const login = (username, password) => (dispatch) => {
  dispatch(loginStart());
  
  // Simulate API call
  setTimeout(() => {
    if (users[username] && password === 'password') {
      dispatch(loginSuccess(users[username]));
    } else {
      dispatch(loginFailure('Invalid credentials'));
    }
  }, 1000);
};

export default authSlice.reducer;