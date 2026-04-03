import { AlertTriangle, Loader2, RefreshCw } from "lucide-react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../../store";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/api";

/* ---------------- SLICE ---------------- */

export const fetchAlertItems = createAsyncThunk(
  "alert/fetchAlertItems",
  async () => {
    const res = await api.get("/inventory/items_with_inventory_need");
    return res.data.data;
  }
);

const alertSlice = createSlice({
  name: "alert",
  initialState: {
    loading: false,
    error: null as string | null,
    meta: { sku_at_risk_count: 0 },
    items: [] as any[],
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAlertItems.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAlertItems.fulfilled, (state, action) => {
        state.loading = false;
        state.meta = action.payload.meta;
        state.items = action.payload.data;
      })
      .addCase(fetchAlertItems.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Error";
      });
  },
});

export const alertReducer = alertSlice.reducer;

/* ---------------- UI ---------------- */

export function AlertSection() {
  const dispatch = useDispatch<AppDispatch>();

  const { loading, error, meta, items } = useSelector(
    (state: RootState) => state.alert
  );

  useEffect(() => {
    dispatch(fetchAlertItems());
  }, [dispatch]);

  const handleRefresh = () => {
    dispatch(fetchAlertItems());
  };

  const firstItem = items && items.length > 0 ? items[0] : null;
  const headers = firstItem
    ? [
        firstItem.sku?.title || "SKU",
        firstItem.description?.title || "Desc",
        firstItem.sih_quantity?.title || "SiH",
        firstItem.cow_quantity?.title || "COW",
        firstItem.pso_quantity?.title || "PSO",
        firstItem.ppo_quantity?.title || "PPO",
        firstItem.net_inventory_quantity?.title || "Net Inv",
      ]
    : ["SKU", "Desc", "SiH", "COW", "PSO", "PPO", "Net Inv"];

  return (
    <div className="rounded-lg border border-destructive/30 bg-destructive/5">
      {/* HEADER */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-destructive/20">
        <div className="flex items-center gap-2">
          <div className="p-1 rounded bg-destructive/10">
            <AlertTriangle className="w-3.5 h-3.5 text-destructive" />
          </div>
          <h3 className="text-xs font-semibold text-foreground">
            Key Items — Need Inventory
          </h3>
        </div>
        <span className="text-[10px] font-semibold text-destructive bg-destructive/10 px-2 py-0.5 rounded-full">
          {meta?.sku_at_risk_count || 0} SKUs
        </span>
      </div>
      {/* BODY */}
      <div className="p-2">
        {loading ? (
          <div className="p-4 flex items-center justify-center">
            <Loader2 className="h-4 w-4 animate-spin text-destructive" />
          </div>
        ) : error ? (
          <div className="p-4 text-center text-xs text-destructive">
            {error}
          </div>
        ) : (
          <div className="overflow-x-auto rounded-md border">
            <table className="w-full text-xs">
              {/* HEADER */}
              <thead className="bg-muted text-muted-foreground">
                <tr>
                  <th className="px-2 py-2 text-left">{headers[0]}</th>
                  <th className="px-2 py-2 text-left">{headers[1]}</th>
                  <th className="px-2 py-2 text-right">{headers[2]}</th>
                  <th className="px-2 py-2 text-right">{headers[3]}</th>
                  <th className="px-2 py-2 text-right">{headers[4]}</th>
                  <th className="px-2 py-2 text-right">{headers[5]}</th>
                  <th className="px-2 py-2 text-right text-destructive">{headers[6]}</th>
                </tr>
              </thead>
              {/* BODY */}
              <tbody>
                {items?.length > 0 ? (
                  items.map((item: any) => {
                    const net = item.net_inventory_quantity?.value ?? 0;
                    const isCritical = net <= 0;
                    return (
                      <tr
                        key={item.sku?.value || Math.random()}
                        className="border-t hover:bg-muted/40 transition"
                      >
                        <td className="px-2 py-2 font-mono text-[11px]">
                          {item.sku?.value ?? "-"}
                        </td>
                        <td className="px-2 py-2 max-w-[140px] truncate">
                          {item.description?.value ?? "-"}
                        </td>
                        <td className="px-2 py-2 text-right">
                          {item.sih_quanity?.value ?? "-"}
                        </td>
                        <td className="px-2 py-2 text-right">
                          {item.cow_quantity?.value ?? "-"}
                        </td>
                        <td className="px-2 py-2 text-right">
                          {item.pso_quanity?.value ?? "-"}
                        </td>
                        <td className="px-2 py-2 text-right">
                          {item.ppo_quanity?.value ?? "-"}
                        </td>
                        <td
                          className={`px-2 py-2 text-right font-semibold ${
                            isCritical ? "text-destructive" : "text-foreground"
                          }`}
                        >
                          {net}
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td
                      colSpan={7}
                      className="py-6 text-center"
                    >
                      <div className="flex flex-col items-center gap-2">
                        <span className="text-xs text-muted-foreground">No data</span>
                        <button
                          type="button"
                          onClick={handleRefresh}
                          className="inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-medium text-foreground hover:bg-muted transition"
                        >
                          <RefreshCw className="h-3 w-3" />
                          Refresh
                        </button>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>

            </table>

          </div>
        )}

      </div>
    </div>
  );
}