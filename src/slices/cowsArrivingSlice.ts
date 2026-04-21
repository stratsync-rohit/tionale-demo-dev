import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/api';

export interface CowArrivingDetail {
  sku: { value: string; title: string };
  description: { value: string; title: string };
  quantity: { value: number; title: string };
  total_value: { value: number; title: string };
  arrival_date: { value: string; title: string };
  supplier_code: { value: string; title: string };
}

interface CowsArrivingState {
  data: CowArrivingDetail[];
  meta: { cow_arriving_soon_count: number } | null;
  loading: boolean;
  error: string | null;
}

const initialState: CowsArrivingState = {
  data: [],
  meta: null,
  loading: false,
  error: null,
};

export const fetchCowsArriving = createAsyncThunk(
  'cowsArriving/fetch',
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get('/summary/cows_arriving');
      return res.data.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.msg || 'Failed to fetch cows arriving');
    }
  }
);

const cowsArrivingSlice = createSlice({
  name: 'cowsArriving',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCowsArriving.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCowsArriving.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload.data;
        state.meta = action.payload.meta;
      })
      .addCase(fetchCowsArriving.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default cowsArrivingSlice.reducer;