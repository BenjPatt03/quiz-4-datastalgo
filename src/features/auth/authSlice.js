import { createSlice } from '@reduxjs/toolkit';
import { mockUsers } from '../../mock/users';

const initialState = {
  currentUser: null,
  role: null,
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action) => {
      const userId = action.payload;
      const user = mockUsers.find((u) => u.id === userId) || null;
      state.currentUser = user;
      state.role = user?.role ?? null;
      state.isAuthenticated = Boolean(user);
    },
    logout: (state) => {
      state.currentUser = null;
      state.role = null;
      state.isAuthenticated = false;
    },
  },
});

export const { login, logout } = authSlice.actions;

export const selectAuth = (state) => state.auth;
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
export const selectCurrentUser = (state) => state.auth.currentUser;
export const selectRole = (state) => state.auth.role;

export default authSlice.reducer;
