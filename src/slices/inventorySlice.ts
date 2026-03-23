import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../api/api";

export const fetchInventory = createAsyncThunk("inventory/fetchInventory", async () => {
  const response = await api.get("/inventory/items_list");
  return response.data.data;
});

const initialState = {
  loading: false,
  error: null,
  meta: null,
  items: [],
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
      })
      .addCase(fetchInventory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default inventorySlice.reducer;
