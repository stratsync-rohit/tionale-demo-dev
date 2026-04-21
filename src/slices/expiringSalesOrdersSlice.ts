import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/api';

export interface ExpiringSalesOrderDetail {
  so_no: { value: string; title: string };
  customer_code: { value: string; title: string };
  sku: { value: string; title: string };
  quantity: { value: number; title: string };
  expiry_date: { value: string; title: string };
  days_to_expire: { value: number; title: string };
}

interface ExpiringSalesOrdersState {
  data: ExpiringSalesOrderDetail[];
  meta: { sales_orders_at_risk_count: number } | null;
  loading: boolean;
  error: string | null;
}

const initialState: ExpiringSalesOrdersState = {
  data: [],
  meta: null,
  loading: false,
  error: null,
};

export const fetchExpiringSalesOrders = createAsyncThunk(
  'expiringSalesOrders/fetch',
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get('/summary/expiring_sales_orders');
      return res.data.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.msg || 'Failed to fetch expiring sales orders');
    }
  }
);

const expiringSalesOrdersSlice = createSlice({
  name: 'expiringSalesOrders',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchExpiringSalesOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchExpiringSalesOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload.data;
        state.meta = action.payload.meta;
      })
      .addCase(fetchExpiringSalesOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default expiringSalesOrdersSlice.reducer;