import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../hooks/redux";
import { fetchInventoryStats } from "../slices/inventorySlice";
import { fetchItemsWithInventoryNeed } from "../slices/itemsWithInventoryNeedSlice";
import { fetchToCover } from "../slices/toCoverSlice";
import {
  AlertTriangle,
  ShieldAlert,
  Filter,
  ChevronDown,
  MoreHorizontal,
  TrendingUp,
  Package,
  Truck,
  Users,
  DollarSign,
  Warehouse,
} from "lucide-react";

import { InventoryTable } from "../components/InventoryTable";


type KeyType = "H" | "M" | "L";

type BucketRow = {
  wh: string;
  bucket: string;
  pso: number;
  sih: number;
  cowDecode: number;
  toCover: number;
};

type CostTier = { units: number; cost: number };

type WhBreakdownRow = {
  warehouse: string;
  sih: number;
  cow: number;
  avgDays: number;
  pso: number;
};

type KeyCustomerRow = { name: string; qty: number; value: number };

type SkuDetail = {
  whUnits: number;
  psoUnits: number;
  sih: number;
  cow: number;
  poPipeline: number;
  stockAgeDays: number;
  sourceability: number;
  wtAvgCost: number;
  costTiers: CostTier[];
  toCoverBuckets: BucketRow[];
  whBreakdown: WhBreakdownRow[];
  supplierName: string;
  reliability: "high" | "medium" | "low";
  shipmentDays: number;
  materialization: number;
  lastCost: number;
  skuCostDelta: number;
  skuMaterialization: number;
  pendingPO: number;
  origin: string;
  keyCustomers: KeyCustomerRow[];
};

type InventoryRow = {
  id: string;
  sku: string;
  description: string;
  key: KeyType;
  sih: number;
  cow: number | null;
  pso: number;
  netInv: number;
  age: number;
  sourceability: number;
  detail: SkuDetail;
};

/* ═══════════════════════════════════════════════════════════════
   SAMPLE DATA
═══════════════════════════════════════════════════════════════ */

