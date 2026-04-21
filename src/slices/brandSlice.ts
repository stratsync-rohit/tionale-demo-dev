import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

interface BrandField {
  value: string | number | null;
  title: string;
}

export interface BrandData {
  brand_name: BrandField;
  reliability: BrandField;
  key_sku_count: BrandField;
  stock_in_hand_quantity: BrandField;
  cow_quantity: BrandField;
  true_available_inventory: BrandField;
  to_clear_quantity: BrandField;
  net_inventory: BrandField;
  pending_purchase_value: BrandField;
  confirmed_purchase_value: BrandField;
  item_materialization_score: BrandField;
}

interface BrandState {
  data: BrandData[];
  loading: boolean;
  error: string | null;
}

const initialState: BrandState = {
  data: [],
  loading: false,
  error: null,
};

// Async thunk to fetch brand data
export const fetchBrands = createAsyncThunk<BrandData[]>(
  'brands/fetchBrands',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get('https://dev-api.stratsync.ai/brand/', {
        headers: {
          'accept': 'application/json',
          'x-token-stratsync': 'bc692627-a271-4d55-a8a8-02ffede5f708',
        },
      });
      return response.data.data.data as BrandData[];
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch brands');
    }
  }
);

const brandSlice = createSlice({
  name: 'brands',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBrands.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBrands.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchBrands.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default brandSlice.reducer;