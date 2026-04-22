import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchCustomerExpiringSalesOrders } from "../api/api";

interface ExpiringSalesOrderItem {
  so_no: { value: string; title: string };
  sku: { value: string; title: string };
  description: { value: string; title: string };
  quantity: { value: number; title: string };
  expiry_date: { value: string; title: string };
  expiration_bucket: { value: string; title: string };
}

interface CustomerExpiringSalesOrdersState {
  data: ExpiringSalesOrderItem[];
  loading: boolean;
  error: string | null;
}

const initialState: CustomerExpiringSalesOrdersState = {
  data: [],
  loading: false,
  error: null,
};

export const fetchCustomerExpiringSO = createAsyncThunk(
  "customerExpiringSalesOrders/fetch",
  async (customerId: string, { rejectWithValue }) => {
    try {
      return await fetchCustomerExpiringSalesOrders(customerId);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.msg || "API Error");
    }
  },
);

const customerExpiringSalesOrdersSlice = createSlice({
  name: "customerExpiringSalesOrders",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCustomerExpiringSO.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCustomerExpiringSO.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchCustomerExpiringSO.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default customerExpiringSalesOrdersSlice.reducer;
