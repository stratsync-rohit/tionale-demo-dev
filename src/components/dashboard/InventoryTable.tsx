import React, { useState, useEffect, useRef } from "react";
import { MoreHorizontal, ChevronDown, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { fetchInventory } from "../../slices/inventorySlice";
import type { RootState } from "../../store";

/* ---------------- BADGE ---------------- */
function KeyBadge({ level }: { level: string }) {
  const styles: Record<string, string> = {
    H: "bg-success/15 text-success",
    M: "bg-warning/15 text-warning",
    L: "bg-muted text-muted-foreground",
  };

  return (
    <span className={`px-2 py-0.5 rounded text-xs font-semibold ${styles[level] || styles.L}`}>
      {level}
    </span>
  );
}

function ActionMenu({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [onClose]);

  return (
    <div ref={ref} className="absolute right-0 top-full mt-1 w-52 bg-card rounded-lg shadow-lg border border-border py-1 z-50">
      {["Push to Customers","Create Clearance Offer","Reorder from Supplier","Flag for Review"].map((opt) => (
        <button key={opt} className="w-full text-left px-4 py-2 text-sm hover:bg-muted" onClick={onClose}>
          {opt}
        </button>
      ))}
    </div>
  );
}

/* ---------------- EXPANDED ROW ---------------- */
function ExpandedRow({ row }: { row: any }) {
  return (
    <motion.tr
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
    >
      <td colSpan={10} className="p-0">
        <div className="bg-muted/30 border-t border-border p-5 space-y-5">

          {/* 🔹 STOCK BREAKDOWN */}
          <div className="bg-card border rounded-lg p-4">
            <h4 className="text-xs font-semibold text-muted-foreground mb-4">
              STOCK BREAKDOWN
            </h4>

            <div className="grid grid-cols-2 md:grid-cols-6 gap-4 text-center text-sm">
              <div>
                <div className="text-muted-foreground text-xs">WH Units</div>
                <div className="font-semibold">{row.sih_quanity + row.pso_quanity}</div>
              </div>
              <div>
                <div className="text-muted-foreground text-xs">PSO Units</div>
                <div className="font-semibold">{row.pso_quanity}</div>
              </div>
              <div>
                <div className="text-muted-foreground text-xs">SiH</div>
                <div className="font-semibold">{row.sih_quanity}</div>
              </div>
              <div>
                <div className="text-muted-foreground text-xs">COW</div>
                <div className="font-semibold">{row.cow_quantity}</div>
              </div>
              <div>
                <div className="text-muted-foreground text-xs">PO Pipeline</div>
                <div className="font-semibold">200</div>
              </div>
              <div>
                <div className="text-muted-foreground text-xs">Stock Age</div>
                <div className="font-semibold">{row.mean_age_in_days}d</div>
              </div>
            </div>

            <div className="mt-3 text-xs text-muted-foreground flex gap-4">
              <span>Sourceability <b className="text-success">92</b></span>
              <span>Wt. Avg Cost <b>$118.50</b></span>
            </div>
          </div>

          {/* 🔹 2 COLUMN SECTION */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            {/* COST DISTRIBUTION */}
            <div className="bg-card border rounded-lg p-4">
              <h4 className="text-xs font-semibold text-muted-foreground mb-3">
                COST DISTRIBUTION
              </h4>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>300 units</span>
                  <span>$116.00</span>
                </div>
                <div className="flex justify-between">
                  <span>200 units</span>
                  <span>$120.00</span>
                </div>
                <div className="flex justify-between">
                  <span>140 units</span>
                  <span>$122.00</span>
                </div>
              </div>
            </div>

            {/* TO COVER */}
            <div className="bg-card border rounded-lg p-4">
              <h4 className="text-xs font-semibold text-muted-foreground mb-3">
                TO COVER
              </h4>

              <table className="w-full text-sm">
                <thead>
                  <tr className="text-xs text-muted-foreground">
                    <th>WH</th>
                    <th>Bucket</th>
                    <th>PSO</th>
                    <th>SiH</th>
                    <th>COW</th>
                    <th className="text-destructive">To Cover</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Jebel Ali</td>
                    <td>
                      <span className="bg-destructive/15 text-destructive px-2 py-0.5 rounded-full text-xs">
                        0–30 days
                      </span>
                    </td>
                    <td>300</td>
                    <td>50</td>
                    <td>0</td>
                    <td className="text-destructive font-semibold">250</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 🔹 WAREHOUSE */}
          <div className="bg-card border rounded-lg p-4">
            <h4 className="text-xs font-semibold text-muted-foreground mb-3">
              WAREHOUSE BREAKDOWN
            </h4>

            <table className="w-full text-sm">
              <thead className="text-xs text-muted-foreground">
                <tr>
                  <th>Warehouse</th>
                  <th>SiH</th>
                  <th>COW</th>
                  <th>Avg Days</th>
                  <th>PSO</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Dubai Main</td>
                  <td>{row.sih_quanity}</td>
                  <td>{row.cow_quantity}</td>
                  <td>{row.mean_age_in_days}d</td>
                  <td>{row.pso_quanity}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* 🔹 BOTTOM 2 GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            {/* SUPPLIER */}
            <div className="bg-card border rounded-lg p-4">
              <h4 className="text-xs font-semibold text-muted-foreground mb-3">
                SUPPLIER
              </h4>

              <div className="text-sm space-y-2">
                <div className="flex justify-between">
                  <span>Reliability</span>
                  <span className="text-success">High</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipment Time</span>
                  <span>18d</span>
                </div>
                <div className="flex justify-between">
                  <span>Materialization</span>
                  <span>94%</span>
                </div>
                <div className="flex justify-between">
                  <span>Last Cost</span>
                  <span>$142</span>
                </div>
              </div>
            </div>

            {/* CUSTOMERS */}
            <div className="bg-card border rounded-lg p-4">
              <h4 className="text-xs font-semibold text-muted-foreground mb-3">
                KEY CUSTOMERS
              </h4>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Duty Free DXB</span>
                  <span className="text-success">$280,000</span>
                </div>
                <div className="flex justify-between">
                  <span>Rivoli Group</span>
                  <span className="text-success">$174,000</span>
                </div>
                <div className="flex justify-between">
                  <span>Al Shaya</span>
                  <span className="text-success">$110,000</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </td>
    </motion.tr>
  );
}

/* ---------------- MAIN ---------------- */
export function InventoryTable() {
  const [actionMenu, setActionMenu] = useState<string | null>(null);
  const [expandedRow, setExpandedRow] = useState<string | null>(null);

  const dispatch = useDispatch();
  const { loading, error, meta, items, page, limit } = useSelector(
    (state: RootState) => state.inventory
  );

  // Pagination handlers
  const handlePageChange = (newPage: number) => {
    if (newPage < 1) return;
    dispatch(fetchInventory({ page: newPage, limit }) as any);
  };

  useEffect(() => {
    dispatch(fetchInventory({ page: 1, limit }) as any);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch]);

  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden">

      {/* HEADER */}
      <div className="px-4 py-3 border-b border-border flex flex-col gap-1">
        <span className="font-semibold text-sm">Inventory Table</span>

        {meta && (
          <div className="flex gap-4 text-xs">
            <span className="text-destructive font-semibold">
              Critical: {meta.skus_gt_60_days ?? 0}
            </span>
            <span className="text-warning font-semibold">
              Warning: {meta.skus_gt_90_days ?? 0}
            </span>
          </div>
        )}
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        {loading ? (
          <div className="p-4">Loading...</div>
        ) : error ? (
          <div className="p-4 text-destructive">{error}</div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs bg-muted/50 border-b">
                <th className="w-8"></th>
                {["SKU","Description","Key","SiH","COW","PSO","Net","Age",""]
                .map((h) => (
                  <th key={h} className="text-left py-3 px-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {(items || []).map((row: any) => (
                  <React.Fragment key={row.sku}>
                    {/* ROW */}
                    <tr
                      className="border-b hover:bg-muted/30 cursor-pointer"
                      onClick={() =>
                        setExpandedRow(
                          expandedRow === row.sku ? null : row.sku
                        )
                      }
                    >
                      <td className="pl-4">
                        {expandedRow === row.sku ? (
                          <ChevronDown size={16} />
                        ) : (
                          <ChevronRight size={16} />
                        )}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs">{row.sku}</td>
                      <td className="px-4">{row.description}</td>
                      <td className="px-4"><KeyBadge level={row.keyness} /></td>
                      <td className="px-4">{row.sih_quanity}</td>
                      <td className="px-4">{row.cow_quantity ?? "—"}</td>
                      <td className="px-4">{row.pso_quanity}</td>
                      <td className="px-4 font-semibold">{row.net_inventory_quantity}</td>
                      <td className="px-4">{row.mean_age_in_days}</td>
                      {/* ACTION */}
                      <td className="px-4">
                        <div className="relative">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setActionMenu(
                                actionMenu === row.sku ? null : row.sku
                              );
                            }}
                          >
                            <MoreHorizontal size={16} />
                          </button>
                          {actionMenu === row.sku && (
                            <ActionMenu onClose={() => setActionMenu(null)} />
                          )}
                        </div>
                      </td>
                    </tr>
                    {/* EXPANDED */}
                    <AnimatePresence>
                      {expandedRow === row.sku && (
                        <ExpandedRow row={row} />
                      )}
                    </AnimatePresence>
                  </React.Fragment>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        )}
      </div>

      {/* PAGINATION CONTROLS CENTERED BELOW TABLE */}
      <div className="flex justify-center items-center gap-2 px-4 py-2 border-t border-border bg-muted/30">
        <button
          className="px-3 py-1 rounded border text-xs disabled:opacity-50"
          onClick={() => handlePageChange(page - 1)}
          disabled={page === 1 || loading}
        >
          <ChevronsLeft />
        </button>
        <span className="text-xs">Page {page}</span>
        <button
          className="px-3 py-1 rounded border text-xs disabled:opacity-50"
          onClick={() => handlePageChange(page + 1)}
          disabled={loading || (items && items.length < limit)}
        >
          <ChevronsRight />
        </button>
      </div>

    
    </div>
  );
}