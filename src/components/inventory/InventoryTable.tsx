import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { fetchInventory } from "../../slices/inventorySlice";
import type { RootState } from "../../store";

import {
  Filter,
  MoreHorizontal,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Icons,
} from "../../lib/icons";

import {
  BarChart3,
  DollarSign,
  Warehouse,
  Users,
  Truck,
  Send,
  Tag,
  RefreshCw,
  Flag,
  Loader2,
} from "lucide-react";

import type { Filters } from "../../types/filters";

export function InventoryTable() {
  const PAGE_SIZE = 10;
  const [actionMenu, setActionMenu] = useState<string | null>(null);
  const [expandedRow, setExpandedRow] = useState<string | null>(null);

  const [filters, setFilters] = useState<Filters>({
    sku: "",
    description: "",
    key: "",
    age: "",
    sih: "",
  });

  const dispatch = useDispatch();

  const { loading, error, meta, items, page, limit } = useSelector(
    (state: RootState) => state.inventory,
  );

  const toNumber = (value: unknown) => {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : 0;
  };

  const toDisplayValue = (value: unknown): string | number => {
    if (value === null || value === undefined || value === "") return "-";
    return typeof value === "number" ? value : String(value);
  };

  useEffect(() => {
    dispatch(fetchInventory({ page: 1, limit: PAGE_SIZE }) as any);
  }, [dispatch]);

  const handlePageChange = (newPage: number) => {
    if (newPage < 1) return;
    dispatch(fetchInventory({ page: newPage, limit: PAGE_SIZE }) as any);
  };

  const handleRefresh = () => {
    dispatch(fetchInventory({ page: 1, limit: PAGE_SIZE }) as any);
  };

  /* 🔍 FILTER */
  const filteredItems = (items || []).filter((row: any) => {
    const sku = String(row?.sku ?? "").toLowerCase();
    const description = String(row?.description ?? "").toLowerCase();
    const keyness = String(row?.keyness ?? "").toUpperCase();
    const age = toNumber(row?.mean_age_in_days);
    const sihQuantity = toNumber(row?.sih_quanity);

    return (
      (filters.sku === "" || sku.includes(filters.sku.toLowerCase())) &&
      (filters.description === "" ||
        description.includes(filters.description.toLowerCase())) &&
      (filters.key === "" || keyness === filters.key.toUpperCase()) &&
      (filters.age === "" || age >= Number(filters.age)) &&
      (filters.sih === "" || sihQuantity >= Number(filters.sih))
    );
  });

  const actionItems = [
    { label: "Push to Customers", Icon: Send },
    { label: "Create Clearance Offer", Icon: Tag },
    { label: "Reorder from Supplier", Icon: RefreshCw },
    { label: "Flag for Review", Icon: Flag },
  ];

  const criticalCount =
    meta?.skus_gt_60_days ?? toNumber(items?.[0]?.skus_gt_60_days);
  const warningCount =
    meta?.skus_gt_90_days ?? toNumber(items?.[0]?.skus_gt_90_days);

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      {/* HEADER */}
      <div className="border-b border-slate-200 bg-slate-50/70 px-3 py-3 sm:px-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* FILTERS */}
          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
            <div className="flex items-center gap-1 text-slate-500">
              <Filter className="h-3.5 w-3.5" />
              <span className="font-medium">Filters</span>
            </div>

            <input
              placeholder="SKU"
              className="h-7 w-20 rounded-md border border-slate-200 bg-white px-2 text-[11px] outline-none "
              value={filters.sku}
              onChange={(e) => setFilters({ ...filters, sku: e.target.value })}
            />

            <input
              placeholder="Desc"
              className="h-7 w-28 rounded-md border border-slate-200 bg-white px-2 text-[11px] outline-none sm:w-32"
              value={filters.description}
              onChange={(e) =>
                setFilters({ ...filters, description: e.target.value })
              }
            />

            <select
              className="h-7 rounded-md border border-slate-200 bg-white px-2 text-[11px] outline-none "
              value={filters.key}
              onChange={(e) => setFilters({ ...filters, key: e.target.value })}
            >
              <option value="">Key</option>
              <option value="H">H</option>
              <option value="M">M</option>
              <option value="L">L</option>
            </select>

            <input
              type="number"
              placeholder="Age"
              className="h-7 w-14 rounded-md border border-slate-200 bg-white px-2 text-[11px] outline-none "
              value={filters.age}
              onChange={(e) => setFilters({ ...filters, age: e.target.value })}
            />

            <input
              type="number"
              placeholder="SiH"
              className="h-7 w-14 rounded-md border border-slate-200 bg-white px-2 text-[11px] outline-none"
              value={filters.sih}
              onChange={(e) => setFilters({ ...filters, sih: e.target.value })}
            />
          </div>

          <div className="flex items-center gap-2 text-xs font-medium">
            {/* Critical */}
            <span className="flex items-center gap-1 px-3 py-1 rounded-full border border-red-200 bg-red-50 text-red-600">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
              Critical: {meta?.skus_gt_60_days ?? 0} SKUs &gt;60d
            </span>

            {/* Warning */}
            <span className="flex items-center gap-1 px-3 py-1 rounded-full border border-yellow-200 bg-yellow-50 text-yellow-600">
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
              Warning: {meta?.skus_gt_90_days ?? 0} SKUs 31–60d
            </span>
          </div>
        </div>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        {loading ? (
          <div className="p-4 flex items-center justify-center">
            <Loader2 className="h-4 w-4 animate-spin text-slate-600" />
          </div>
        ) : error ? (
          <div className="p-3 text-[11px] text-red-500">{error}</div>
        ) : (
          <table className="w-full text-[11px] sm:text-xs">
            <thead className="bg-slate-100 text-[11px] uppercase tracking-wide text-slate-600">
              <tr>
                <th className="w-8"></th>
                <th className="px-2.5 py-1.5 text-left">SKU</th>
                <th className="px-2.5 py-1.5 text-left">Description</th>
                <th className="px-2.5 py-1.5 text-left">Key</th>
                <th className="px-2.5 py-1.5 text-right">SiH</th>
                <th className="px-2.5 py-1.5 text-right">COW</th>
                <th className="px-2.5 py-1.5 text-right">PPO</th>
                <th className="px-2.5 py-1.5 text-right">PSO</th>
                <th className="px-2.5 py-1.5 text-right">Net</th>
                <th className="px-2.5 py-1.5 text-right">Age</th>
                <th className="px-2.5 py-1.5 text-right">60d</th>
                <th className="px-2.5 py-1.5 text-right">90d</th>
                <th className="px-2.5 py-1.5 text-left">Action</th>
              </tr>
            </thead>

            <tbody>
              <AnimatePresence>
                {filteredItems.length > 0 ? (
                  filteredItems.map((row: any) => {
                  const isOpen = expandedRow === row.sku;
                  const keyLevel = String(row.keyness ?? "").toUpperCase();
                  const sku = String(row?.sku ?? "-");
                  const description = String(row?.description ?? "-");
                  const sihQuantity = toNumber(row?.sih_quanity);
                  const cowQuantity = toNumber(row?.cow_quantity);
                  const ppoQuantity = toNumber(row?.ppo_quanity);
                  const psoQuantity = toNumber(row?.pso_quanity);
                  const meanAgeInDays = toNumber(row?.mean_age_in_days);
                  const skusGt60Days = toNumber(row?.skus_gt_60_days);
                  const skusGt90Days = toNumber(row?.skus_gt_90_days);
                  const keyBadgeClass =
                    keyLevel === "H"
                      ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                      : keyLevel === "M"
                        ? "border-amber-200 bg-amber-50 text-amber-700"
                        : keyLevel === "L"
                          ? "border-rose-200 bg-rose-50 text-rose-700"
                          : "border-slate-200 bg-slate-50 text-slate-700";

                  return (
                    <React.Fragment key={row.sku}>
                      {/* MAIN ROW */}
                      <tr
                        className="cursor-pointer border-t border-slate-100 transition hover:bg-slate-50"
                        onClick={() => setExpandedRow(isOpen ? null : sku)}
                      >
                        <td className="px-2 text-slate-500">
                          {isOpen ? (
                            <Icons.ChevronDown size={12} />
                          ) : (
                            <ChevronRight size={12} />
                          )}
                        </td>

                        <td className="px-2.5 py-1.5 font-mono text-[10px] text-slate-700 sm:text-[11px]">
                          {sku}
                        </td>

                        <td className="max-w-[160px] truncate px-2.5 py-1.5 text-slate-600">
                          {description}
                        </td>

                        <td className="px-2.5 py-1.5">
                          <span
                            className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${keyBadgeClass}`}
                          >
                            {keyLevel || "-"}
                          </span>
                        </td>

                        <td className="px-2.5 py-1.5 text-right text-slate-700">
                          {sihQuantity}
                        </td>
                        <td className="px-2.5 py-1.5 text-right text-slate-700">
                          {toDisplayValue(row?.cow_quantity)}
                        </td>
                        <td className="px-2.5 py-1.5 text-right text-slate-700">
                          {toDisplayValue(row?.ppo_quanity)}
                        </td>
                        <td className="px-2.5 py-1.5 text-right text-slate-700">
                          {toDisplayValue(row?.pso_quanity)}
                        </td>

                        <td className="px-2.5 py-1.5 text-right font-semibold text-blue-600">
                          {toDisplayValue(row?.net_inventory_quantity)}
                        </td>

                        <td className="px-2.5 py-1.5 text-right text-slate-700">
                          {meanAgeInDays}
                        </td>

                        <td className="px-2.5 py-1.5 text-right text-slate-700">
                          {skusGt60Days}
                        </td>

                        <td className="px-2.5 py-1.5 text-right text-slate-700">
                          {skusGt90Days}
                        </td>

                        <td className="relative px-2.5 py-1.5 text-slate-500">
                          <button
                            type="button"
                            className="rounded-md p-1 transition hover:bg-slate-100"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActionMenu(
                                actionMenu === row.sku ? null : row.sku,
                              );
                            }}
                            aria-label="Open row actions"
                          >
                            <MoreHorizontal size={12} />
                          </button>

                          {actionMenu === row.sku && (
                            <div
                              className="absolute right-2 top-8 z-30 w-48 rounded-md border border-slate-200 bg-white p-1.5 shadow-lg"
                              onClick={(e) => e.stopPropagation()}
                            >
                              {actionItems.map((item) => (
                                <button
                                  key={item.label}
                                  type="button"
                                  className="flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-[11px] text-slate-700 transition hover:bg-slate-100"
                                  onClick={() => setActionMenu(null)}
                                >
                                  <item.Icon
                                    size={13}
                                    className="text-slate-500"
                                  />
                                  <span>{item.label}</span>
                                </button>
                              ))}
                            </div>
                          )}
                        </td>
                      </tr>

                      
                      <AnimatePresence>
                        {isOpen && (
                          <motion.tr
                            key={`expansion-${row.sku}`}
                            initial={{ opacity: 0, height: 0, marginTop: 0 }}
                            animate={{ opacity: 1, height: "auto", marginTop: 0 }}
                            exit={{ opacity: 0, height: 0, marginTop: 0 }}
                            transition={{ duration: 0.35, ease: "easeOut" }}
                          >
                            <td colSpan={13} className="p-0">
                              <motion.div 
                                className="bg-[#f8fafc] border-t border-slate-200 px-3 py-3 space-y-3 overflow-hidden"
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.35, delay: 0.05, ease: "easeOut" }}
                              >
                            
                              <div className="rounded-xl border border-slate-200 bg-white p-3">
                                <h3 className="mb-3 flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-slate-500">
                                  <BarChart3 size={14} />
                                  STOCK BREAKDOWN
                                </h3>

                                <div className="grid grid-cols-6 text-center">
                                  {[
                                    { label: "WH UNITS", value: 640 },
                                    {
                                      label: "PSO UNITS",
                                      value: psoQuantity,
                                    },
                                    { label: "SIH", value: sihQuantity },
                                    {
                                      label: "COW",
                                      value: cowQuantity,
                                    },
                                    {
                                      label: "PO PIPELINE",
                                      value: ppoQuantity,
                                    },
                                    {
                                      label: "STOCK AGE",
                                      value: `${meanAgeInDays}d`,
                                    },
                                  ].map((item, i) => (
                                    <div key={i}>
                                      <p className="text-[10px] text-slate-400">
                                        {item.label}
                                      </p>
                                      <p className="text-sm font-semibold text-slate-800 mt-1">
                                        {item.value}
                                      </p>
                                    </div>
                                  ))}
                                </div>

                                {/* bottom meta */}
                                <div className="flex items-center gap-6 mt-4 text-xs text-slate-500">
                                  <span className="inline-flex items-center gap-1">
                                    <BarChart3 size={12} />
                                    Sourceability{" "}
                                    <b className="text-green-600">92</b>
                                  </span>
                                  <span className="inline-flex items-center gap-1">
                                    <DollarSign size={12} />
                                    Wt. Avg Cost{" "}
                                    <b className="text-slate-700">$118.50</b>
                                  </span>
                                </div>
                              </div>

                           
                              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                                {/* COST */}
                                <div className="rounded-xl border border-slate-200 bg-white p-3">
                                  <h3 className="mb-3 flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-slate-500">
                                    <DollarSign size={14} />$ COST DISTRIBUTION
                                  </h3>

                                  <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                      <span className="text-slate-500">
                                        300 units
                                      </span>
                                      <span className="font-medium">
                                        $116.00
                                      </span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-slate-500">
                                        200 units
                                      </span>
                                      <span className="font-medium">
                                        $120.00
                                      </span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-slate-500">
                                        140 units
                                      </span>
                                      <span className="font-medium">
                                        $122.00
                                      </span>
                                    </div>
                                  </div>
                                </div>

                                {/* TO COVER */}
                                <div className="rounded-xl border border-slate-200 bg-white p-3">
                                  <h3 className="mb-3 flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-slate-500">
                                    <BarChart3 size={14} />
                                    TO COVER
                                  </h3>

                                  <table className="w-full text-sm">
                                    <thead className="text-[11px] text-slate-400 uppercase">
                                      <tr>
                                        <th className="text-left">WH</th>
                                        <th className="text-left">Bucket</th>
                                        <th className="text-right">PSO</th>
                                        <th className="text-right">SiH</th>
                                        <th className="text-right">COW</th>
                                        <th className="text-right text-red-500">
                                          To Cover
                                        </th>
                                      </tr>
                                    </thead>

                                    <tbody>
                                      <tr className="border-t">
                                        <td>Jebel Ali</td>
                                        <td>
                                          <span className="px-2 py-0.5 text-[10px] bg-red-50 text-red-600 rounded-full">
                                            0–30 days
                                          </span>
                                        </td>
                                        <td className="text-right">
                                          {psoQuantity}
                                        </td>
                                        <td className="text-right">
                                          {sihQuantity}
                                        </td>
                                        <td className="text-right">
                                          {cowQuantity}
                                        </td>
                                        <td className="text-right font-semibold text-red-600">
                                          250
                                        </td>
                                      </tr>
                                    </tbody>
                                  </table>
                                </div>
                              </div>

                           
                              <div className="rounded-xl border border-slate-200 bg-white p-3">
                                <h3 className="mb-3 flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-slate-500">
                                  <Warehouse size={14} />
                                  WAREHOUSE BREAKDOWN
                                </h3>

                                <table className="w-full text-sm">
                                  <thead className="text-[11px] text-slate-400 uppercase">
                                    <tr>
                                      <th className="text-left">Warehouse</th>
                                      <th className="text-right">SiH</th>
                                      <th className="text-right">COW</th>
                                      <th className="text-right">Avg Days</th>
                                      <th className="text-right">PSO</th>
                                    </tr>
                                  </thead>

                                  <tbody>
                                    <tr className="border-t">
                                      <td>Dubai Main</td>
                                      <td className="text-right">
                                        {sihQuantity}
                                      </td>
                                      <td className="text-right">
                                        {cowQuantity}
                                      </td>
                                      <td className="text-right">
                                        {meanAgeInDays}d
                                      </td>
                                      <td className="text-right">
                                        {psoQuantity}
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>
                              </div>

                             
                              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                                {/* SUPPLIER */}
                                <div className="rounded-xl border border-slate-200 bg-white p-3">
                                  <h3 className="mb-3 flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-slate-500">
                                    <Truck size={14} />
                                    SUPPLIER — LVMH DISTRIBUTION
                                  </h3>

                                  <div className="text-sm space-y-2">
                                    <div className="flex justify-between">
                                      <span>Reliability</span>
                                      <span className="text-green-600 font-medium">
                                        high
                                      </span>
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
                                      <span>$142.00</span>
                                    </div>
                                  </div>
                                </div>

                                {/* CUSTOMERS */}
                                <div className="rounded-xl border border-slate-200 bg-white p-3">
                                  <h3 className="mb-3 flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-slate-500">
                                    <Users size={14} />
                                    KEY CUSTOMERS — CD-SAU-30
                                  </h3>

                                  <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                      <span>Duty Free DXB</span>
                                      <span className="text-green-600">
                                        $280,000
                                      </span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span>Rivoli Group</span>
                                      <span className="text-green-600">
                                        $174,000
                                      </span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span>Al Shaya Perfumes</span>
                                      <span className="text-green-600">
                                        $110,000
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              </motion.div>
                            </td>
                          </motion.tr>
                        )}
                      </AnimatePresence>
                    </React.Fragment>
                  );
                  })
                ) : (
                  <tr>
                    <td colSpan={13} className="py-8 text-center">
                      <div className="flex flex-col items-center gap-2">
                        <span className="text-xs text-slate-500">No data</span>
                        <button
                          type="button"
                          onClick={handleRefresh}
                          className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2 py-1 text-[11px] font-medium text-slate-700 transition hover:bg-slate-100"
                        >
                          <RefreshCw className="h-3 w-3" />
                          Refresh
                        </button>
                      </div>
                    </td>
                  </tr>
                )}
              </AnimatePresence>
            </tbody>
          </table>
        )}
      </div>

      {/* PAGINATION */}
      <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50/60 px-3 py-2 text-[11px] sm:px-4">
        <div className="text-[11px] text-slate-500 sm:text-xs">
          Showing {filteredItems.length} items
        </div>

        <div className="flex items-center gap-2">
      

          <span className="text-slate-600">Page {page}</span>

          <button
            className="rounded-md border border-slate-300 bg-white px-2 py-1 text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
            onClick={() => handlePageChange(1)}
            disabled={page === 1 || loading}
            aria-label="Go to first page"
            title="First page"
          >
            <ChevronsLeft size={14} />
          </button>

          <button
            className="rounded-md border border-slate-300 bg-white px-2 py-1 text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
            onClick={() => handlePageChange(page - 1)}
            disabled={page === 1 || loading}
            aria-label="Previous page"
          >
            <ChevronRight size={12} style={{ transform: 'rotate(180deg)' }} />
          </button>

          <button
            className="rounded-md border border-slate-300 bg-white px-2 py-1 text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
            onClick={() => handlePageChange(page + 1)}
            disabled={loading || (items && items.length < PAGE_SIZE)}
            aria-label="Next page"
          >
            <ChevronRight size={12} />
          </button>
        </div>
      </div>
    </div>
  );
}
