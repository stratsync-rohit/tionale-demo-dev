
import React, { useState, useRef, useEffect } from "react";
import { MoreHorizontal, ChevronDown, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const tableData = [
  { sku: "CD-SAU-30", desc: "Sauvage EDT 30ml", key: "H", sih: 540, cow: 120, pso: 100, net: 860, age: 8, src: 92 },
  { sku: "CD-SAU-50", desc: "Sauvage EDT 50ml", key: "H", sih: 420, cow: 80, pso: 200, net: 700, age: 12, src: 88 },
  { sku: "BV-AQA-100", desc: "Aqva Pour Homme 100ml", key: "L", sih: 680, cow: 0, pso: 10, net: 680, age: 140, src: 55 },
  { sku: "HB-BTL-50", desc: "Boss Bottled EDT 50ml", key: "M", sih: 80, cow: 0, pso: 100, net: 80, age: 45, src: 72 },
  { sku: "BV-OMN-75", desc: "Omnia Crystalline 75ml", key: "M", sih: 310, cow: 60, pso: 50, net: 380, age: 22, src: 85 },
];

function SrcBadge({ value }: { value: number }) {
  const color = value > 90 ? "bg-success/15 text-success" : value >= 60 ? "bg-warning/15 text-warning" : "bg-destructive/15 text-destructive";
  return <span className={`px-2 py-0.5 rounded text-xs font-semibold ${color}`}>{value}</span>;
}

function KeyBadge({ level }: { level: string }) {
  const styles: Record<string, string> = {
    H: "bg-success/15 text-success",
    M: "bg-warning/15 text-warning",
    L: "bg-muted text-muted-foreground",
  };
  return <span className={`px-2 py-0.5 rounded text-xs font-semibold ${styles[level] || styles.L}`}>{level}</span>;
}

function ActionMenu({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [onClose]);

  return (
    <div ref={ref} className="absolute right-0 top-full mt-1 w-52 bg-card rounded-lg shadow-lg border border-border py-1 z-50">
      {["Push to Customers", "Create Clearance Offer", "Reorder from Supplier", "Flag for Review"].map((opt) => (
        <button key={opt} className="w-full text-left px-4 py-2 text-sm hover:bg-muted transition-colors" onClick={onClose}>
          {opt}
        </button>
      ))}
    </div>
  );
}

function ExpandedRow() {
  return (
    <motion.tr
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.2 }}
    >
      <td colSpan={10} className="p-0">
        <div className="bg-muted/30 border-t border-border p-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Stock Breakdown */}
            <div>
              <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">Stock Breakdown</h4>
              <div className="space-y-2 text-sm">
                {[
                  ["WH Units", "540"], ["PSO Units", "100"], ["SiH", "540"],
                  ["COW", "120"], ["PO Pipeline", "200"], ["Stock Age", "8d"],
                ].map(([label, val]) => (
                  <div key={label} className="flex justify-between">
                    <span className="text-muted-foreground">{label}</span>
                    <span className="font-medium">{val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Cost Distribution */}
            <div>
              <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">Cost Distribution</h4>
              <div className="space-y-2 text-sm">
                {[["300 units", "$116"], ["200 units", "$120"], ["140 units", "$122"]].map(([qty, cost]) => (
                  <div key={qty} className="flex justify-between">
                    <span className="text-muted-foreground">{qty}</span>
                    <span className="font-medium">{cost}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Supplier Info */}
            <div>
              <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">Supplier Info</h4>
              <div className="space-y-2 text-sm">
                {[
                  ["Reliability", "High"], ["Shipment Time", "18d"],
                  ["Materialization", "94%"], ["Last Cost", "$142"],
                ].map(([label, val]) => (
                  <div key={label} className="flex justify-between">
                    <span className="text-muted-foreground">{label}</span>
                    <span className="font-medium">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* To Cover Table */}
          <div className="mt-5">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">To Cover</h4>
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-muted-foreground border-b border-border">
                  {["WH", "Bucket", "PSO", "SiH", "COW+Decode", "To Cover"].map((h) => (
                    <th key={h} className="text-left py-1.5 pr-4 font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="py-1.5 pr-4">Jebel Ali</td>
                  <td className="py-1.5 pr-4"><span className="bg-destructive/15 text-destructive px-2 py-0.5 rounded-full text-xs">0–30 days</span></td>
                  <td className="py-1.5 pr-4">300</td>
                  <td className="py-1.5 pr-4">50</td>
                  <td className="py-1.5 pr-4">0</td>
                  <td className="py-1.5 pr-4 text-destructive font-semibold">250</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Warehouse Breakdown */}
          <div className="mt-5">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">Warehouse Breakdown</h4>
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-muted-foreground border-b border-border">
                  {["Warehouse", "SiH", "COW", "Avg Days", "PSO"].map((h) => (
                    <th key={h} className="text-left py-1.5 pr-4 font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="py-1.5 pr-4">Dubai Main</td>
                  <td className="py-1.5 pr-4">540</td>
                  <td className="py-1.5 pr-4">120</td>
                  <td className="py-1.5 pr-4">8d</td>
                  <td className="py-1.5 pr-4">100</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Key Customers */}
          <div className="mt-5">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">Key Customers</h4>
            <div className="space-y-2 text-sm">
              {[
                ["Duty Free DXB", "1,200 qty", "$280K"],
                ["Rivoli Group", "700 qty", "$174K"],
                ["Al Shaya Perfumes", "400 qty", "$110K"],
              ].map(([name, qty, val]) => (
                <div key={name} className="flex items-center justify-between">
                  <span className="font-medium">{name}</span>
                  <div className="flex gap-4 text-muted-foreground">
                    <span>{qty}</span>
                    <span className="font-medium text-foreground">{val}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </td>
    </motion.tr>
  );
}

export function InventoryTable() {
  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  const [actionMenu, setActionMenu] = useState<string | null>(null);

  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden">
      <div className="px-4 py-3 border-b border-border">
        <span className="font-semibold text-sm text-foreground">Inventory Table</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs text-muted-foreground bg-muted/50 border-b border-border">
              <th className="w-8"></th>
              {["SKU", "Description", "Key", "SiH", "COW", "PSO", "Net Inv", "Age", "Src.", ""].map((h) => (
                <th key={h} className="text-left py-3 px-4 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <AnimatePresence>
              {tableData.map((row) => (
                <React.Fragment key={row.sku}>
                  <tr
                    className={`border-b border-border/50 hover:bg-muted/30 transition-colors cursor-pointer ${
                      expandedRow === row.sku ? "bg-muted/30" : ""
                    }`}
                    onClick={() => setExpandedRow(expandedRow === row.sku ? null : row.sku)}
                  >
                    <td className="pl-4 py-3">
                      {expandedRow === row.sku ? (
                        <ChevronDown className="w-4 h-4 text-muted-foreground" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-muted-foreground" />
                      )}
                    </td>
                    <td className="py-3 px-4 font-mono text-xs">{row.sku}</td>
                    <td className="py-3 px-4">{row.desc}</td>
                    <td className="py-3 px-4"><KeyBadge level={row.key} /></td>
                    <td className="py-3 px-4">{row.sih}</td>
                    <td className="py-3 px-4">{row.cow || "—"}</td>
                    <td className="py-3 px-4">{row.pso}</td>
                    <td className="py-3 px-4 font-semibold">{row.net}</td>
                    <td className="py-3 px-4">{row.age}</td>
                    <td className="py-3 px-4"><SrcBadge value={row.src} /></td>
                    <td className="py-3 px-4">
                      <div className="relative">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setActionMenu(actionMenu === row.sku ? null : row.sku);
                          }}
                          className="p-1 rounded hover:bg-muted transition-colors"
                        >
                          <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                        </button>
                        {actionMenu === row.sku && (
                          <ActionMenu onClose={() => setActionMenu(null)} />
                        )}
                      </div>
                    </td>
                  </tr>
                  {expandedRow === row.sku && <ExpandedRow key={`${row.sku}-expanded`} />}
                </React.Fragment>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </div>
  );
}
