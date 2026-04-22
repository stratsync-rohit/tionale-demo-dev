import React from "react";
import ExpandableTable from "../components/ExpandableTable";
import { AlertTriangle, Truck, PackageCheck, Users, Building2 } from "lucide-react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchBrands } from "../slices/brandSlice";
import { fetchPendingSalesOrders } from "../slices/pendingSalesOrdersSlice";
import { fetchCows } from "../slices/cowsSlice";
import { fetchConfirmedPOs } from "../slices/confirmedPOsSlice";
import { fetchKeyCustomers } from "../slices/keyCustomersApiSlice";
import { fetchKeySuppliers } from "../slices/keySuppliersApiSlice";
import type { RootState, AppDispatch } from "../store";

/* ---------------- TYPES ---------------- */

type SkuRow = {
  id: string;
  description: string;
  key: string;
  sih: number;
  trueAvail: number;
  pso: number | null;
  poPipeline: string | null;
  ageDays: number;
  ageLabel?: "SLOW" | "DEAD";
  status: "Watch" | "Alert";
};

type SosRow = {
  order: string;
  customer: string;
  sku: string;
  qty: number;
  expiry: string;
  bucket: string;
};

type CowRow = {
  sku: string;
  description: string;
  key: string;
  units: number;
  value: string;
  eta: string;
  wh: string;
};

type PoRow = {
  sku: string;
  description: string;
  key: string;
  units: number;
  value: string;
  wh: string;
};

type BrandTableRow = {
  id: string;
  name: string;
  reliability: string;
  skus: number;
  sih: number;
  cow: number;
  avail: number;
  ppo: string;
  cpo: string;
  score: string;
  skusTolear: SkuRow[];
  pendingSos: SosRow[];
  cowDetails: CowRow[];
  confirmedPos: PoRow[];
  keyCustomers: string[];
  keySuppliers: string[];
};

/* ---------------- HELPERS ---------------- */

