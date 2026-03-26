import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../api/api";

export const fetchToCover = createAsyncThunk(
  "toCover/fetchToCover",
  async () => {
    const response = await api.get("/inventory/items_to_cover");
    return response.data.data;
  }
);

const initialState = {
  loading: false,
  error: null as string | null,
  meta: {} as any,
  items: [] as any[],
};

const toCoverSlice = createSlice({
  name: "toCover",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchToCover.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchToCover.fulfilled, (state, action) => {
        state.loading = false;
        state.meta = action.payload.meta;
        state.items = action.payload.data;
      })
      .addCase(fetchToCover.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Error";
      });
  },
});

export default toCoverSlice.reducer;
