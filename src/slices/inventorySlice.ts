// Fetch warehouse breakdown for a SKU
export const fetchWarehouseBreakdown = createAsyncThunk(
  "inventory/fetchWarehouseBreakdown",
  async (sku_id: string) => {
    const response = await api.get(`/inventory/${sku_id}/warehouse_breakdown`);
    return { sku_id, data: response.data.data.data };
  }
);

// Fetch key suppliers for a SKU
export const fetchKeySuppliers = createAsyncThunk(
  "inventory/fetchKeySuppliers",
  async (sku_id: string) => {
    const response = await api.get(`/inventory/${sku_id}/key_suppliers`);
    return { sku_id, data: response.data.data.data };
  }
);

// Fetch key customers for a SKU
export const fetchKeyCustomers = createAsyncThunk(
  "inventory/fetchKeyCustomers",
  async (sku_id: string) => {
    const response = await api.get(`/inventory/${sku_id}/key_customers`);
    return { sku_id, data: response.data.data.data };
  }
);
// Fetch cost distribution for a SKU
export const fetchCostDistribution = createAsyncThunk(
  "inventory/fetchCostDistribution",
  async (sku_id: string) => {
    const response = await api.get(`/inventory/${sku_id}/cost_distribution`);
    // response.data.data.data is the array
    return { sku_id, data: response.data.data.data };
  }
);
// Fetch items with inventory need (alert section)
export const fetchInventoryNeed = createAsyncThunk(
  "inventory/fetchInventoryNeed",
  async () => {
    const response = await api.get("/inventory/items_with_inventory_need");
    // response.data.data.data is the array, response.data.data.meta.sku_at_risk_count is the count
    return response.data.data;
  }
);

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../api/api";
// Fetch inventory summary stats
export const fetchInventoryStats = createAsyncThunk(
  "inventory/fetchInventoryStats",
  async () => {
    const response = await api.get("/inventory/");
    // response.data.data.data[0] contains the stats object
    return response.data.data.data[0];
  }
);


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
  limit: 15,
  statsLoading: false,
  statsError: null as string | null,
  stats: null as any,
  inventoryNeedLoading: false,
  inventoryNeedError: null as string | null,
  inventoryNeed: [],
  inventoryNeedMeta: null as any,
  costDistribution: {}, // { [sku_id]: costDistribution[] }
  costDistributionLoading: {}, // { [sku_id]: boolean }
  costDistributionError: {}, // { [sku_id]: string|null }

  warehouseBreakdown: {}, // { [sku_id]: warehouseBreakdown[] }
  warehouseBreakdownLoading: {}, // { [sku_id]: boolean }
  warehouseBreakdownError: {}, // { [sku_id]: string|null }

  keySuppliers: {}, // { [sku_id]: keySuppliers[] }
  keySuppliersLoading: {}, // { [sku_id]: boolean }
  keySuppliersError: {}, // { [sku_id]: string|null }

  keyCustomers: {}, // { [sku_id]: keyCustomers[] }
  keyCustomersLoading: {}, // { [sku_id]: boolean }
  keyCustomersError: {}, // { [sku_id]: string|null }
};

const inventorySlice = createSlice({
  name: "inventory",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
        // Inventory need (alert)
        builder
          .addCase(fetchInventoryNeed.pending, (state) => {
            state.inventoryNeedLoading = true;
            state.inventoryNeedError = null;
          })
          .addCase(fetchInventoryNeed.fulfilled, (state, action) => {
            state.inventoryNeedLoading = false;
            state.inventoryNeed = action.payload.data;
            state.inventoryNeedMeta = action.payload.meta;
          })
          .addCase(fetchInventoryNeed.rejected, (state, action) => {
            state.inventoryNeedLoading = false;
            state.inventoryNeedError = action.error.message;
          });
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
      })

      // Inventory stats
      .addCase(fetchInventoryStats.pending, (state) => {
        state.statsLoading = true;
        state.statsError = null;
      })
      .addCase(fetchInventoryStats.fulfilled, (state, action) => {
        state.statsLoading = false;
        state.stats = action.payload;
      })
      .addCase(fetchInventoryStats.rejected, (state, action) => {
        state.statsLoading = false;
        state.statsError = action.error.message;
      })

      // Warehouse Breakdown per SKU
      .addCase(fetchWarehouseBreakdown.pending, (state, action) => {
        const sku_id = action.meta.arg;
        state.warehouseBreakdownLoading[sku_id] = true;
        state.warehouseBreakdownError[sku_id] = null;
      })
      .addCase(fetchWarehouseBreakdown.fulfilled, (state, action) => {
        const { sku_id, data } = action.payload;
        state.warehouseBreakdownLoading[sku_id] = false;
        state.warehouseBreakdown[sku_id] = data;
      })
      .addCase(fetchWarehouseBreakdown.rejected, (state, action) => {
        const sku_id = action.meta.arg;
        state.warehouseBreakdownLoading[sku_id] = false;
        state.warehouseBreakdownError[sku_id] = action.error.message;
      })

      // Key Suppliers per SKU
      .addCase(fetchKeySuppliers.pending, (state, action) => {
        const sku_id = action.meta.arg;
        state.keySuppliersLoading[sku_id] = true;
        state.keySuppliersError[sku_id] = null;
      })
      .addCase(fetchKeySuppliers.fulfilled, (state, action) => {
        const { sku_id, data } = action.payload;
        state.keySuppliersLoading[sku_id] = false;
        state.keySuppliers[sku_id] = data;
      })
      .addCase(fetchKeySuppliers.rejected, (state, action) => {
        const sku_id = action.meta.arg;
        state.keySuppliersLoading[sku_id] = false;
        state.keySuppliersError[sku_id] = action.error.message;
      })

      // Key Customers per SKU
      .addCase(fetchKeyCustomers.pending, (state, action) => {
        const sku_id = action.meta.arg;
        state.keyCustomersLoading[sku_id] = true;
        state.keyCustomersError[sku_id] = null;
      })
      .addCase(fetchKeyCustomers.fulfilled, (state, action) => {
        const { sku_id, data } = action.payload;
        state.keyCustomersLoading[sku_id] = false;
        state.keyCustomers[sku_id] = data;
      })
      .addCase(fetchKeyCustomers.rejected, (state, action) => {
        const sku_id = action.meta.arg;
        state.keyCustomersLoading[sku_id] = false;
        state.keyCustomersError[sku_id] = action.error.message;
      });

    // Cost distribution per SKU
    builder
      .addCase(fetchCostDistribution.pending, (state, action) => {
        const sku_id = action.meta.arg;
        state.costDistributionLoading[sku_id] = true;
        state.costDistributionError[sku_id] = null;
      })
      .addCase(fetchCostDistribution.fulfilled, (state, action) => {
        const { sku_id, data } = action.payload;
        state.costDistributionLoading[sku_id] = false;
        state.costDistribution[sku_id] = data;
      })
      .addCase(fetchCostDistribution.rejected, (state, action) => {
        const sku_id = action.meta.arg;
        state.costDistributionLoading[sku_id] = false;
        state.costDistributionError[sku_id] = action.error.message;
      });
  },
});

export default inventorySlice.reducer;
