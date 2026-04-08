import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../api/api";

export type Customer = {
  id: string;
  name: string;
  q3: string;
  q6: string;
  ytd: string;
  pending: string;
  blocker: string;
};

export const fetchCustomers = createAsyncThunk("customers/fetch", async () => {
  const response = await api.get("/customer/");
  // Map API response to Customer[]
  return (
    response.data.data.data.map((item: any, idx: number) => ({
      id: String(idx + 1),
      name: item.customer_code?.value || "-",
      q3: String(item.ordered_quantity_last_3_months?.value ?? "-"),
      q6: String(item.ordered_quantity_last_6_months?.value ?? "-"),
      ytd: String(item.ordered_quantity_ytd?.value ?? "-"),
      pending: String(item.pending_ordered_quantity?.value ?? "-"),
      blocker: "",
    }))
  );
});

const customersSlice = createSlice({
  name: "customers",
  initialState: {
    data: [] as Customer[],
    loading: false,
    error: null as string | null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCustomers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCustomers.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchCustomers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch customers";
      });
  },
});

export default customersSlice.reducer;
