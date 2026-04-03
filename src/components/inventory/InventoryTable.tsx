import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { fetchInventory } from "../../slices/inventorySlice";
import { fetchCostDistribution } from "../../slices/costDistributionSlice";
import { fetchWarehouseBreakdown } from "../../slices/warehouseBreakdownSlice";
import { fetchKeyCustomers } from "../../slices/keyCustomersSlice";
import { fetchKeySuppliers } from "../../slices/keySuppliersSlice";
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
  const tableRef = React.useRef<HTMLDivElement>(null);

  const [filters, setFilters] = useState<Filters>({
    sku: "",
    description: "",
    key: "",
    age: "",
    sih: "",
  });

  const dispatch = useDispatch();
  const { loading: costLoading, error: costError, data: costData } = useSelector((state: RootState) => state.costDistribution);
  const { loading: warehouseLoading, error: warehouseError, data: warehouseData } = useSelector((state: RootState) => state.warehouseBreakdown);

  const { loading: keyCustomersLoading, error: keyCustomersError, data: keyCustomersData } = useSelector((state: RootState) => state.keyCustomers);
  const { loading: keySuppliersLoading, error: keySuppliersError, data: keySuppliersData } = useSelector((state: RootState) => state.keySuppliers);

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
    tableRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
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
  const hasRows = (items?.length ?? 0) > 0;
  const isInitialLoading = loading && !hasRows;
  const isPageLoading = loading && hasRows;

  // Handle row expand: fetch cost distribution for SKU
  const handleExpandRow = (sku: string) => {
    if (expandedRow === sku) {
      setExpandedRow(null);
    } else {
      setExpandedRow(sku);
      dispatch(fetchCostDistribution(sku) as any);
      dispatch(fetchWarehouseBreakdown(sku) as any);
      dispatch(fetchKeyCustomers(sku) as any);
      dispatch(fetchKeySuppliers(sku) as any);
    }
  };

  return (
    <div className="inventory-table-shell">
      {/* HEADER */}
      <div className="inventory-table-header">
        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* FILTERS */}
          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
            <div className="flex items-center gap-1 text-slate-500">
              <Filter className="h-3.5 w-3.5" />
              <span className="font-medium">Filters</span>
            </div>

            <input
              placeholder="SKU"
              className="inventory-table-filter w-20"
              value={filters.sku}
              onChange={(e) => setFilters({ ...filters, sku: e.target.value })}
            />

            <input
              placeholder="Desc"
              className="inventory-table-filter w-28 sm:w-32"
              value={filters.description}
              onChange={(e) =>
                setFilters({ ...filters, description: e.target.value })
              }
            />

            <select
              className="inventory-table-filter"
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
              className="inventory-table-filter w-14"
              value={filters.age}
              onChange={(e) => setFilters({ ...filters, age: e.target.value })}
            />

            <input
              type="number"
              placeholder="SiH"
              className="inventory-table-filter w-14"
              value={filters.sih}
              onChange={(e) => setFilters({ ...filters, sih: e.target.value })}
            />
          </div>

          <div className="flex items-center gap-2 text-xs font-medium">
            {/* Critical */}
            <span className="inventory-table-badge-critical">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
              Critical: {meta?.skus_gt_60_days ?? 0} SKUs &gt;60d
            </span>

            {/* Warning */}
            <span className="inventory-table-badge-warning">
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
              Warning: {meta?.skus_gt_90_days ?? 0} SKUs 31–60d
            </span>
          </div>
        </div>
      </div>

      {/* TABLE */}
      <div className="relative overflow-x-auto min-h-[360px]" ref={tableRef}>
        {isInitialLoading ? (
          <div className="flex items-center justify-center min-h-[360px]">
            <Loader2 className="h-4 w-4 animate-spin text-slate-600" />
          </div>
        ) : error ? (
          <div className="p-3 text-[11px] text-red-500">{error}</div>
        ) : (
          <>
            {isPageLoading && (
              <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-white/35">
                <Loader2 className="h-4 w-4 animate-spin text-slate-600" />
              </div>
            )}

            <table className="w-full text-[11px] sm:text-xs">
              <thead className="inventory-table-head">
                <tr>
                  <th className="w-8"></th>
                  <th className="px-2.5 py-1.5 text-left">SKU</th>
                  <th className="px-2.5 py-1.5 text-left">Description</th>
                  <th className="px-2.5 py-1.5 text-left">Key</th>
                  <th className="px-2.5 py-1.5 text-right">SiH</th>
                  <th className="px-2.5 py-1.5 text-right">COW</th>
                  {/* <th className="px-2.5 py-1.5 text-right">PPO</th> */}
                  <th className="px-2.5 py-1.5 text-right">PSO</th>
                  <th className="px-2.5 py-1.5 text-right">Net</th>
                  <th className="px-2.5 py-1.5 text-right">Age</th>
                  {/* <th className="px-2.5 py-1.5 text-right">60d</th>
                  <th className="px-2.5 py-1.5 text-right">90d</th> */}
                  <th className="px-2.5 py-1.5 text-left">Action</th>
                </tr>
              </thead>

              <tbody>
                <AnimatePresence>
                  {filteredItems.length > 0 ? (
                    filteredItems.map((row: any) => {
                  // Use .value for all fields that are objects
                  const isOpen = expandedRow === (row.sku?.value ?? row.sku);
                  const keyLevel = String(row.keyness?.value ?? row.keyness ?? "").toUpperCase();
                  const sku = String(row.sku?.value ?? row.sku ?? "-");
                  const description = String(row.description?.value ?? row.description ?? "-");
                  const sihQuantity = toNumber(row.sih_quanity?.value ?? row.sih_quanity);
                  const cowQuantity = toNumber(row.cow_quantity?.value ?? row.cow_quantity);
                  const ppoQuantity = toNumber(row.ppo_quanity?.value ?? row.ppo_quanity);
                  const psoQuantity = toNumber(row.pso_quanity?.value ?? row.pso_quanity);
                  const meanAgeInDays = toNumber(row.mean_age_in_days?.value ?? row.mean_age_in_days);
                  const skusGt60Days = toNumber(row.skus_gt_60_days?.value ?? row.skus_gt_60_days);
                  const skusGt90Days = toNumber(row.skus_gt_90_days?.value ?? row.skus_gt_90_days);
                  const keyBadgeClass =
                    keyLevel === "H"
                      ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                      : keyLevel === "M"
                        ? "border-amber-200 bg-amber-50 text-amber-700"
                        : keyLevel === "L"
                          ? "border-rose-200 bg-rose-50 text-rose-700"
                          : "border-slate-200 bg-slate-50 text-slate-700";

                  return (
                    <React.Fragment key={typeof row.sku === 'object' && row.sku !== null ? row.sku.value : row.sku}>
                      {/* MAIN ROW */}
                      <tr
                        className="inventory-table-row"
                        onClick={() => handleExpandRow(sku)}
                      >
                        <td className="px-2 text-slate-500">
                          {isOpen ? (
                            <Icons.ChevronDown size={12} />
                          ) : (
                            <ChevronRight size={12} />
                          )}
                        </td>

                        <td className="inventory-table-cell-sku">
                          {sku === null || sku === undefined || sku === "" ? "-" : sku}
                        </td>

                        <td className="inventory-table-cell-description">
                          {description === null || description === undefined || description === "" ? "-" : description}
                        </td>

                        <td className="px-2.5 py-1.5">
                          <span
                            className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${keyBadgeClass}`}
                          >
                            {keyLevel === null || keyLevel === undefined || keyLevel === "" ? "-" : keyLevel}
                          </span>
                        </td>

                        <td className="inventory-table-cell-value">
                          {toDisplayValue(row.sih_quanity?.value ?? row.sih_quanity)}
                        </td>
                        <td className="inventory-table-cell-value">
                          {toDisplayValue(row.cow_quantity?.value ?? row.cow_quantity)}
                        </td>
                        {/* <td className="inventory-table-cell-value">
                          {toDisplayValue(row?.ppo_quanity)}
                        </td> */}
                        <td className="inventory-table-cell-value">
                          {toDisplayValue(row.pso_quanity?.value ?? row.pso_quanity)}
                        </td>

                        <td className="inventory-table-cell-net">
                          {toDisplayValue(row.net_inventory_quantity?.value ?? row.net_inventory_quantity)}
                        </td>

                        <td className="inventory-table-cell-value">
                          {toDisplayValue(row.mean_age_in_days?.value ?? row.mean_age_in_days)}
                        </td>

                        {/* <td className="inventory-table-cell-value">
                          {skusGt60Days}
                        </td>

                        <td className="inventory-table-cell-value">
                          {skusGt90Days}
                        </td> */}

                        <td className="inventory-table-action-cell">
                          <button
                            type="button"
                            className="inventory-table-action-trigger"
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
                              className="inventory-table-menu"
                              onClick={(e) => e.stopPropagation()}
                            >
                              {actionItems.map((item) => (
                                <button
                                  key={item.label}
                                  type="button"
                                  className="inventory-table-action-item"
                                  onClick={() => setActionMenu(null)}
                                >
                                  <item.Icon
                                    size={13}
                                    className="inventory-table-action-icon"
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
                                className="inventory-expansion-wrap"
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.35, delay: 0.05, ease: "easeOut" }}
                              >
                            
                              

                           
                              <div className="inventory-expansion-split">
                                {/* COST */}
                                <div className="inventory-expansion-card">
                                  <div className="flex items-center justify-between">
                                    <h3 className="inventory-expansion-title">
                                      $ COST DISTRIBUTION
                                    </h3>
                                    {(!costLoading && (!costData || costData.length === 0)) && (
                                      <button
                                        type="button"
                                        className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2 py-1 text-[11px] font-medium text-slate-700 transition hover:bg-slate-100 ml-2"
                                        onClick={() => dispatch(fetchCostDistribution(sku) as any)}
                                      >
                                        <RefreshCw className="h-3 w-3" />
                                        Refresh
                                      </button>
                                    )}
                                  </div>
                                  <div className="inventory-expansion-simple-list">
                                    {costLoading ? (
                                      <div className="inventory-expansion-list-row">
                                        <span className="text-slate-500">Loading...</span>
                                      </div>
                                    ) : costError ? (
                                      <div className="inventory-expansion-list-row">
                                        <span className="text-red-500">{costError}</span>
                                      </div>
                                    ) : costData && costData.length > 0 ? (
                                      costData.map((item, idx) => {
                                        // Support both {value, title} and primitive number
                                        let units = '-';
                                        if (item.units !== undefined && item.units !== null) {
                                          const u = item.units;
                                          if (u !== null && typeof u === 'object' && 'value' in u) {
                                            units = u.value != null ? String(u.value) : '-';
                                          } else if (typeof u === 'number' || typeof u === 'string') {
                                            units = String(u);
                                          }
                                        }
                                        let unitCost = '-';
                                        if (item.unit_cost !== undefined && item.unit_cost !== null) {
                                          const uc = item.unit_cost;
                                          if (uc !== null && typeof uc === 'object' && 'value' in uc) {
                                            unitCost = uc.value != null ? String(uc.value) : '-';
                                          } else if (typeof uc === 'number' || typeof uc === 'string') {
                                            unitCost = String(uc);
                                          }
                                        }
                                        const key = `${units}-${unitCost}-${idx}`;
                                        return (
                                          <div className="inventory-expansion-list-row" key={key}> 
                                            <span className="text-slate-500">{units} units</span>
                                            <span className="font-medium">${unitCost}</span>
                                          </div>
                                        );
                                      })
                                    ) : (
                                      <div className="inventory-expansion-list-row flex flex-col items-center justify-center gap-2 py-4">
                                        <span className="text-slate-500">No data</span>
                                        <button
                                          type="button"
                                          className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2 py-1 text-[11px] font-medium text-slate-700 transition hover:bg-slate-100"
                                          onClick={() => dispatch(fetchCostDistribution(sku) as any)}
                                        >
                                          <RefreshCw className="h-3 w-3" />
                                          Refresh
                                        </button>
                                      </div>
                                    )}
                                  </div>
                                </div>

                               

                              <div className="inventory-expansion-card">
                                <div className="flex items-center justify-between">
                                  <h3 className="inventory-expansion-title">
                                    <Warehouse size={14} />
                                    WAREHOUSE BREAKDOWN
                                  </h3>
                                  {(!warehouseLoading && (!warehouseData || warehouseData.length === 0)) && (
                                    <button
                                      type="button"
                                      className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2 py-1 text-[11px] font-medium text-slate-700 transition hover:bg-slate-100 ml-2"
                                      onClick={() => dispatch(fetchWarehouseBreakdown(sku) as any)}
                                    >
                                      <RefreshCw className="h-3 w-3" />
                                      Refresh
                                    </button>
                                  )}
                                </div>
                                <div className="inventory-expansion-table-wrap">
                                  {warehouseLoading ? (
                                    <div className="inventory-expansion-list-row">
                                      <span className="text-slate-500">Loading...</span>
                                    </div>
                                  ) : warehouseError ? (
                                    <div className="inventory-expansion-list-row">
                                      <span className="text-red-500">{warehouseError}</span>
                                    </div>
                                  ) : warehouseData && warehouseData.length > 0 ? (
                                    (() => {
                                      const preferredOrder = ["warehouse", "sih", "avg_days"];
                                      const allKeys = Array.from(
                                        new Set([
                                          ...preferredOrder,
                                          ...Object.keys(warehouseData[0] || {})
                                        ])
                                      );
                                      return (
                                        <table className="inventory-expansion-table">
                                          <thead className="inventory-expansion-table-head">
                                            <tr>
                                              {allKeys.map((key) =>
                                                warehouseData[0][key] ? (
                                                  <th key={key} className={key === 'warehouse' ? 'text-left' : 'text-right'}>
                                                    {warehouseData[0][key]?.title || key}
                                                  </th>
                                                ) : null
                                              )}
                                            </tr>
                                          </thead>
                                          <tbody>
                                            {warehouseData.map((row, idx) => {
                                  
                                              const rowKey = row.warehouse && typeof row.warehouse === 'object' ? row.warehouse.value : row.warehouse || idx;
                                              return (
                                                <tr className="inventory-expansion-table-row" key={`warehouse-row-${rowKey}`}> 
                                                  {allKeys.map((key) => {
                                                    let value = row[key];
                                                    let displayValue: string | number = '-';
                                                    if (value !== undefined && value !== null) {
                                                      if (typeof value === 'object' && 'value' in value) {
                                                        displayValue = value.value ?? '-';
                                                      } else if (typeof value === 'string' || typeof value === 'number') {
                                                        displayValue = value;
                                                      }
                                                    }
                                                    return row[key] ? (
                                                      <td key={key} className={key === 'warehouse' ? 'text-left' : 'text-right'}>
                                                        {displayValue}
                                                      </td>
                                                    ) : null;
                                                  })}
                                                </tr>
                                              );
                                            })}
                                          </tbody>
                                        </table>
                                      );
                                    })()
                                  ) : (
                                    <div className="inventory-expansion-list-row flex flex-col items-center justify-center gap-2 py-4">
                                      <span className="text-slate-500">No data</span>
                                      <button
                                        type="button"
                                        className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2 py-1 text-[11px] font-medium text-slate-700 transition hover:bg-slate-100"
                                        onClick={() => dispatch(fetchWarehouseBreakdown(sku) as any)}
                                      >
                                        <RefreshCw className="h-3 w-3" />
                                        Refresh
                                      </button>
                                    </div>
                                  )}
                                </div>
                              </div>

                              </div>

                           

                             
                           

                                {/* SUPPLIERS */}
                                <div className="inventory-expansion-card">
                                  <h3 className="inventory-expansion-title">
                                    <Truck size={14} />
                                    KEY SUPPLIERS
                                  </h3>
                                  <div className="inventory-expansion-table-wrap">
                                    {keySuppliersLoading ? (
                                      <div className="inventory-expansion-list-row">
                                        <span className="text-slate-500">Loading...</span>
                                      </div>
                                    ) : keySuppliersError ? (
                                      <div className="inventory-expansion-list-row">
                                        <span className="text-red-500">{keySuppliersError}</span>
                                      </div>
                                    ) : keySuppliersData && keySuppliersData.length > 0 ? (
                                      (() => {
                                        const first = keySuppliersData[0];
                                        const headers = Object.keys(first).map((key) => {
                                          const val = first[key];
                                          return typeof val === 'object' && val !== null && val.title ? val.title : key;
                                        });
                                        const keys = Object.keys(first);
                                        return (
                                          <table className="inventory-expansion-table">
                                            <thead className="inventory-expansion-table-head">
                                              <tr>
                                                {headers.map((header, idx) => (
                                                  <th key={header + idx} className={idx === 0 ? 'text-left' : 'text-right'}>{header}</th>
                                                ))}
                                              </tr>
                                            </thead>
                                            <tbody>
                                              {keySuppliersData.map((supplier, idx) => (
                                                <tr key={`supplier-row-${idx}`} className="inventory-expansion-table-row">
                                                  {keys.map((key, kidx) => {
                                                    let value = supplier[key];
                                                    if (typeof value === 'object' && value !== null) value = value.value;
                                                    return (
                                                      <td key={key + kidx} className={kidx === 0 ? 'text-left' : 'text-right'}>
                                                        {value !== undefined && value !== null && value !== '' ? value : "-"}
                                                      </td>
                                                    );
                                                  })}
                                                </tr>
                                              ))}
                                            </tbody>
                                          </table>
                                        );
                                      })()
                                    ) : (
                                      <div className="inventory-expansion-list-row flex flex-col items-center justify-center gap-2 py-4">
                                        <span className="text-slate-500">No data</span>
                                        <button
                                          type="button"
                                          className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2 py-1 text-[11px] font-medium text-slate-700 transition hover:bg-slate-100"
                                          onClick={() => dispatch(fetchKeySuppliers(sku) as any)}
                                        >
                                          <RefreshCw className="h-3 w-3" />
                                          Refresh
                                        </button>
                                      </div>
                                    )}
                                  </div>
                                </div>

                                {/* CUSTOMERS */}
                                <div className="inventory-expansion-card">
                                  <h3 className="inventory-expansion-title">
                                    <Users size={14} />
                                    KEY CUSTOMERS
                                  </h3>
                                  <div className="inventory-expansion-table-wrap">
                                    {keyCustomersLoading ? (
                                      <div className="inventory-expansion-list-row">
                                        <span className="text-slate-500">Loading...</span>
                                      </div>
                                    ) : keyCustomersError ? (
                                      <div className="inventory-expansion-list-row">
                                        <span className="text-red-500">{keyCustomersError}</span>
                                      </div>
                                    ) : keyCustomersData && keyCustomersData.length > 0 ? (
                                      (() => {
                                        // Dynamically get headers from the first item
                                        const first = keyCustomersData[0];
                                        const headers = Object.keys(first).map((key) => {
                                          const val = first[key];
                                          return typeof val === 'object' && val !== null && val.title ? val.title : key;
                                        });
                                        const keys = Object.keys(first);
                                        // Alignment: first column left, rest right
                                        return (
                                          <table className="inventory-expansion-table">
                                            <thead className="inventory-expansion-table-head">
                                              <tr>
                                                {headers.map((header, idx) => (
                                                  <th key={header + idx} className={idx === 0 ? 'text-left' : 'text-right'}>{header}</th>
                                                ))}
                                              </tr>
                                            </thead>
                                            <tbody>
                                              {keyCustomersData.map((customer, idx) => {
                                                // Use customer_code as key if possible
                                                let code = customer.customer_code;
                                                const c = code;
                                                if (c !== null && typeof c === 'object' && 'value' in c) {
                                                  code = c.value != null ? c.value : '-';
                                                }
                                                return (
                                                  <tr key={`customer-row-${code || idx}`} className="inventory-expansion-table-row">
                                                    {keys.map((key, kidx) => {
                                                      let value = customer[key];
                                                      if (typeof value === 'object' && value !== null) value = value.value;
                                                      return (
                                                        <td key={key + kidx} className={kidx === 0 ? 'text-left' : 'text-right'}>
                                                          {value !== undefined && value !== null ? value : "-"}
                                                        </td>
                                                      );
                                                    })}
                                                  </tr>
                                                );
                                              })}
                                            </tbody>
                                          </table>
                                        );
                                      })()
                                    ) : (
                                      <div className="inventory-expansion-list-row flex flex-col items-center justify-center gap-2 py-4">
                                        <span className="text-slate-500">No data</span>
                                        <button
                                          type="button"
                                          className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2 py-1 text-[11px] font-medium text-slate-700 transition hover:bg-slate-100"
                                          onClick={() => dispatch(fetchKeyCustomers(sku) as any)}
                                        >
                                          <RefreshCw className="h-3 w-3" />
                                          Refresh
                                        </button>
                                      </div>
                                    )}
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
          </>
        )}
      </div>

      {/* PAGINATION */}
      <div className="inventory-table-pagination">
        <div className="text-[11px] text-slate-500 sm:text-xs">
          Showing {filteredItems.length} items
        </div>

        <div className="flex items-center gap-2">
      

          <span className="text-slate-600">Page {page}</span>

          <button
            className="inventory-table-icon-btn"
            onClick={() => handlePageChange(1)}
            disabled={page === 1 || loading}
            aria-label="Go to first page"
            title="First page"
          >
            <ChevronsLeft size={14} />
          </button>

          <button
            className="inventory-table-icon-btn"
            onClick={() => handlePageChange(page - 1)}
            disabled={page === 1 || loading}
            aria-label="Previous page"
          >
            <ChevronRight size={12} style={{ transform: 'rotate(180deg)' }} />
          </button>

          <button
            className="inventory-table-icon-btn"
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