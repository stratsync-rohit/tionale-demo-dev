import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/api';

export interface CowDetail {
  sku: { value: string; title: string };
  description: { value: string; title: string };
  keyness: { value: string; title: string };
  quantity: { value: number; title: string };
  total_value: { value: number; title: string };
  arrival_date: { value: string; title: string };
  warehouse: { value: string; title: string };
}

interface CowsState {
  data: CowDetail[];
  loading: boolean;
  error: string | null;
}

const initialState: CowsState = {
  data: [],
  loading: false,
  error: null,
};

export const fetchCows = createAsyncThunk<CowDetail[], string>(
  'cows/fetch',
  async (brand, { rejectWithValue }) => {
    try {
      const res = await api.get(`/brand/${brand}/cows`);
      return res.data.data.data || [];
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.msg || 'Failed to fetch COWs');
    }
  }
);

const cowsSlice = createSlice({
  name: 'cows',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCows.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCows.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchCows.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default cowsSlice.reducer;
