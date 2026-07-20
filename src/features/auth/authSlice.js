import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  accessToken: null,
  status: "idle", // idle | loading | ready
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials(state, action) {
      state.user = action.payload.user;
      state.accessToken = action.payload.accessToken;
      state.status = "ready";
    },
    updateUserProfile(state, action) {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
      }
    },
    logoutLocal(state) {
      state.user = null;
      state.accessToken = null;
      state.status = "ready";
    },
    setAuthStatus(state, action) {
      state.status = action.payload;
    },
  },
});

export const { setCredentials, updateUserProfile, logoutLocal, setAuthStatus } = authSlice.actions;
export default authSlice.reducer;

export const selectCurrentUser = (state) => state.auth.user;
export const selectIsAuthenticated = (state) => Boolean(state.auth.accessToken);
export const selectAuthStatus = (state) => state.auth.status;
