// redux/slices/authSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface AuthState {
  isAuth: boolean;
  user: null | {
    id: number;
    email: string;
    firstName: string;
    lastName: string;
    role: string;
  };
  token: string | null;
}

const initialState: AuthState = {
  isAuth: false,
  user: null,
  token: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuth(state, action: PayloadAction<{
      isAuth: boolean;
      user: AuthState['user'];
      token: string | null;
    }>) {
      state.isAuth = action.payload.isAuth;
      state.user = action.payload.user;
      state.token = action.payload.token;
    },
    logout(state) {
      state.isAuth = false;
      state.user = null;
      state.token = null;
    },
  },
});

export const { setAuth, logout } = authSlice.actions;
export default authSlice.reducer;