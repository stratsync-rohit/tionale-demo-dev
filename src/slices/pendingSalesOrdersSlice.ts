import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/api';

export interface PendingSalesOrder {
  so_no: { value: string; title: string };
  customer_code: { value: string; title: string };
  sku: { value: string; title: string };
  quantity: { value: number; title: string };
  expiry_date: { value: string; title: string };
  expiration_bucket: { value: string; title: string };
}

interface PendingSalesOrdersState {
  data: PendingSalesOrder[];
  loading: boolean;
  error: string | null;
}

const initialState: PendingSalesOrdersState = {
  data: [],
  loading: false,
  error: null,
};

export const fetchPendingSalesOrders = createAsyncThunk<PendingSalesOrder[], string>(
  'pendingSalesOrders/fetch',
  async (brand, { rejectWithValue }) => {
    try {
      const res = await api.get(`/brand/${brand}/pending_sales_orders`);
      return res.data.data.data || [];
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.msg || 'Failed to fetch pending sales orders');
    }
  }
);

const pendingSalesOrdersSlice = createSlice({
  name: 'pendingSalesOrders',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPendingSalesOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPendingSalesOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchPendingSalesOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default pendingSalesOrdersSlice.reducer;
