import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchSalesOrderExpiryBuckets } from "../api/salesOrderExpiryBuckets";

export const fetchSOExpiryBuckets = createAsyncThunk(
  "soExpiryBuckets/fetch",
  async () => {
    const data = await fetchSalesOrderExpiryBuckets();
    return data;
  }
);

const soExpiryBucketsSlice = createSlice({
  name: "soExpiryBuckets",
  initialState: {
    data: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSOExpiryBuckets.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSOExpiryBuckets.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchSOExpiryBuckets.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default soExpiryBucketsSlice.reducer;
