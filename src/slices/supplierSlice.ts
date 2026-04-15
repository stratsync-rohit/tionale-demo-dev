import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchSuppliers = createAsyncThunk('suppliers/fetchSuppliers', async () => {
  const response = await axios.get('https://dev-api.stratsync.ai/supplier/', {
    headers: {
      'accept': 'application/json',
      'x-token-stratsync': 'bc692627-a271-4d55-a8a8-02ffede5f708',
    },
  });
  return response.data.data.data;
});

const supplierSlice = createSlice({
  name: 'suppliers',
  initialState: {
    list: [],
    loading: false,
    error: null,
    selected: null,
  },
  reducers: {
    selectSupplier: (state, action) => {
      state.selected = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSuppliers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSuppliers.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchSuppliers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { selectSupplier } = supplierSlice.actions;
export default supplierSlice.reducer;
