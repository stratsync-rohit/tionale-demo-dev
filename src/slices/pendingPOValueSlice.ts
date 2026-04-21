import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/api';

interface PendingPOValue {
  total_pending_purchase_value: {
    value: number;
    title: string;
  };
  total_pending_purchase_count: {
    value: number;
    title: string;
  };
}

interface PendingPOValueState {
  data: PendingPOValue | null;
  loading: boolean;
  error: string | null;
}

const initialState: PendingPOValueState = {
  data: null,
  loading: false,
  error: null,
};

export const fetchPendingPOValue = createAsyncThunk<PendingPOValue>(
  'pendingPOValue/fetch',
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get('/summary/pending_purchase_orders_value');
      const item = res.data.data.data[0];
      return item;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.msg || 'Failed to fetch pending PO value');
    }
  }
);

const pendingPOValueSlice = createSlice({
  name: 'pendingPOValue',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPendingPOValue.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPendingPOValue.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchPendingPOValue.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default pendingPOValueSlice.reducer;
