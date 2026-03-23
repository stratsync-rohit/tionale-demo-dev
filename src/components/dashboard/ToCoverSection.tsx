import React from "react";
import { ShieldAlert } from "lucide-react";

const rows = [
  {
    sku: "CD-SAU-50",
    desc: "Sauvage EDT 50ml",
    key: "H",
    buckets: [
      { label: "0–30 days", pso: 100, sih: 120, cow: 0, toCover: 280 },
      { label: "30–60 days", pso: 100, sih: 0, cow: 0, toCover: 100 },
    ],
    pending: "ORD-5501 · Duty Free DXB · 400u",
  },
  {
    sku: "HB-BTL-50",
    desc: "Boss Bottled EDT 50ml",
    key: "H",
    buckets: [
      { label: "0–30 days", pso: 100, sih: 80, cow: 0, toCover: 220 },
      { label: "30–60 days", pso: 0, sih: 0, cow: 0, toCover: 100 },
    ],
    pending: "ORD-5520 · Al Shaya Perfumes · 300u",
  },
  {
    sku: "CD-SAU-30",
    desc: "Sauvage EDT 30ml",
    key: "H",
    buckets: [
      { label: "0–30 days", pso: 300, sih: 50, cow: 0, toCover: 250 },
    ],
    pending: "ORD-5510 · Rivoli Group · 250u",
  },
];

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
          950 units total
        </div>
      </div>

      {/* Table */}
      <div
        className="rounded-lg overflow-hidden border"
        style={{ borderColor: "hsl(var(--border))" }}
      >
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
            {rows.map((item) =>
              item.buckets.map((b, idx) => (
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
                        {item.desc}
                      </td>

                      <td
                        rowSpan={item.buckets.length}
                        className="px-2 py-3 align-middle"
                      >
                        <KeyBadge level={item.key} />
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
                        {item.pending}
                      </div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}