
import { AlertTriangle } from "lucide-react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../../store";

// --- Redux slice for alert section ---
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/api";

export const fetchAlertItems = createAsyncThunk("alert/fetchAlertItems", async () => {
  const res = await api.get("/inventory/items_with_inventory_need");
  return res.data.data;
});

const alertSlice = createSlice({
  name: "alert",
  initialState: { loading: false, error: null, meta: { sku_at_risk_count: 0 }, items: [] },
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
        state.error = action.error.message;
      });
  },
});

export const alertReducer = alertSlice.reducer;

// --- UI Component ---
export function AlertSection() {
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error, meta, items } = useSelector(
    (state: RootState) => {
      const alert = state.alert || {};
      return {
        loading: alert.loading,
        error: alert.error,
        meta: alert.meta || { sku_at_risk_count: 0 },
        items: alert.items || [],
      };
    }
  );

  useEffect(() => {
    dispatch(fetchAlertItems());
  }, [dispatch]);

  return (
    <div className="rounded-xl border border-border bg-card  shadow-sm">

      
      <div className="flex items-center justify-between px-4 py-3 border-b border-destructive/20">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-md bg-destructive/10">
            <AlertTriangle className="w-4 h-4 text-destructive" />
          </div>
          <div>
            <div className="text-sm font-semibold text-foreground">
           Key Items - Need Inventory
            </div>
            
          </div>
        </div>

        <div className="text-xs font-semibold text-destructive bg-destructive/10 px-3 py-1 rounded-full">
          {(meta && typeof meta.sku_at_risk_count === "number" ? meta.sku_at_risk_count : 0)} SKUs at risk
        </div>
      </div>

      
      <div className="p-3">
        {loading ? (
          <div className="p-6 text-center text-xs text-muted-foreground">
            Loading alerts...
          </div>
        ) : error ? (
          <div className="p-6 text-center text-xs text-destructive">
            {error}
          </div>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-border">

            <table className="w-full text-xs">
              
              {/* HEADER */}
              <thead className="bg-muted/40 sticky top-0">
                <tr className="text-[10px] text-muted-foreground">
                  {["SKU", "Description", "SiH", "COW", "PSO", "PPO", "Net Inv"].map((h) => (
                    <th key={h} className="text-left py-2 px-3 font-medium">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>

              {/* BODY */}
              <tbody>
                {items && items.length > 0 ? (
                  items.map((item: any) => {
                    const isCritical = (item.net_inventory_quantity ?? 0) <= 0;

                    return (
                      <tr
                        key={item.sku}
                        className=
                        "  border-t transition-all"
                      >
                        <td className="py-2 px-3 font-mono text-[11px]">
                          {item.sku}
                        </td>

                        <td className="py-2 px-3 max-w-[160px] break-words">
                          {item.description}
                        </td>

                        <td className="py-2 px-3">{item.sih_quanity ?? "-"}</td>
                        <td className="py-2 px-3">{item.cow_quantity ?? "-"}</td>
                        <td className="py-2 px-3">{item.pso_quanity ?? "—"}</td>
                        <td className="py-2 px-3">{item.ppo_quanity ?? "—"}</td>

                        <td className="py-2 px-3">{item.net_inventory_quantity ?? "—"}</td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={7} className="py-6 text-center text-xs text-muted-foreground">
                      No inventory risk detected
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