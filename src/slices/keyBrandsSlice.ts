import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/api';

interface BrandName {
  value: string;
  title: string;
}

interface BrandData {
  brand_name: BrandName;
  ordered_quantity_last_3_months: { value: number; title: string };
  ordered_quantity_last_6_months: { value: number; title: string };
  pending_ordered_quantity: { value: number; title: string };
}

interface KeyBrandsState {
  data: BrandData[];
  loading: boolean;
  error: string | null;
}

const initialState: KeyBrandsState = {
  data: [],
  loading: false,
  error: null,
};

export const fetchKeyBrands = createAsyncThunk(
  'keyBrands/fetchKeyBrands',
  async (customerId: string, { rejectWithValue }) => {
    try {
      const response = await api.get(`/customer/${customerId}/key_brands`);
      return response.data.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.msg || 'API Error');
    }
  }
);

const keyBrandsSlice = createSlice({
  name: 'keyBrands',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchKeyBrands.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchKeyBrands.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchKeyBrands.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default keyBrandsSlice.reducer;
