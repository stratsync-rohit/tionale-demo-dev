import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../api/api";

export const fetchKPIs = createAsyncThunk("kpi/fetchKPIs", async () => {
  const response = await api.get("/inventory/");
  // The API returns an object with keys like total_inventory_quantity: { value, title }
  // We'll keep the structure as-is for the reducer/UI to use value and title
  return response.data.data.data[0];
});

const initialState = {
  loading: false,
  error: null,
  kpis: null, // Will be an object with keys: { value, title }
};

const kpiSlice = createSlice({
  name: "kpi",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchKPIs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchKPIs.fulfilled, (state, action) => {
        state.loading = false;
        state.kpis = action.payload;
      })
      .addCase(fetchKPIs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default kpiSlice.reducer;
