import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/api';

export interface ExpiringPurchaseOrderDetail {
  sku: { value: string; title: string };
  description: { value: string; title: string };
  pending_quantity: { value: number; title: string };
  expiry_date: { value: string; title: string };
  order_date: { value: string; title: string };
  total_pending_value: { value: number; title: string };
}

interface ExpiringPurchaseOrdersState {
  data: ExpiringPurchaseOrderDetail[];
  meta: { purchase_orders_at_risk_count: number } | null;
  loading: boolean;
  error: string | null;
}

const initialState: ExpiringPurchaseOrdersState = {
  data: [],
  meta: null,
  loading: false,
  error: null,
};

export const fetchExpiringPurchaseOrders = createAsyncThunk(
  'expiringPurchaseOrders/fetch',
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get('/summary/expiring_purchase_orders');
      return res.data.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.msg || 'Failed to fetch expiring purchase orders');
    }
  }
);

const expiringPurchaseOrdersSlice = createSlice({
  name: 'expiringPurchaseOrders',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchExpiringPurchaseOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchExpiringPurchaseOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload.data;
        state.meta = action.payload.meta;
      })
      .addCase(fetchExpiringPurchaseOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default expiringPurchaseOrdersSlice.reducer;