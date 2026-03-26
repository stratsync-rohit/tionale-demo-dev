import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ShieldAlert, Loader2, RefreshCw } from "lucide-react";
import type { RootState, AppDispatch } from "../../store";
import { fetchToCover } from "../../slices/toCoverSlice";

function KeyBadge({ level }: { level: string }) {
  return (
    <span
      className="px-2.5 py-1 rounded-full text-xs font-semibold"
      style={{
        background: "hsl(var(--success) / 0.15)",
        color: "hsl(var(--success))",
      }}
    >
      {level}
    </span>
  );
}

function BucketBadge({ bucket }: { bucket: string }) {
  const isUrgent = bucket.includes("0–30");
  return (
    <span
      className="px-3 py-1 rounded-full text-xs font-medium"
      style={
        isUrgent
          ? {
              background: "hsl(var(--destructive) / 0.15)",
              color: "hsl(var(--destructive))",
            }
          : {
              background: "hsl(var(--warning))",
              color: "hsl(var(--warning-foreground))",
            }
      }
    >
      {bucket}
    </span>
  );
}

export default function ToCoverSection() {
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error, meta, items } = useSelector(
    (state: RootState) => state.toCover
  );

  useEffect(() => {
    dispatch(fetchToCover());
  }, [dispatch]);

  const handleRefresh = () => {
    dispatch(fetchToCover());
  };

  return (
    <div
      className="rounded-xl border p-2"
      style={{
        background: "hsl(var(--secondary) / 0.4)",
        borderColor: "hsl(var(--border))",
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div
          className="flex items-center gap-1.5 font-semibold text-xs"
          style={{ color: "hsl(var(--primary))" }}
        >
          <ShieldAlert className="w-4 h-4" style={{ color: "hsl(var(--primary))" }} />
          <span className="font-semibold text-xs text-foreground">TO COVER / BUY — SKU BREAKDOWN</span>
        </div>
        <div
          className="font-semibold text-xs text-foreground"
        >
          {items?.length || 0} SKUs
        </div>
      </div>

      {/* Table */}
      <div
        className="rounded-lg overflow-hidden border"
        style={{ borderColor: "hsl(var(--border))" }}
      >
        {loading ? (
          <div className="p-4 flex items-center justify-center">
            <Loader2 className="h-4 w-4 animate-spin text-primary" />
          </div>
        ) : error ? (
          <div className="p-4 text-center text-xs text-destructive">
            {error}
          </div>
        ) : items && items.length > 0 ? (
          <table className="w-full text-xs border-collapse">
            {/* Header */}
            <thead
              style={{ background: "hsl(var(--muted))", color: "hsl(var(--muted-foreground))" }}
              className="text-[10px]"
            >
              <tr>
                {[
                  "SKU",
                  "Description",
                  "Key",
                  "Bucket",
                  "PSO",
                  "SiH",
                  "COW",
                  "To Cover",
                  "Pending SOs",
                ].map((h) => (
                  <th key={h} className="text-left px-2 py-2 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {items.map((item: any) =>
                item.buckets && item.buckets.length > 0
                  ? item.buckets.map((b: any, idx: number) => (
                      <tr
                        key={item.sku + idx}
                        style={{ background: "hsl(var(--card))", borderTop: "1px solid hsl(var(--border))" }}
                      >
                        {/* SKU / DESC / KEY */}
                        {idx === 0 && (
                          <>
                            <td
                              rowSpan={item.buckets.length}
                              className="px-2 py-3 font-mono text-[10px] align-middle"
                              style={{ color: "hsl(var(--foreground))" }}
                            >
                              {item.sku}
                            </td>

                            <td
                              rowSpan={item.buckets.length}
                              className="px-2 py-3 align-middle text-[10px]"
                              style={{ color: "hsl(var(--foreground))" }}
                            >
                              {item.description || item.desc || "-"}
                            </td>

                            <td
                              rowSpan={item.buckets.length}
                              className="px-2 py-3 align-middle"
                            >
                              <KeyBadge level={item.key || "M"} />
                            </td>
                          </>
                        )}

                        {/* Bucket + divider line */}
                        <td className="px-2 py-2">
                          <div className="flex items-center gap-2">
                            <BucketBadge bucket={b.label} />
                            {idx === 0 && item.buckets.length > 1 && (
                              <div className="flex-1 h-px" style={{ background: "hsl(var(--border))" }}></div>
                            )}
                          </div>
                        </td>

                        {/* Numbers */}
                        <td className="px-2 py-2 text-right text-[10px]" style={{ color: "hsl(var(--foreground))" }}>
                          {b.pso}
                        </td>
                        <td className="px-2 py-2 text-right text-[10px]" style={{ color: "hsl(var(--foreground))" }}>
                          {b.sih}
                        </td>
                        <td className="px-2 py-2 text-right text-[10px]" style={{ color: "hsl(var(--muted-foreground))" }}>
                          {b.cow || "—"}
                        </td>

                        {/* To Cover */}
                        <td className="px-2 py-2 text-right font-semibold text-[10px]" style={{ color: "hsl(var(--destructive))" }}>
                          {b.toCover}
                        </td>

                        {/* Pending */}
                        {idx === 0 && (
                          <td
                            rowSpan={item.buckets.length}
                            className="px-2 py-3 align-middle"
                          >
                            <div
                              className="inline-flex items-center px-2 py-1 rounded-full text-[10px] font-medium"
                              style={{ background: "hsl(var(--destructive) / 0.1)", color: "hsl(var(--destructive))" }}
                            >
                              {item.pending || "-"}
                            </div>
                          </td>
                        )}
                      </tr>
                    ))
                  : null
              )}
            </tbody>
          </table>
        ) : (
          <div className="p-6 text-center">
            <div className="flex flex-col items-center gap-2">
              <span className="text-xs text-muted-foreground">No data</span>
              <button
                type="button"
                onClick={handleRefresh}
                className="inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-medium text-foreground hover:bg-muted transition"
                style={{ borderColor: "hsl(var(--border))" }}
              >
                <RefreshCw className="h-3 w-3" />
                Refresh
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}