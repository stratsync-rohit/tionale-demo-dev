// ✅ Added filters for SKU, Key, Age, SiH WITHOUT removing anything

import React, { useState, useEffect, useRef } from "react";
import { MoreHorizontal, ChevronDown, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { fetchInventory } from "../../slices/inventorySlice";
import type { RootState } from "../../store";
import { FiltersRow } from "@/components/dashboard/FiltersRow";

// 🔥 NEW: Filter State Types
interface Filters {
  sku: string;
  description: string;
  key: string;
  age: string;
  sih: string;
}

export function InventoryTable() {
  const [actionMenu, setActionMenu] = useState<string | null>(null);
  const [expandedRow, setExpandedRow] = useState<string | null>(null);

  // 🔥 NEW FILTER STATE
  const [filters, setFilters] = useState<Filters>({
    sku: "",
    description: "",
    key: "",
    age: "",
    sih: "",
  });

  const dispatch = useDispatch();
  const { loading, error, meta, items, page, limit } = useSelector(
    (state: RootState) => state.inventory
  );

  const handlePageChange = (newPage: number) => {
    if (newPage < 1) return;
    dispatch(fetchInventory({ page: newPage, limit }) as any);
  };

  useEffect(() => {
    dispatch(fetchInventory({ page: 1, limit }) as any);
  }, [dispatch]);

  // 🔥 FILTER LOGIC
  const filteredItems = (items || []).filter((row: any) => {
    return (
      (filters.sku === "" || row.sku.toLowerCase().includes(filters.sku.toLowerCase())) &&
      (filters.description === "" || (row.description && row.description.toLowerCase().includes(filters.description.toLowerCase()))) &&
      (filters.key === "" || row.keyness === filters.key) &&
      (filters.age === "" || row.mean_age_in_days >= Number(filters.age)) &&
      (filters.sih === "" || row.sih_quanity >= Number(filters.sih))
    );
  });

  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden">

      {/* HEADER */}
    <div className="px-4 py-3 border-b border-border bg-background">

  {/* Title */}
  <span className="font-semibold text-sm mb-2 block">
    Inventory Table
  </span>

  {/* Top Row */}
  <div className="flex flex-wrap items-center justify-between gap-3">

    {/* Filters (LEFT) */}
    <div className="flex flex-wrap items-center gap-2">

      <input
        placeholder="Filter SKU"
        className="border border-gray-200 px-2 py-1.5 text-xs rounded-md focus:outline-none focus:ring-1 focus:ring-primary"
        value={filters.sku}
        onChange={(e) => setFilters({ ...filters, sku: e.target.value })}
      />

      <input
        placeholder="Filter Description"
        className="border border-gray-200 px-2 py-1.5 text-xs rounded-md focus:outline-none focus:ring-1 focus:ring-primary"
        value={filters.description}
        onChange={(e) => setFilters({ ...filters, description: e.target.value })}
      />

      <select
        className="border border-gray-200 px-2 py-1.5 text-xs rounded-md focus:outline-none focus:ring-1 focus:ring-primary"
        value={filters.key}
        onChange={(e) => setFilters({ ...filters, key: e.target.value })}
      >
        <option value="">All Key</option>
        <option value="H">H</option>
        <option value="M">M</option>
        <option value="L">L</option>
      </select>

      <input
        placeholder="Min Age"
        type="number"
        className="border border-gray-200 px-2 py-1.5 text-xs rounded-md focus:outline-none focus:ring-1 focus:ring-primary w-20"
        value={filters.age}
        onChange={(e) => setFilters({ ...filters, age: e.target.value })}
      />

      <input
        placeholder="Min SiH"
        type="number"
        className="border border-gray-200 px-2 py-1.5 text-xs rounded-md focus:outline-none focus:ring-1 focus:ring-primary w-20"
        value={filters.sih}
        onChange={(e) => setFilters({ ...filters, sih: e.target.value })}
      />

      {/* Alerts (RIGHT) */}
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
                {filteredItems.map((row: any) => (
                  <React.Fragment key={row.sku}>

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
                      <td className="px-4">{row.keyness}</td>
                      <td className="px-4">{row.sih_quanity}</td>
                      <td className="px-4">{row.cow_quantity ?? "—"}</td>
                      <td className="px-4">{row.pso_quanity}</td>
                      <td className="px-4 font-semibold">{row.net_inventory_quantity}</td>
                      <td className="px-4">{row.mean_age_in_days}</td>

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
                        </div>
                      </td>
                    </tr>

                  </React.Fragment>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        )}
      </div>

      {/* PAGINATION */}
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
