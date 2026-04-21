import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/api';

interface PendingSOValue {
  total_pending_sale_value: {
    value: number;
    title: string;
  };
  total_pending_sale_count: {
    value: number;
    title: string;
  };
}

interface PendingSOValueState {
  data: PendingSOValue | null;
  loading: boolean;
  error: string | null;
}

const initialState: PendingSOValueState = {
  data: null,
  loading: false,
  error: null,
};

export const fetchPendingSOValue = createAsyncThunk<PendingSOValue>(
  'pendingSOValue/fetch',
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get('/summary/pending_sales_orders_value');
      const item = res.data.data.data[0];
      return item;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.msg || 'Failed to fetch pending SO value');
    }
  }
);

const pendingSOValueSlice = createSlice({
  name: 'pendingSOValue',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPendingSOValue.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPendingSOValue.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchPendingSOValue.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default pendingSOValueSlice.reducer;
