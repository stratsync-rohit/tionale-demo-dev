import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export interface InventoryNeedItem {
  sku: string;
  description: string;
  sih: number;
  cow: number;
  pso: number;
  ppo: number;
  netInv: number;
}

interface InventoryNeedState {
  items: InventoryNeedItem[];
  count: number;
  loading: boolean;
  error: string | null;
}

const initialState: InventoryNeedState = {
  items: [],
  count: 0,
  loading: false,
  error: null,
};

export const fetchItemsWithInventoryNeed = createAsyncThunk(
  'itemsWithInventoryNeed/fetch',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get('https://dev-api.stratsync.ai/inventory/items_with_inventory_need', {
        headers: {
          'accept': 'application/json',
          'x-token-stratsync': 'bc692627-a271-4d55-a8a8-02ffede5f708',
        },
      });
      const apiData = response.data.data;
      return {
        count: apiData.meta.sku_at_risk_count,
        items: apiData.data.map((item: any) => ({
          sku: item.sku.value,
          description: item.description.value,
          sih: item.sih_quanity.value,
          cow: item.cow_quantity.value,
          pso: item.pso_quanity.value,
          ppo: item.ppo_quanity.value,
          netInv: item.net_inventory_quantity.value,
        })),
      };
    } catch (err: any) {
      return rejectWithValue(err.message || 'Failed to fetch');
    }
  }
);

const itemsWithInventoryNeedSlice = createSlice({
  name: 'itemsWithInventoryNeed',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchItemsWithInventoryNeed.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchItemsWithInventoryNeed.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.items;
        state.count = action.payload.count;
      })
      .addCase(fetchItemsWithInventoryNeed.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default itemsWithInventoryNeedSlice.reducer;