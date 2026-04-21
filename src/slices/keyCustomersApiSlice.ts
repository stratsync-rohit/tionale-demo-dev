import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/api';

export interface KeyCustomer {
  customer_code: { value: string; title: string };
}

interface KeyCustomersState {
  data: KeyCustomer[];
  loading: boolean;
  error: string | null;
}

const initialState: KeyCustomersState = {
  data: [],
  loading: false,
  error: null,
};

export const fetchKeyCustomers = createAsyncThunk<KeyCustomer[], string>(
  'keyCustomers/fetch',
  async (brand, { rejectWithValue }) => {
    try {
      const res = await api.get(`/brand/${brand}/key_customers`);
      return res.data.data.data || [];
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.msg || 'Failed to fetch key customers');
    }
  }
);

const keyCustomersSlice = createSlice({
  name: 'keyCustomersApi',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchKeyCustomers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchKeyCustomers.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchKeyCustomers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default keyCustomersSlice.reducer;