const SAMPLE_ROWS: InventoryRow[] = [
  {
    id: "0",
    sku: "CD-SAU-30",
    description: "Sauvage EDT 30ml",
    key: "H",
    sih: 540,
    cow: 120,
    pso: 100,
    netInv: 860,
    age: 8,
    sourceability: 92,
    detail: {
      whUnits: 640,
      psoUnits: 100,
      sih: 540,
      cow: 120,
      poPipeline: 200,
      stockAgeDays: 8,
      sourceability: 92,
      wtAvgCost: 118.5,
      costTiers: [
        { units: 300, cost: 116.0 },
        { units: 200, cost: 120.0 },
        { units: 140, cost: 122.0 },
      ],
      toCoverBuckets: [
        {
          wh: "Jebel Ali",
          bucket: "0–30 days",
          pso: 300,
          sih: 50,
          cowDecode: 0,
          toCover: 250,
        },
      ],
      whBreakdown: [
        { warehouse: "Dubai Main", sih: 540, cow: 120, avgDays: 8, pso: 100 },
      ],
      supplierName: "LVMH Distribution",
      reliability: "high",
      shipmentDays: 18,
      materialization: 94,
      lastCost: 142.0,
      skuCostDelta: 2.2,
      skuMaterialization: 96,
      pendingPO: 96000,
      origin: "Paris",
      keyCustomers: [
        { name: "Duty Free DXB", qty: 1200, value: 280000 },
        { name: "Rivoli Group", qty: 700, value: 174000 },
        { name: "Al Shaya Perfumes", qty: 400, value: 110000 },
      ],
    },
  },
  {
    id: "1",
    sku: "CD-SAU-50",
    description: "Sauvage EDT 50ml",
    key: "H",
    sih: 120,
    cow: null,
    pso: 100,
    netInv: 270,
    age: 5,
    sourceability: 88,
    detail: {
      whUnits: 220,
      psoUnits: 100,
      sih: 120,
      cow: 0,
      poPipeline: 150,
      stockAgeDays: 5,
      sourceability: 88,
      wtAvgCost: 145.0,
      costTiers: [
        { units: 120, cost: 140.0 },
        { units: 100, cost: 148.0 },
      ],
      toCoverBuckets: [
        {
          wh: "Jebel Ali",
          bucket: "0–30 days",
          pso: 100,
          sih: 120,
          cowDecode: 0,
          toCover: 280,
        },
        {
          wh: "Jebel Ali",
          bucket: "30–60 days",
          pso: 100,
          sih: 0,
          cowDecode: 0,
          toCover: 100,
        },
      ],
      whBreakdown: [
        { warehouse: "Dubai Main", sih: 120, cow: 0, avgDays: 5, pso: 100 },
      ],
      supplierName: "LVMH Distribution",
      reliability: "high",
      shipmentDays: 18,
      materialization: 94,
      lastCost: 160.0,
      skuCostDelta: 1.5,
      skuMaterialization: 94,
      pendingPO: 72000,
      origin: "Paris",
      keyCustomers: [
        { name: "Duty Free DXB", qty: 900, value: 210000 },
        { name: "Rivoli Group", qty: 500, value: 130000 },
      ],
    },
  },
  {
    id: "2",
    sku: "CD-SAU-100",
    description: "Sauvage EDT 100ml",
    key: "M",
    sih: 180,
    cow: null,
    pso: 50,
    netInv: 180,
    age: 22,
    sourceability: 85,
    detail: {
      whUnits: 230,
      psoUnits: 50,
      sih: 180,
      cow: 0,
      poPipeline: 80,
      stockAgeDays: 22,
      sourceability: 85,
      wtAvgCost: 195.0,
      costTiers: [
        { units: 180, cost: 190.0 },
        { units: 50, cost: 205.0 },
      ],
      toCoverBuckets: [
        {
          wh: "Dubai Main",
          bucket: "30–60 days",
          pso: 50,
          sih: 180,
          cowDecode: 0,
          toCover: 60,
        },
      ],
      whBreakdown: [
        { warehouse: "Dubai Main", sih: 180, cow: 0, avgDays: 22, pso: 50 },
      ],
      supplierName: "LVMH Distribution",
      reliability: "high",
      shipmentDays: 18,
      materialization: 91,
      lastCost: 210.0,
      skuCostDelta: 0.8,
      skuMaterialization: 91,
      pendingPO: 40000,
      origin: "Paris",
      keyCustomers: [
        { name: "Duty Free DXB", qty: 600, value: 145000 },
        { name: "Al Shaya Perfumes", qty: 300, value: 85000 },
      ],
    },
  },
  {
    id: "3",
    sku: "HB-BTL-50",
    description: "Boss Bottled EDT 50ml",
    key: "H",
    sih: 80,
    cow: null,
    pso: 100,
    netInv: 80,
    age: 14,
    sourceability: 71,
    detail: {
      whUnits: 180,
      psoUnits: 100,
      sih: 80,
      cow: 0,
      poPipeline: 0,
      stockAgeDays: 14,
      sourceability: 71,
      wtAvgCost: 98.0,
      costTiers: [
        { units: 80, cost: 95.0 },
        { units: 100, cost: 102.0 },
      ],
      toCoverBuckets: [
        {
          wh: "Jebel Ali",
          bucket: "0–30 days",
          pso: 100,
          sih: 80,
          cowDecode: 0,
          toCover: 220,
        },
        {
          wh: "Jebel Ali",
          bucket: "30–60 days",
          pso: 0,
          sih: 0,
          cowDecode: 0,
          toCover: 100,
        },
      ],
      whBreakdown: [
        { warehouse: "Dubai Main", sih: 80, cow: 0, avgDays: 14, pso: 100 },
      ],
      supplierName: "Hugo Boss MENA",
      reliability: "medium",
      shipmentDays: 21,
      materialization: 82,
      lastCost: 110.0,
      skuCostDelta: 3.1,
      skuMaterialization: 82,
      pendingPO: 0,
      origin: "Hamburg",
      keyCustomers: [
        { name: "Al Shaya Perfumes", qty: 800, value: 190000 },
        { name: "Rivoli Group", qty: 400, value: 98000 },
      ],
    },
  },
  {
    id: "4",
    sku: "HB-BTL-100",
    description: "Boss Bottled EDT 100ml",
    key: "M",
    sih: 220,
    cow: 60,
    pso: 80,
    netInv: 360,
    age: 35,
    sourceability: 78,
    detail: {
      whUnits: 300,
      psoUnits: 80,
      sih: 220,
      cow: 60,
      poPipeline: 120,
      stockAgeDays: 35,
      sourceability: 78,
      wtAvgCost: 132.0,
      costTiers: [
        { units: 220, cost: 128.0 },
        { units: 80, cost: 140.0 },
      ],
      toCoverBuckets: [
        {
          wh: "Dubai Main",
          bucket: "30–60 days",
          pso: 80,
          sih: 220,
          cowDecode: 60,
          toCover: 90,
        },
      ],
      whBreakdown: [
        { warehouse: "Dubai Main", sih: 180, cow: 60, avgDays: 35, pso: 60 },
        { warehouse: "Jebel Ali", sih: 40, cow: 0, avgDays: 28, pso: 20 },
      ],
      supplierName: "Hugo Boss MENA",
      reliability: "medium",
      shipmentDays: 21,
      materialization: 82,
      lastCost: 148.0,
      skuCostDelta: -0.5,
      skuMaterialization: 85,
      pendingPO: 55000,
      origin: "Hamburg",
      keyCustomers: [
        { name: "Duty Free DXB", qty: 500, value: 120000 },
        { name: "Al Shaya Perfumes", qty: 300, value: 72000 },
      ],
    },
  },
  {
    id: "5",
    sku: "GC-BLU-50",
    description: "Bleu de Chanel EDT 50ml",
    key: "H",
    sih: 310,
    cow: 80,
    pso: 150,
    netInv: 540,
    age: 3,
    sourceability: 95,
    detail: {
      whUnits: 460,
      psoUnits: 150,
      sih: 310,
      cow: 80,
      poPipeline: 300,
      stockAgeDays: 3,
      sourceability: 95,
      wtAvgCost: 178.0,
      costTiers: [
        { units: 310, cost: 175.0 },
        { units: 150, cost: 183.0 },
      ],
      toCoverBuckets: [
        {
          wh: "Dubai Main",
          bucket: "0–30 days",
          pso: 150,
          sih: 310,
          cowDecode: 80,
          toCover: 120,
        },
      ],
      whBreakdown: [
        { warehouse: "Dubai Main", sih: 310, cow: 80, avgDays: 3, pso: 150 },
      ],
      supplierName: "Chanel Middle East",
      reliability: "high",
      shipmentDays: 14,
      materialization: 97,
      lastCost: 192.0,
      skuCostDelta: 1.1,
      skuMaterialization: 97,
      pendingPO: 130000,
      origin: "Neuilly-sur-Seine",
      keyCustomers: [
        { name: "Duty Free DXB", qty: 1500, value: 370000 },
        { name: "Rivoli Group", qty: 800, value: 210000 },
        { name: "Al Shaya Perfumes", qty: 500, value: 135000 },
      ],
    },
  },
];

