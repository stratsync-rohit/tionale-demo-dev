import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../api/api";

export interface CostDistributionItem {
  units: number;
  unit_cost: number;
}

export interface CostDistributionState {
  loading: boolean;
  error: string | null;
  data: CostDistributionItem[];
}

const initialState: CostDistributionState = {
  loading: false,
  error: null,
  data: [],
};

export const fetchCostDistribution = createAsyncThunk(
  "costDistribution/fetchCostDistribution",
  async (skuId: string) => {
    const response = await api.get(`/inventory/${skuId}/cost_distribution`);
    return response.data.data.data as CostDistributionItem[];
  }
);

const costDistributionSlice = createSlice({
  name: "costDistribution",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCostDistribution.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCostDistribution.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchCostDistribution.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch cost distribution";
      });
  },
});

export default costDistributionSlice.reducer;
