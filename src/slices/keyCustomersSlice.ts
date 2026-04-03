import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../api/api";

export interface KeyCustomerItem {
  customer_code: string;
  order_count: number;
  total_ordered_quantity: number;
  total_ordered_value: number;
}

export interface KeyCustomersState {
  loading: boolean;
  error: string | null;
  data: KeyCustomerItem[];
}

const initialState: KeyCustomersState = {
  loading: false,
  error: null,
  data: [],
};

export const fetchKeyCustomers = createAsyncThunk(
  "keyCustomers/fetchKeyCustomers",
  async (skuId: string) => {
    const response = await api.get(`/inventory/${skuId}/key_customers`);
    return response.data.data.data as KeyCustomerItem[];
  }
);

const keyCustomersSlice = createSlice({
  name: "keyCustomers",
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
        state.error = action.error.message || "Failed to fetch key customers";
      });
  },
});

export default keyCustomersSlice.reducer;