/* ═══════════════════════════════════════════════════════════════
   SMALL HELPERS
═══════════════════════════════════════════════════════════════ */

const KeyBadge = ({ k }: { k: KeyType }) => (
  <span
    className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold ${
      k === "H"
        ? "bg-emerald-100 text-emerald-700"
        : k === "M"
          ? "bg-amber-100 text-amber-700"
          : "bg-slate-100 text-slate-500"
    }`}
  >
    {k}
  </span>
);

const ScoreText = ({ v }: { v: number }) => (
  <span
    className={`font-semibold ${
      v >= 80 ? "text-emerald-600" : v >= 60 ? "text-amber-500" : "text-red-500"
    }`}
  >
    {v}
  </span>
);

const BucketBadge = ({ label }: { label: string }) => (
  <span
    className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
      label.startsWith("0")
        ? "bg-red-100 text-red-600"
        : label.startsWith("30")
          ? "bg-amber-100 text-amber-600"
          : "bg-orange-100 text-orange-600"
    }`}
  >
    {label}
  </span>
);

const ReliabilityText = ({ v }: { v: string }) => (
  <span
    className={`font-semibold ${
      v === "high"
        ? "text-emerald-600"
        : v === "medium"
          ? "text-amber-500"
          : "text-red-500"
    }`}
  >
    {v}
  </span>
);

