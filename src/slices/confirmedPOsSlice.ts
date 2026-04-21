import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/api';

export interface ConfirmedPO {
  sku: { value: string; title: string };
  description: { value: string; title: string };
  keyness: { value: string; title: string };
  confirmed_quantity: { value: number; title: string };
  total_confirmed_value: { value: number; title: string };
  arrival_date: { value: string; title: string };
  supplier_code: { value: string; title: string };
}

interface ConfirmedPOsState {
  data: ConfirmedPO[];
  loading: boolean;
  error: string | null;
}

const initialState: ConfirmedPOsState = {
  data: [],
  loading: false,
  error: null,
};

export const fetchConfirmedPOs = createAsyncThunk<ConfirmedPO[], string>(
  'confirmedPOs/fetch',
  async (brand, { rejectWithValue }) => {
    try {
      const res = await api.get(`/brand/${brand}/confirmed_purchase_orders`);
      return res.data.data.data || [];
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.msg || 'Failed to fetch confirmed POs');
    }
  }
);

const confirmedPOsSlice = createSlice({
  name: 'confirmedPOs',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchConfirmedPOs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchConfirmedPOs.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchConfirmedPOs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default confirmedPOsSlice.reducer;
