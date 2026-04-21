import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Login thunk
export const login = createAsyncThunk(
  'auth/login',
  async (credentials: { email: string; token: string }, thunkAPI) => {
    const response = await fetch('https://dev-api.stratsync.ai/login', {
      method: 'POST',
      headers: {
        'accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });
    if (!response.ok) throw new Error('Login failed');
    const data = await response.json();
    return data;
  }
);

// Logout thunk
export const logout = createAsyncThunk(
  'auth/logout',
  async (sessionId: string, thunkAPI) => {
    const response = await fetch('https://dev-api.stratsync.ai/logout/', {
      method: 'POST',
      headers: {
        'accept': 'application/json',
        'x-token-stratsync': sessionId,
      },
    });
    if (!response.ok) throw new Error('Logout failed');
    return true;
  }
);

// Change password thunk
export const changePassword = createAsyncThunk(
  'auth/changePassword',
  async (
    params: { sessionId: string; old_password: string; new_password: string },
    thunkAPI
  ) => {
    const response = await fetch('https://dev-api.stratsync.ai/change_password/', {
      method: 'PUT',
      headers: {
        'accept': 'application/json',
        'Content-Type': 'application/json',
        'x-token-stratsync': params.sessionId,
      },
      body: JSON.stringify({
        old_password: params.old_password,
        new_password: params.new_password,
      }),
    });
    if (!response.ok) throw new Error('Change password failed');
    return await response.json();
  }
);

interface AuthState {
  sessionId: string | null;
  userProfile: Record<string, any> | null;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  sessionId: null,
  userProfile: null,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setSessionId(state, action) {
      state.sessionId = action.payload;
    },
    setUserProfile(state, action) {
      state.userProfile = action.payload;
    },
    clearSession(state) {
      state.sessionId = null;
      state.userProfile = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.sessionId = action.payload.data.session_id;
        state.userProfile = action.payload.data;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Login failed';
      })
      .addCase(logout.fulfilled, (state) => {
        state.sessionId = null;
        state.userProfile = null;
      })
      .addCase(changePassword.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(changePassword.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(changePassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Change password failed';
      });
  },
});

export const { setSessionId, setUserProfile, clearSession } = authSlice.actions;
export default authSlice.reducer;
