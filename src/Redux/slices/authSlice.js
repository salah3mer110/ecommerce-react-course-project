import { createAsyncThunk, createSlice, isAnyOf } from "@reduxjs/toolkit";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";
const STORAGE_KEY = "auth";

<<<<<<< HEAD
function isExpired(token) {
  try {
    const { exp } = JSON.parse(atob(token.split(".")[1]));
    return typeof exp === "number" && exp * 1000 <= Date.now();
  } catch {
    return false;
  }
}

=======
function decodeToken(token) {
  try {
    return JSON.parse(atob(token.split(".")[1]));
  } catch {
    return null;
  }
}

function isExpired(token) {
  const decoded = decodeToken(token);
  const exp = decoded?.exp;
  return typeof exp === "number" && exp * 1000 <= Date.now();
}

>>>>>>> feature/admin-dashboard
function readStoredAuth() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { user: null, token: null };

    const { user, token } = JSON.parse(raw);
    if (!token || isExpired(token)) {
      localStorage.removeItem(STORAGE_KEY);
      return { user: null, token: null };
    }
    return { user, token };
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return { user: null, token: null };
  }
}

function storeAuth(user, token) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ user, token }));
}

async function authRequest(path, body) {
  const response = await fetch(`${API_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      data?.data?.data ?? data?.data?.field ?? data?.message ?? data?.error ?? "Something went wrong, please try again",
    );
  }

<<<<<<< HEAD
  // The backend returns the token in data.data.data for login
  const token = data?.token ?? data?.accessToken ?? data?.data?.data;
  const user = data?.user ?? { email: body.email }; // Backend doesn't return user object on login, so we mock it
  
=======
  // The backend returns the token in data.data.data for login (see
  // usercontroller.js loginUser: res.json({ data: { data: jwt.sign(...) } }))
  const token = data?.token ?? data?.accessToken ?? data?.data?.data;

>>>>>>> feature/admin-dashboard
  if (!token) {
    throw new Error(`${path} responded without a token`);
  }

<<<<<<< HEAD
=======
  // The backend never sends a separate user object — the JWT payload itself
  // IS { name, email, userType, role }. Decoding it is the only way to get
  // `role`, which AdminRoute needs to grant access to /admin.
  const decoded = decodeToken(token);
  const user = decoded
    ? { name: decoded.name, email: decoded.email, userType: decoded.userType, role: decoded.role }
    : { email: body.email };

>>>>>>> feature/admin-dashboard
  return { user, token };
}

export const login = createAsyncThunk(
  "auth/login",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const { user, token } = await authRequest("/Users/login", {
        email,
        password,
      });
      storeAuth(user, token);
      return { user, token };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  },
);

export const register = createAsyncThunk(
  "auth/register",
  async (userData, { rejectWithValue }) => {
    try {
      // 1. Register the user (backend doesn't return a token here)
      const response = await fetch(`${API_URL}/Users/InsertUserS`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          data?.data?.data ?? data?.message ?? data?.error ?? "Registration failed",
        );
      }

      // 2. Automatically log them in to get the token
      const { user, token } = await authRequest("/Users/login", {
        email: userData.email,
        password: userData.password,
      });
      
      storeAuth(user, token);
      return { user, token };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  },
);

const { user, token } = readStoredAuth();

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user,
    token,
    error: null,
    isLoading: false,
    isAuthenticated: Boolean(token),
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.error = null;
      state.isAuthenticated = false;
      localStorage.removeItem(STORAGE_KEY);
    },
    clearError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addMatcher(isAnyOf(login.pending, register.pending), (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addMatcher(
        isAnyOf(login.fulfilled, register.fulfilled),
        (state, action) => {
          state.user = action.payload.user;
          state.token = action.payload.token;
          state.error = null;
          state.isLoading = false;
          state.isAuthenticated = true;
        },
      )
      .addMatcher(
        isAnyOf(login.rejected, register.rejected),
        (state, action) => {
          state.user = null;
          state.token = null;
          state.error = action.payload ?? action.error.message;
          state.isLoading = false;
          state.isAuthenticated = false;
        },
      );
  },
});

export const { logout, clearError } = authSlice.actions;

export const selectUser = (state) => state.authR.user;
export const selectToken = (state) => state.authR.token;
export const selectIsAuthenticated = (state) => state.authR.isAuthenticated;
export const selectAuthError = (state) => state.authR.error;
export const selectAuthLoading = (state) => state.authR.isLoading;

export default authSlice.reducer;
