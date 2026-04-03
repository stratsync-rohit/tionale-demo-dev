import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../api/api";

export type WarehouseBreakdownItem = {
  [key: string]: { value: string | number; title: string };
};

export interface WarehouseBreakdownState {
  loading: boolean;
  error: string | null;
  data: WarehouseBreakdownItem[];
}

const initialState: WarehouseBreakdownState = {
  loading: false,
  error: null,
  data: [],
};

export const fetchWarehouseBreakdown = createAsyncThunk(
  "warehouseBreakdown/fetchWarehouseBreakdown",
  async (skuId: string) => {
    const response = await api.get(`/inventory/${skuId}/warehouse_breakdown`);
    return response.data.data.data as WarehouseBreakdownItem[];
  }
);

const warehouseBreakdownSlice = createSlice({
  name: "warehouseBreakdown",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchWarehouseBreakdown.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWarehouseBreakdown.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchWarehouseBreakdown.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch warehouse breakdown";
      });
  },
});

export default warehouseBreakdownSlice.reducer;
