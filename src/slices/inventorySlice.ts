import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../api/api";


export const fetchInventory = createAsyncThunk(
  "inventory/fetchInventory",
  async ({ page = 1, limit = 10 }: { page?: number; limit?: number } = {}) => {
    const response = await api.get(`/inventory/items_list?page=${page}&limit=${limit}`);
    return { ...response.data.data, page, limit };
  }
);

const initialState = {
  loading: false,
  error: null as string | null,
  meta: null as any,
  items: [] as any[],
  page: 1,
  limit: 10,
};

const inventorySlice = createSlice({
  name: "inventory",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchInventory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchInventory.fulfilled, (state, action) => {
        state.loading = false;
        state.meta = action.payload.meta;
        state.items = action.payload.data;
        state.page = action.payload.page;
        state.limit = action.payload.limit;
      })
      .addCase(fetchInventory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default inventorySlice.reducer;
