import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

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
      const response = await axios.get(
        `https://dev-api.stratsync.ai/customer/${customerId}/key_brands`,
        {
          headers: {
            'accept': 'application/json',
            'x-token-stratsync': 'bc692627-a271-4d55-a8a8-02ffede5f708',
          },
        }
      );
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