const StatCard = ({
  label,
  value,
  sub,
}: {
  label: string;
  value: string | number;
  sub?: string;
}) => (
  <div className="rounded-xl border bg-white p-4 shadow-sm">
    <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
      {label}
    </p>
    <p className="mt-1 text-2xl font-bold text-foreground">{value}</p>
    {sub && <p className="text-xs text-muted-foreground">{sub}</p>}
  </div>
);

const SectionCard = ({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) => (
  <div className="rounded-xl border bg-white p-4 shadow-sm">
    <h4 className="mb-3 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
      {icon}
      {title}
    </h4>
    {children}
  </div>
);

/* ═══════════════════════════════════════════════════════════════
   EXPANDED PANEL
═══════════════════════════════════════════════════════════════ */

const ExpandedSkuPanel = ({ item }: { item: InventoryRow }) => {
  const d = item.detail;

  return (
    <div className="space-y-4 p-3">
      {/* STOCK BREAKDOWN */}
      <SectionCard
        icon={<Package className="h-3 w-3" />}
        title="Stock Breakdown"
      >
        <div className="grid grid-cols-3 gap-4 sm:grid-cols-6">
          {[
            { label: "WH Units", value: d.whUnits },
            { label: "PSO Units", value: d.psoUnits },
            { label: "SiH", value: d.sih },
            { label: "COW", value: d.cow },
            { label: "PO Pipeline", value: d.poPipeline },
            { label: "Stock Age", value: `${d.stockAgeDays}d` },
          ].map(({ label, value }) => (
            <div key={label}>
              <p className="text-[9px] font-semibold uppercase tracking-wider text-muted-foreground">
                {label}
              </p>
              <p className="mt-0.5 text-lg font-bold">{value}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-4 border-t pt-3 text-xs text-muted-foreground">
          <span>
            ↻ Sourceability <ScoreText v={d.sourceability} />
          </span>
          <span>
            $ Wt. Avg Cost{" "}
            <span className="font-semibold text-foreground">
              ${d.wtAvgCost.toFixed(2)}
            </span>
          </span>
        </div>
      </SectionCard>

      {/* COST DISTRIBUTION + TO COVER */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <SectionCard
          icon={<DollarSign className="h-3 w-3" />}
          title="Cost Distribution"
        >
          <div className="space-y-1.5">
            {d.costTiers.map((tier, i) => (
              <div key={i} className="flex justify-between text-xs">
                <span className="text-muted-foreground">
                  {tier.units} units
                </span>
                <span className="font-medium">${tier.cost.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard
          icon={<ShieldAlert className="h-3 w-3" />}
          title="To Cover"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-xs min-w-[360px]">
              <thead>
                <tr className="text-muted-foreground">
                  {["WH", "Bucket", "PSO", "SiH", "COW+Decode", "To Cover"].map(
                    (h) => (
                      <th
                        key={h}
                        className={`pb-2 font-medium ${
                          h === "To Cover"
                            ? "text-right text-red-500"
                            : "text-left"
                        }`}
                      >
                        {h}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {d.toCoverBuckets.map((row, i) => (
                  <tr key={i} className="border-t">
                    <td className="py-1.5 pr-2">{row.wh}</td>
                    <td className="py-1.5 pr-2">
                      <BucketBadge label={row.bucket} />
                    </td>
                    <td className="py-1.5 pr-2">{row.pso}</td>
                    <td className="py-1.5 pr-2">{row.sih}</td>
                    <td className="py-1.5 pr-2">{row.cowDecode}</td>
                    <td className="py-1.5 text-right font-bold text-red-500">
                      {row.toCover}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>
      </div>

      {/* WAREHOUSE BREAKDOWN */}
      <SectionCard
        icon={<Warehouse className="h-3 w-3" />}
        title="Warehouse Breakdown"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-xs min-w-[420px]">
            <thead>
              <tr className="text-left text-muted-foreground">
                {["Warehouse", "SiH", "COW", "Avg Days", "PSO"].map((h) => (
                  <th key={h} className="pb-2 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {d.whBreakdown.map((row, i) => (
                <tr key={i} className="border-t">
                  <td className="py-1.5 pr-4">{row.warehouse}</td>
                  <td className="py-1.5 pr-4">{row.sih}</td>
                  <td className="py-1.5 pr-4">{row.cow}</td>
                  <td className="py-1.5 pr-4">{row.avgDays}d</td>
                  <td className="py-1.5">{row.pso}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      {/* SUPPLIER + KEY CUSTOMERS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <SectionCard
          icon={<Truck className="h-3 w-3" />}
          title={`Supplier — ${d.supplierName}`}
        >
          <div className="grid grid-cols-2 gap-y-2 text-xs">
            <span className="text-muted-foreground">Reliability</span>
            <ReliabilityText v={d.reliability} />

            <span className="text-muted-foreground">Shipment Time</span>
            <span className="font-medium">{d.shipmentDays}d</span>

            <span className="text-muted-foreground">Materialization</span>
            <span className="font-medium text-emerald-600">
              {d.materialization}%
            </span>

            <span className="text-muted-foreground">Last Cost</span>
            <span className="font-medium">${d.lastCost.toFixed(2)}</span>

            <span className="col-span-2 mt-1 text-[9px] font-bold uppercase tracking-widest text-muted-foreground">
              SKU-Level
            </span>

            <span className="text-muted-foreground">Cost Δ</span>
            <span
              className={`font-medium ${
                d.skuCostDelta >= 0 ? "text-amber-500" : "text-emerald-600"
              }`}
            >
              {d.skuCostDelta >= 0 ? "+" : ""}
              {d.skuCostDelta}%
            </span>

            <span className="text-muted-foreground">Materialization</span>
            <span className="font-medium text-emerald-600">
              {d.skuMaterialization}%
            </span>

            <span className="text-muted-foreground">Pending PO</span>
            <span className="font-medium">
              {d.pendingPO > 0 ? `$${d.pendingPO.toLocaleString()}` : "—"}
            </span>

            <span className="text-muted-foreground">Origin</span>
            <span className="font-medium">{d.origin}</span>
          </div>
        </SectionCard>

        <SectionCard
          icon={<Users className="h-3 w-3" />}
          title={`Key Customers — ${item.sku}`}
        >
          <div className="space-y-2">
            {d.keyCustomers.map((c, i) => (
              <div
                key={i}
                className="flex items-center justify-between text-xs"
              >
                <span>{c.name}</span>
                <div className="flex items-center gap-3">
                  <span className="text-muted-foreground">
                    {c.qty.toLocaleString()} qty
                  </span>
                  <span className="font-semibold text-emerald-600">
                    ${c.value.toLocaleString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════════
   MAIN PAGE
═══════════════════════════════════════════════════════════════ */

const InventoryPage = () => {
  const [brandFilter, setBrandFilter] = useState("All Brands");
  const [sizeFilter, setSizeFilter] = useState("All Sizes");
  const [statusFilter, setStatusFilter] = useState("All Status");

  /* Filter logic */
  const filteredRows = SAMPLE_ROWS.filter((row) => {
    const matchBrand =
      brandFilter === "All Brands" ||
      (brandFilter === "Dior" && row.sku.startsWith("CD")) ||
      (brandFilter === "Hugo Boss" && row.sku.startsWith("HB")) ||
      (brandFilter === "Chanel" && row.sku.startsWith("GC"));

    const matchSize =
      sizeFilter === "All Sizes" || row.description.includes(sizeFilter);

    const matchStatus =
      statusFilter === "All Status" ||
      (statusFilter === "Alert" && row.sourceability < 80) ||
      (statusFilter === "Watch" &&
        row.sourceability >= 80 &&
        row.sourceability < 90) ||
      (statusFilter === "OK" && row.sourceability >= 90);

    return matchBrand && matchSize && matchStatus;
  });

  // Redux hooks for inventory stats and items with inventory need

  const dispatch = useAppDispatch();
  const { stats, statsLoading } = useAppSelector((state) => state.inventory);
  const {
    items: needItems,
    loading: needItemsLoading,
    error: needItemsError,
    count: needItemsCount,
  } = useAppSelector((state) => state.itemsWithInventoryNeed);
  const {
    items: toCoverItems,
    loading: toCoverLoading,
    error: toCoverError,
    meta: toCoverMeta,
  } = useAppSelector((state) => state.toCover);

  useEffect(() => {
    dispatch(fetchInventoryStats());
    dispatch(fetchItemsWithInventoryNeed());
    dispatch(fetchToCover());
  }, [dispatch]);

  // Fallback to 0 if stats not loaded
  const totalInv = stats?.total_inventory_quantity?.value ?? 0;
  const totalInvValue = stats?.total_inventory_value?.value ?? 0;
  const totalSih = stats?.total_stock_in_hand_quantity?.value ?? 0;
  const totalSihValue = stats?.total_stock_in_hand_value?.value ?? 0;
  const totalCow = stats?.cow_quantity?.value ?? 0;
  const totalCowValue = stats?.cow_value?.value ?? 0;
  const totalPso = stats?.total_pending_sale_order_quantity?.value ?? 0;
  const totalPsoValue = stats?.total_pending_sale_order_value?.value ?? 0;
  const totalPpo = stats?.total_pending_purchase_order_quantity?.value ?? 0;
  const totalPpoValue = stats?.total_pending_purchase_order_value?.value ?? 0;
  const totalNetInv = stats?.total_net_inventory_quantity?.value ?? 0;
  const totalNetInvValue = stats?.total_net_inventory_value?.value ?? 0;

  /* Columns */
  const columns: Column<InventoryRow>[] = [
    {
      key: "sku",
      label: "SKU",
      render: (i) => <span className="font-semibold">{i.sku}</span>,
    },
    { key: "description", label: "Description" },
    {
      key: "key",
      label: "Key",
      render: (i) => <KeyBadge k={i.key} />,
    },
    { key: "sih", label: "SiH", className: "text-right" },
    {
      key: "cow",
      label: "COW",
      className: "text-right",
      render: (i) => <span>{i.cow ?? "—"}</span>,
    },
    { key: "pso", label: "PSO", className: "text-right" },
    { key: "netInv", label: "Net Inv", className: "text-right" },
    { key: "age", label: "Age", className: "text-right" },
    {
      key: "sourceability",
      label: "Src.",
      className: "text-right",
      render: (i) => <ScoreText v={i.sourceability} />,
    },
    {
      key: "action",
      label: "Action",
      className: "text-center",
      render: () => (
        <button className="rounded p-1 hover:bg-muted">
          <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
        </button>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-background p-3 sm:p-5 text-foreground text-sm">
      {/* Header */}
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h1 className="text-lg font-semibold">Inventory Report</h1>
          <p className="text-xs text-muted-foreground">
            17 Feb 2026 · Dubai Office
          </p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-1.5 rounded-lg border bg-white px-3 py-1.5 text-xs font-medium shadow-sm hover:bg-muted">
            Generate Offer <ChevronDown className="h-3 w-3" />
          </button>
          <button className="flex items-center gap-1.5 rounded-lg border bg-white px-3 py-1.5 text-xs font-medium shadow-sm hover:bg-muted">
            ↓ Export
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <StatCard
          label="Total Inventory"
          value={totalInv.toLocaleString()}
          sub={`$${totalInvValue.toLocaleString()} value`}
        />
        <StatCard
          label="Stock in Hand"
          value={totalSih.toLocaleString()}
          sub={`$${totalSihValue.toLocaleString()} value`}
        />
        <StatCard
          label="Consignments (COW)"
          value={totalCow.toLocaleString()}
          sub={`$${totalCowValue.toLocaleString()} value`}
        />
        <StatCard
          label="Pending Sales Orders"
          value={totalPso.toLocaleString()}
          sub={`$${totalPsoValue.toLocaleString()} value`}
        />
        <StatCard
          label="Pending Purchase Orders"
          value={totalPpo.toLocaleString()}
          sub={`$${totalPpoValue.toLocaleString()} value`}
        />
        <StatCard
          label="Net Inventory"
          value={totalNetInv.toLocaleString()}
          sub={`$${totalNetInvValue.toLocaleString()} value`}
        />
      </div>

      {/* KEY ITEMS — NEED INVENTORY */}
      <div className="mb-5 rounded-2xl border border-red-200 bg-gradient-to-br from-red-50 to-white p-4 shadow-sm">
        {/* Header */}
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-100">
              <AlertTriangle className="h-4 w-4 text-red-600" />
            </div>
            <span className="text-sm font-semibold text-red-700 tracking-wide">
              Key Items — Need Inventory
            </span>
          </div>

          <div className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-600">
            {needItemsLoading ? "Loading..." : `${needItemsCount} at risk`}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-xl border border-gray-100">
          <table className="w-full text-sm">
            {/* Header */}
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wide">
              <tr>
                {[
                  "SKU",
                  "Description",
                  "SiH",
                  "COW",
                  "PSO",
                  "PPO",
                  "Net Inv",
                  "True Avail.",
                ].map((h) => (
                  <th
                    key={h}
                    className={`px-3 py-2 font-semibold ${
                      h === "Net Inv" ? "text-right text-red-500" : "text-left"
                    }`}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            {/* Body */}
            <tbody className="divide-y">
              {/* Loading */}
              {needItemsLoading && (
                <tr>
                  <td colSpan={8} className="py-4 text-center text-gray-500">
                    Loading inventory data...
                  </td>
                </tr>
              )}

              {/* Error */}
              {needItemsError && (
                <tr>
                  <td
                    colSpan={8}
                    className="py-4 text-center text-red-500 font-medium"
                  >
                    {needItemsError}
                  </td>
                </tr>
              )}

              {/* Empty */}
              {!needItemsLoading &&
                !needItemsError &&
                needItems.length === 0 && (
                  <tr>
                    <td colSpan={8} className="py-4 text-center text-gray-400">
                      ✅ No items at risk
                    </td>
                  </tr>
                )}

              {/* Data */}
              {needItems.map((item, idx) => (
                <tr key={item.sku + idx} className="hover:bg-red-50 transition">
                  <td className="px-3 py-2 font-semibold text-gray-800">
                    {item.sku}
                  </td>

                  <td className="px-3 py-2 text-gray-500 max-w-[200px] truncate">
                    {item.description}
                  </td>

                  <td className="px-3 py-2">{item.sih}</td>

                  <td className="px-3 py-2">
                    {item.cow === 0 ? "—" : item.cow}
                  </td>

                  <td className="px-3 py-2">{item.pso}</td>

                  <td className="px-3 py-2">
                    {item.ppo === 0 ? "—" : item.ppo}
                  </td>

                  {/* Net Inventory Highlight */}
                  <td className="px-3 py-2 text-right">
                    <span className="rounded-md bg-red-100 px-2 py-1 text-xs font-bold text-red-600">
                      {item.netInv}
                    </span>
                  </td>

                  {/* True Available */}
                  <td className="px-3 py-2 font-medium text-gray-700">
                    {item.netInv}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* TO COVER / BUY */}
      <div className="mb-5 rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-white p-4 shadow-sm">
        {/* Header */}
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100">
              <TrendingUp className="h-4 w-4 text-amber-600" />
            </div>
            <span className="text-sm font-semibold text-amber-700 tracking-wide">
              To Cover / Buy — SKU Breakdown
            </span>
          </div>

          <div className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
            {toCoverLoading ? "Loading..." : `${toCoverItems.length} items`}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-xl border border-gray-100">
          <table className="w-full text-sm">
            {/* Head */}
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wide">
              <tr>
                {[
                  "SKU",
                  "Description",
                  "Bucket",
                  "PSO",
                  "SiH",
                  "COW",
                  "To Cover",
                  "Pending SOs",
                ].map((h) => (
                  <th
                    key={h}
                    className={`px-3 py-2 font-semibold ${
                      h === "To Cover" ? "text-right text-red-500" : "text-left"
                    }`}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            {/* Body */}
            <tbody className="divide-y">
              {/* Loading */}
              {toCoverLoading && (
                <tr>
                  <td colSpan={8} className="py-4 text-center text-gray-500">
                    Loading data...
                  </td>
                </tr>
              )}

              {/* Error */}
              {toCoverError && (
                <tr>
                  <td
                    colSpan={8}
                    className="py-4 text-center text-red-500 font-medium"
                  >
                    {toCoverError}
                  </td>
                </tr>
              )}

              {/* Empty */}
              {!toCoverLoading &&
                !toCoverError &&
                toCoverItems.length === 0 && (
                  <tr>
                    <td colSpan={8} className="py-4 text-center text-gray-400">
                      No items to cover
                    </td>
                  </tr>
                )}

              {/* Data Rows */}
              {toCoverItems.map((row: any, i: number) => (
                <tr key={i} className="hover:bg-amber-50 transition">
                  <td className="px-3 py-2 font-semibold text-gray-800">
                    {row.sku || "—"}
                  </td>

                  <td className="px-3 py-2 text-gray-500 max-w-[200px] truncate">
                    {row.description || "—"}
                  </td>

                  {/* Bucket Badge */}
                  <td className="px-3 py-2">
                    <span className="rounded-md bg-amber-100 px-2 py-1 text-xs font-medium text-amber-700">
                      {row.bucket || "—"}
                    </span>
                  </td>

                  <td className="px-3 py-2">{row.pso ?? "—"}</td>
                  <td className="px-3 py-2">{row.sih ?? "—"}</td>
                  <td className="px-3 py-2">{row.cow ?? "—"}</td>

                  {/* To Cover Highlight */}
                  <td className="px-3 py-2 text-right">
                    <span className="rounded-md bg-red-100 px-2 py-1 text-xs font-bold text-red-600">
                      {row.to_cover ?? "—"}
                    </span>
                  </td>

                  {/* Pending SO */}
                  <td className="px-3 py-2 font-medium text-gray-700">
                    {row.pending_so || "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Filter className="h-4 w-4 text-muted-foreground" />

        <select
          value={brandFilter}
          onChange={(e) => setBrandFilter(e.target.value)}
          className="rounded-lg border bg-white px-2.5 py-1 text-xs"
        >
          {["All Brands", "Chanel", "Dior", "Hugo Boss"].map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>

        <select
          value={sizeFilter}
          onChange={(e) => setSizeFilter(e.target.value)}
          className="rounded-lg border bg-white px-2.5 py-1 text-xs"
        >
          {["All Sizes", "30ml", "50ml", "100ml"].map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border bg-white px-2.5 py-1 text-xs"
        >
          {["All Status", "Alert", "Watch", "OK"].map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>

        <span className="flex items-center gap-1 rounded-full border border-red-300 bg-red-50 px-2.5 py-0.5 text-[11px] font-semibold text-red-600">
          <AlertTriangle className="h-3 w-3" /> Critical: 5 SKUs &gt;60d
        </span>
        <span className="flex items-center gap-1 rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-600">
          <AlertTriangle className="h-3 w-3" /> Warning: 2 SKUs 31–60d
        </span>
      </div>

     <InventoryTable />
    </div>
  );
};

export default InventoryPage;
