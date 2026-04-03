import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../api/api";

export interface KeySupplierItem {
  // Define fields as per actual API response structure if available
  [key: string]: any;
}

export interface KeySuppliersState {
  loading: boolean;
  error: string | null;
  data: KeySupplierItem[];
}

const initialState: KeySuppliersState = {
  loading: false,
  error: null,
  data: [],
};

export const fetchKeySuppliers = createAsyncThunk(
  "keySuppliers/fetchKeySuppliers",
  async (skuId: string) => {
    const response = await api.get(`/inventory/${skuId}/key_suppliers`);
    return response.data.data.data as KeySupplierItem[];
  }
);

const keySuppliersSlice = createSlice({
  name: "keySuppliers",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchKeySuppliers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchKeySuppliers.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchKeySuppliers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch key suppliers";
      });
  },
});

export default keySuppliersSlice.reducer;
