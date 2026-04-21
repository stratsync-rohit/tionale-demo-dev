import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/api';

interface KeySku {
  sku: { value: string; title: string };
  description: { value: string; title: string };
  ordered_quantity_last_3_months: { value: number; title: string };
  ordered_quantity_last_6_months: { value: number; title: string };
  pending_ordered_quantity: { value: number; title: string };
}

interface KeySkusState {
  data: KeySku[];
  loading: boolean;
  error: string | null;
}

const initialState: KeySkusState = {
  data: [],
  loading: false,
  error: null,
};

export const fetchKeySkus = createAsyncThunk(
  'keySkus/fetchKeySkus',
  async (customerId: string, { rejectWithValue }) => {
    try {
      const response = await api.get(`/customer/${customerId}/key_skus`);
      return response.data.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.msg || 'API Error');
    }
  }
);

const keySkusSlice = createSlice({
  name: 'keySkus',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchKeySkus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchKeySkus.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchKeySkus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default keySkusSlice.reducer;
