import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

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
      const response = await axios.get(
        `https://dev-api.stratsync.ai/customer/${customerId}/key_skus`,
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