const KeyBadge = ({ k }: { k: string }) => (
  <span
    className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${k === "M" ? "bg-amber-100 text-amber-700" : "bg-blue-100 text-blue-700"
      }`}
  >
    {k}
  </span>
);

const SectionTitle = ({
  icon,
  children,
  className = "text-muted-foreground",
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) => (
  <h3
    className={`mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider ${className}`}
  >
    {icon}
    {children}
  </h3>
);

/* ---------------- PAGE ---------------- */

const BrandPage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { data, loading, error } = useSelector((state: RootState) => state.brands);
  const pendingSalesOrdersState = useSelector((state: RootState) => state.pendingSalesOrders);
  const cowsState = useSelector((state: RootState) => state.cows);
  const confirmedPOsState = useSelector((state: RootState) => state.confirmedPOs);
  const keyCustomersApiState = useSelector((state: RootState) => state.keyCustomersApi);
  const keySuppliersApiState = useSelector((state: RootState) => state.keySuppliersApi);
  const [expandedBrand, setExpandedBrand] = React.useState<string | null>(null);
  const [expandedRow, setExpandedRow] = React.useState<number | null>(null);

  useEffect(() => {
    dispatch(fetchBrands());
  }, [dispatch]);

  // Helper to get pending sales orders for a brand
  const getPendingSos = (brand: string) => {
    if (pendingSalesOrdersState.data.length > 0 && expandedBrand === brand) {
      return pendingSalesOrdersState.data.map((order) => ({
        order: order.so_no.value,
        customer: order.customer_code.value,
        sku: order.sku.value,
        qty: order.quantity.value,
        expiry: order.expiry_date.value,
        bucket: order.expiration_bucket.value,
      }));
    }
    return [];
  };

  // Helper to get COWs for a brand
  const getCowDetails = (brand: string) => {
    if (cowsState.data.length > 0 && expandedBrand === brand) {
      return cowsState.data.map((cow) => ({
        sku: cow.sku.value,
        description: cow.description.value,
        key: cow.keyness.value,
        units: cow.quantity.value,
        value: `$${Number(cow.total_value.value).toLocaleString()}`,
        eta: cow.arrival_date.value,
        wh: cow.warehouse.value,
      }));
    }
    return [];
  };

  
  const getConfirmedPos = (brand: string) => {
    if (confirmedPOsState.data.length > 0 && expandedBrand === brand) {
      return confirmedPOsState.data.map((po) => ({
        sku: po.sku.value,
        description: po.description.value,
        key: po.keyness.value,
        units: po.confirmed_quantity.value,
        value: `$${Number(po.total_confirmed_value.value).toLocaleString()}`,
        wh: po.supplier_code.value,
      }));
    }
    return [];
  };

  const getKeyCustomers = (brand: string) => {
    if (keyCustomersApiState.data.length > 0 && expandedBrand === brand) {
      return keyCustomersApiState.data.map((c) => c.customer_code.value);
    }
    return [];
  };

  const getKeySuppliers = (brand: string) => {
    if (keySuppliersApiState.data.length > 0 && expandedBrand === brand) {
      return keySuppliersApiState.data.map((s) => s.supplier_code.value);
    }
    return [];
  };

  const tableData: BrandTableRow[] = (data || []).map((item, idx) => {
    const brandName = item.brand_name?.value != null ? String(item.brand_name.value) : "-";
    return {
      id: String(idx),
      name: brandName,
      reliability: item.reliability?.value != null ? String(item.reliability.value) : "-",
      skus: Number(item.key_sku_count?.value ?? 0),
      sih: Number(item.stock_in_hand_quantity?.value ?? 0),
      cow: Number(item.cow_quantity?.value ?? 0),
      avail: Number(item.true_available_inventory?.value ?? 0),
      ppo: item.pending_purchase_value?.value != null
        ? `$${Number(item.pending_purchase_value.value).toLocaleString()}`
        : "-",
      cpo: item.confirmed_purchase_value?.value != null
        ? `$${Number(item.confirmed_purchase_value.value).toLocaleString()}`
        : "-",
      score: item.item_materialization_score?.value != null
        ? `${item.item_materialization_score.value}%`
        : "-",
      skusTolear: item.skus_to_clear ?? [],
      pendingSos: expandedBrand === brandName ? getPendingSos(brandName) : [],
      cowDetails: expandedBrand === brandName ? getCowDetails(brandName) : [],
      confirmedPos: expandedBrand === brandName ? getConfirmedPos(brandName) : [],
      keyCustomers: expandedBrand === brandName ? getKeyCustomers(brandName) : [],
      keySuppliers: expandedBrand === brandName ? getKeySuppliers(brandName) : [],
    };
  });

  return (
    <div className="min-h-screen p-3 sm:p-4 bg-background text-foreground text-sm">
      <h1 className="mb-3 text-lg sm:text-xl font-semibold">Brand Report</h1>
      {loading && <div>Loading...</div>}
      {error && <div className="text-red-500">Error: {error}</div>}
      <div className="w-full overflow-x-auto rounded-lg border">
        <ExpandableTable
          data={tableData}
          getRowId={(i) => i.id}
          columns={[
            { key: "name", label: "Brand" },
            {
              key: "reliability",
              label: "Reliability",
              render: (i) => (
                <span className="rounded-full px-1.5 py-0.5 text-[10px] bg-success/20 text-success">
                  {i.reliability}
                </span>
              ),
            },
            { key: "skus", label: "SKUs", className: "text-right" },
            { key: "sih", label: "SiH", className: "text-right" },
            { key: "cow", label: "COW", className: "text-right" },
            { key: "avail", label: "Avail", className: "text-right" },
            { key: "ppo", label: "PPO", className: "text-right" },
            { key: "cpo", label: "CPO", className: "text-right" },
            {
              key: "score",
              label: "Score",
              className: "text-right",
              render: (i) => (
                <span className="font-semibold text-success text-xs">{i.score}</span>
              ),
            },
          ]}
          onRowExpand={async (item) => {
            setExpandedBrand(item.name);
            if (item.name && item.name !== expandedBrand) {
              dispatch(fetchPendingSalesOrders(item.name));
              dispatch(fetchCows(item.name));
              dispatch(fetchConfirmedPOs(item.name));
              dispatch(fetchKeyCustomers(item.name));
              dispatch(fetchKeySuppliers(item.name));
            }
          }}
          renderExpanded={(item) => (
            <div className="space-y-4 p-2">

              {/* SKUs TO CLEAR */}
              <div>
                <SectionTitle icon={<svg className="h-3 w-3" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 4h12M2 8h12M2 12h12" /></svg>}>
                  SKUs to Clear ({item.skusTolear.length})
                </SectionTitle>
                <div className="overflow-x-auto rounded-lg border">
                  <table className="w-full text-xs min-w-[720px]">
                    <thead className="bg-muted text-muted-foreground">
                      <tr>
                        <th className="px-3 py-2 text-left font-medium">SKU</th>
                        <th className="px-3 py-2 text-left font-medium">Description</th>
                        <th className="px-3 py-2 text-left font-medium">Key</th>
                        <th className="px-3 py-2 text-right font-medium">SiH</th>
                        <th className="px-3 py-2 text-right font-medium">True Avail.</th>
                        <th className="px-3 py-2 text-right font-medium">PSO</th>
                        <th className="px-3 py-2 text-right font-medium">PO Pipeline</th>
                        <th className="px-3 py-2 text-right font-medium">Age</th>
                        <th className="px-3 py-2 text-right font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {item.skusTolear.length === 0 ? (
                        <tr>
                          <td colSpan={9} className="px-3 py-3 text-center text-muted-foreground">
                            No SKUs to clear
                          </td>
                        </tr>
                      ) : (
                        item.skusTolear.map((sku) => (
                          <tr key={sku.id} className="border-t">
                            <td className="px-3 py-2 font-semibold">{sku.id}</td>
                            <td className="px-3 py-2 text-muted-foreground">{sku.description}</td>
                            <td className="px-3 py-2"><KeyBadge k={sku.key} /></td>
                            <td className="px-3 py-2 text-right">{sku.sih}</td>
                            <td className="px-3 py-2 text-right">{sku.trueAvail}</td>
                            <td className="px-3 py-2 text-right">{sku.pso ?? "—"}</td>
                            <td className={`px-3 py-2 text-right ${!sku.poPipeline || sku.poPipeline === "None" ? "text-destructive" : ""}`}>
                              {sku.poPipeline ?? "None"}
                            </td>
                            <td className={`px-3 py-2 text-right font-medium ${sku.ageLabel === "DEAD" ? "text-destructive" :
                                sku.ageDays > 100 ? "text-destructive" :
                                  sku.ageDays > 60 ? "text-amber-600" : ""
                              }`}>
                              {sku.ageDays}d
                              {sku.ageLabel && (
                                <span className="ml-1 text-[9px] font-bold">{sku.ageLabel}</span>
                              )}
                            </td>
                            <td className="px-3 py-2 text-right">
                              <span className={`flex items-center justify-end gap-1 text-[11px] font-medium ${sku.status === "Alert" ? "text-destructive" : "text-amber-600"
                                }`}>
                                <span className={`h-1.5 w-1.5 rounded-full ${sku.status === "Alert" ? "bg-destructive" : "bg-amber-500"
                                  }`} />
                                {sku.status}
                              </span>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* PENDING SOS */}
              <div>
                <SectionTitle icon={<AlertTriangle className="h-3 w-3" />} className="text-amber-600">
                  Pending SOS — 0–30 Days
                </SectionTitle>
                <div className="overflow-x-auto rounded-lg border">
                  <table className="w-full text-xs min-w-[560px]">
                    <thead className="bg-muted text-muted-foreground">
                      <tr>
                        <th className="px-3 py-2 text-left font-medium">Order</th>
                        <th className="px-3 py-2 text-left font-medium">Customer</th>
                        <th className="px-3 py-2 text-left font-medium">SKU</th>
                        <th className="px-3 py-2 text-right font-medium">Qty</th>
                        <th className="px-3 py-2 text-right font-medium">Expiry</th>
                        <th className="px-3 py-2 text-right font-medium">Bucket</th>
                      </tr>
                    </thead>
                    <tbody>
                      {item.pendingSos.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="px-3 py-3 text-center text-muted-foreground">
                            No pending SOS
                          </td>
                        </tr>
                      ) : (
                        item.pendingSos.map((sos, i) => (
                          <tr key={i} className="border-t">
                            <td className="px-3 py-2 font-semibold">{sos.order}</td>
                            <td className="px-3 py-2">{sos.customer}</td>
                            <td className="px-3 py-2">{sos.sku}</td>
                            <td className="px-3 py-2 text-right">{sos.qty}</td>
                            <td className="px-3 py-2 text-right">{sos.expiry}</td>
                            <td className="px-3 py-2 text-right">
                              <span className="rounded-full bg-destructive/10 px-2 py-0.5 text-[10px] font-semibold text-destructive">
                                {sos.bucket}
                              </span>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* COW DETAILS */}
              <div>
  <SectionTitle icon={<Truck className="h-3 w-3" />}>
    COW Details
  </SectionTitle>

  <div className="overflow-x-auto rounded-lg border max-h-[260px]">
    <table className="w-full text-[11px] table-fixed min-w-[580px]">

      {/* Header */}
      <thead className="bg-gray-50 text-gray-500 sticky top-0 z-10">
        <tr>
          <th className="px-2.5 py-1.5 text-left font-medium w-[90px]">SKU</th>
          <th className="px-2.5 py-1.5 text-left font-medium w-[180px]">Description</th>
          <th className="px-2.5 py-1.5 text-left font-medium w-[80px]">Key</th>
          <th className="px-2.5 py-1.5 text-right font-medium w-[70px]">Units</th>
          <th className="px-2.5 py-1.5 text-right font-medium w-[90px]">Value</th>
          <th className="px-2.5 py-1.5 text-right font-medium w-[90px]">ETA</th>
          <th className="px-2.5 py-1.5 text-right font-medium w-[60px]">WH</th>
        </tr>
      </thead>

      <tbody>
        {item.cowDetails.length === 0 ? (
          <tr>
            <td colSpan={7} className="px-3 py-3 text-center text-gray-400">
              No COW details
            </td>
          </tr>
        ) : (
          item.cowDetails.map((cow, i) => (
            <tr key={i} className="border-t hover:bg-gray-50 transition-colors">

              {/* SKU */}
              <td className="px-2.5 py-1.5 font-medium text-gray-800 whitespace-nowrap">
                {cow.sku}
              </td>

              {/* Description (truncate only) */}
              <td className="px-2.5 py-1.5 text-gray-600 truncate max-w-[180px]">
                {cow.description}
              </td>

              {/* Key */}
              <td className="px-2.5 py-1.5">
                <KeyBadge k={cow.key} />
              </td>

              {/* Units */}
              <td className="px-2.5 py-1.5 text-right tabular-nums text-gray-800">
                {cow.units}
              </td>

              {/* Value */}
              <td className="px-2.5 py-1.5 text-right tabular-nums text-gray-700">
                {cow.value}
              </td>

              {/* ETA */}
              <td className="px-2.5 py-1.5 text-right text-gray-800 whitespace-nowrap">
                {cow.eta}
              </td>

              {/* WH */}
              <td className="px-2.5 py-1.5 text-right text-gray-600">
                {cow.wh}
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  </div>
</div>

              {/* CONFIRMED POs */}
              <div>
                <SectionTitle icon={<PackageCheck className="h-3 w-3" />}>
                  Confirmed POs ({item.confirmedPos.length})
                </SectionTitle>
                <div className="overflow-x-auto rounded-lg border">
                  <table className="w-full text-xs min-w-[500px]">
                    <thead className="bg-muted text-muted-foreground">
                      <tr>
                        <th className="px-3 py-2 text-left font-medium">SKU</th>
                        <th className="px-3 py-2 text-left font-medium">Description</th>
                        <th className="px-3 py-2 text-left font-medium">Key</th>
                        <th className="px-3 py-2 text-right font-medium">Units</th>
                        <th className="px-3 py-2 text-right font-medium">Value</th>
                        <th className="px-3 py-2 text-right font-medium">WH</th>
                      </tr>
                    </thead>
                    <tbody>
                      {item.confirmedPos.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="px-3 py-3 text-center text-muted-foreground">
                            No confirmed POs
                          </td>
                        </tr>
                      ) : (
                        item.confirmedPos.map((po, i) => (
                          <tr key={i} className="border-t">
                            <td className="px-3 py-2 font-semibold">{po.sku}</td>
                            <td className="px-3 py-2 text-muted-foreground">{po.description}</td>
                            <td className="px-3 py-2"><KeyBadge k={po.key} /></td>
                            <td className="px-3 py-2 text-right">{po.units}</td>
                            <td className="px-3 py-2 text-right">{po.value}</td>
                            <td className="px-3 py-2 text-right">{po.wh}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

             {/* KEY CUSTOMERS + KEY SUPPLIERS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-lg border p-3">
                  <SectionTitle icon={<Users className="h-3 w-3" />}>
                    Key Customers
                  </SectionTitle>
                  <div className="flex flex-wrap gap-1.5">
                    {item.keyCustomers.length === 0 ? (
                      <span className="text-xs text-muted-foreground">—</span>
                    ) : (
                      item.keyCustomers.map((c) => (
                        <span key={c} className="rounded-full border px-2.5 py-0.5 text-[11px]">{c}</span>
                      ))
                    )}
                  </div>
                </div>
                <div className="rounded-lg border p-3">
                  <SectionTitle icon={<Building2 className="h-3 w-3" />}>
                    Key Suppliers
                  </SectionTitle>
                  <div className="flex flex-wrap gap-1.5">
                    {item.keySuppliers.length === 0 ? (
                      <span className="text-xs text-muted-foreground">—</span>
                    ) : (
                      item.keySuppliers.map((s) => (
                        <span key={s} className="rounded-full border px-2.5 py-0.5 text-[11px]">{s}</span>
                      ))
                    )}
                  </div>
                </div>
              </div>

            </div>
          )}
        />
      </div>
    </div>
  );
};

export default BrandPage;