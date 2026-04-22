import ExpandableTable from "../components/ExpandableTable";
import { Button } from "../components/ui/button";
import {
  ShieldCheck,
  Tags,
  AlertTriangle,
  Truck,
  PackageCheck,
  History,
  Download,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchSuppliers, selectSupplier } from "../slices/supplierSlice";
import { RootState } from "../store";
import { fetchSupplierKeyBrands, fetchSupplierExpiringPos, fetchSupplierCows, fetchSupplierPurchaseHistory } from "../api/api";

const SupplierPage = () => {
  const dispatch = useDispatch();
  const { list: suppliers, loading } = useSelector((state: RootState) => state.suppliers);

  useEffect(() => {
    dispatch(fetchSuppliers() as any);
  }, [dispatch]);

  // Map API data to table format
  const tableData = suppliers.map((item: any, idx: number) => {
    return {
      id: String(idx + 1),
      name: item.supplier?.value ?? "-",
      reliability: item.reliability?.value ?? null,
      keyItems: item.key_items?.value ?? null,
      ppo: item.total_pending_value?.value != null ? `$${item.total_pending_value.value.toLocaleString()}` : null,
      cpo: item.total_ordered_value?.value != null ? `$${item.total_ordered_value.value.toLocaleString()}` : null,
      cow: item.total_consignment_on_way_value?.value != null ? `$${item.total_consignment_on_way_value.value.toLocaleString()}` : null,
      score: item.item_materialization_score?.value != null ? `${item.item_materialization_score.value}%` : null,
      ship: item.shipment_time?.value ?? null,
    };
  });

  // Filter out columns with all null values
  const columns = [
    { key: "name", label: "Supplier" },
    {
      key: "reliability",
      label: "Reliability",
      render: (item: any) =>
        item.reliability && (
          <span className="rounded-full px-1.5 py-0.5 text-[10px] bg-success/20 text-success">
            {item.reliability}
          </span>
        ),
    },
    {
      key: "keyItems",
      label: "Key Items",
      render: (item: any) =>
        item.keyItems && (
          <span className="rounded-full px-1.5 py-0.5 text-[10px] bg-success/20 text-success">
            {item.keyItems}
          </span>
        ),
    },
    { key: "ppo", label: "PPO" },
    { key: "cpo", label: "CPO" },
    { key: "cow", label: "COW" },
    {
      key: "score",
      label: "Score",
      render: (item: any) =>
        item.score && (
          <span className="font-semibold text-success text-xs">{item.score}</span>
        ),
    },
    { key: "ship", label: "Ship" },
  ].filter(
    (col) => tableData.some((row: any) => row[col.key] !== null && row[col.key] !== undefined)
  );

  // Hide rows with all nulls (shouldn't happen, but safe)
  const filteredData = tableData.filter((row: any) =>
    columns.some((col) => row[col.key] !== null && row[col.key] !== undefined)
  );


  // State for key brands data and loading
  const [keyBrands, setKeyBrands] = useState<any[]>([]);
  const [brandsLoading, setBrandsLoading] = useState(false);
  const [expiringPos, setExpiringPos] = useState<any[]>([]);
  const [expiringLoading, setExpiringLoading] = useState(false);
  const [cows, setCows] = useState<any[]>([]);
  const [cowsLoading, setCowsLoading] = useState(false);
  const [purchaseHistory, setPurchaseHistory] = useState<any[]>([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [expandedSupplierId, setExpandedSupplierId] = useState<string | null>(null);

  // Row expand handler: fetch key brands for selected supplier
  const handleRowExpand = async (item: any) => {
    dispatch(selectSupplier(item));
    setExpandedSupplierId(item.name); // assuming 'name' is unique supplier id, adjust if needed
    setBrandsLoading(true);
    setKeyBrands([]);
    setExpiringLoading(true);
    setExpiringPos([]);
    setCowsLoading(true);
    setCows([]);
    setHistoryLoading(true);
    setPurchaseHistory([]);
    try {
      // Find the supplier object to get its real ID (not just display name)
      const supplierObj = suppliers.find((s: any) => (s.supplier?.value ?? "-") === item.name);
      const supplierId = supplierObj?.supplier_id?.value || supplierObj?.id || item.name;
      // Fetch key brands
      const brands = await fetchSupplierKeyBrands(supplierId);
      setKeyBrands(brands);
      // Fetch expiring POS
      const expiring = await fetchSupplierExpiringPos(supplierId);
      setExpiringPos(expiring);
      // Fetch COWs
      const cowsData = await fetchSupplierCows(supplierId);
      setCows(cowsData);
      // Fetch purchase history
      const historyData = await fetchSupplierPurchaseHistory(supplierId);
      setPurchaseHistory(historyData);
    } catch (e) {
      setKeyBrands([]);
      setExpiringPos([]);
      setCows([]);
      setPurchaseHistory([]);
    } finally {
      setBrandsLoading(false);
      setExpiringLoading(false);
      setCowsLoading(false);
      setHistoryLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground p-3 sm:p-4 text-sm">
      {/* HEADER */}
      <div className="mb-3 flex items-center justify-between gap-2">
        <h1 className="text-lg sm:text-xl font-semibold flex items-center gap-2">
          <Truck className="h-5 w-5 text-muted-foreground" />
          Supplier Report
        </h1>
        <Button type="button" variant="outline" size="sm" className="text-xs">
          <Download className="h-3.5 w-3.5" />
          Export
        </Button>
      </div>
      {/* TABLE WRAPPER (RESPONSIVE) */}
      <div className="w-full overflow-x-auto rounded-lg border">
        {loading ? (
          <div className="p-4 text-center">Loading...</div>
        ) : (
          <ExpandableTable
            data={filteredData}
            getRowId={(i) => i.id}
            columns={columns}
            onRowExpand={handleRowExpand}
            renderExpanded={(item) => (
              <div className="space-y-4">
                {/* RELIABILITY */}

                {/* KEY BRANDS (dynamic) */}
                <div>
                  <h3 className="mb-1 flex items-center gap-1.5 text-xs font-semibold">
                    <Tags className="h-3.5 w-3.5" />
                    KEY BRANDS
                  </h3>
                  <div className="overflow-x-auto rounded-lg border">
                    {brandsLoading && expandedSupplierId === item.name ? (
                      <div className="p-4 text-center">Loading...</div>
                    ) : keyBrands.length > 0 && expandedSupplierId === item.name ? (
                      <table className="w-full text-xs min-w-[500px]">
                        <thead className="bg-muted text-muted-foreground">
                          <tr>
                            <th className="px-2 py-2 text-left font-medium">Brand</th>
                            <th className="px-2 py-2 text-center font-medium">Reliability</th>
                            {/* <th className="px-2 py-2 text-center font-medium">Key Items</th> */}
                            <th className="px-2 py-2 text-right font-medium">PPO</th>
                            <th className="px-2 py-2 text-right font-medium">CPO</th>
                            <th className="px-2 py-2 text-right font-medium">COW</th>
                            <th className="px-2 py-2 text-right font-medium">Mat Score</th>
                            {/* <th className="px-2 py-2 text-right font-medium">Ship Time</th> */}
                          </tr>
                        </thead>
                        <tbody>
                          {keyBrands.map((brand, idx) => (
                            <tr className="border-t" key={idx}>
                              <td className="px-2 py-2 text-left">{brand.brand_name?.value ?? '-'}</td>
                              <td className="px-2 py-2 text-center">{brand.reliability?.value ?? '-'}</td>
                              {/* <td className="px-2 py-2 text-center">{brand.key_items?.value ?? '-'}</td> */}
                              <td className="px-2 py-2 text-right">{brand.total_pending_value?.value != null ? `$${brand.total_pending_value.value.toLocaleString()}` : '-'}</td>
                              <td className="px-2 py-2 text-right">{brand.total_ordered_value?.value != null ? `$${brand.total_ordered_value.value.toLocaleString()}` : '-'}</td>
                              <td className="px-2 py-2 text-right">{brand.total_consignment_on_way_value?.value != null ? `$${brand.total_consignment_on_way_value.value.toLocaleString()}` : '-'}</td>
                              <td className="px-2 py-2 text-right font-semibold text-success">{brand.item_materialization_score?.value ?? '-'}</td>
                              {/* <td className="px-2 py-2 text-right">{brand.shipment_time?.value}</td> */}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    ) : (
                      <div className="p-4 text-center text-muted-foreground">No key brands found.</div>
                    )}
                  </div>
                </div>
                {/* EXPIRING POS (dynamic) */}
                <div className="rounded-lg border p-3 bg-destructive/10 border-destructive/30">
                  <h3 className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-destructive">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    EXPIRING POS
                  </h3>
                  <div className="overflow-x-auto">
                    {expiringLoading && expandedSupplierId === item.name ? (
                      <div className="p-4 text-center">Loading...</div>
                    ) : expiringPos.length > 0 && expandedSupplierId === item.name ? (
                      <table className="w-full text-xs min-w-[400px]">
                        <thead className="text-muted-foreground">
                          <tr>
                            <th className="px-2 py-2 text-left font-medium">SKU</th>
                            <th className="px-2 py-2 text-left font-medium">Desc</th>
                            <th className="px-2 py-2 text-right font-medium">Units</th>
                            <th className="px-2 py-2 text-right font-medium">Value</th>
                            <th className="px-2 py-2 text-right font-medium">Confirmed</th>
                            <th className="px-2 py-2 text-right font-medium">Expected</th>
                          </tr>
                        </thead>
                        <tbody>
                          {expiringPos.map((pos, idx) => (
                            <tr className="border-t border-destructive/20" key={idx}>
                              <td className="px-2 py-2 text-left">{pos.sku?.value ?? '-'}</td>
                              <td className="px-2 py-2 text-left">{pos.description?.value ?? '-'}</td>
                              <td className="px-2 py-2 text-right">{pos.pending_quantity?.value ?? '-'}</td>
                              <td className="px-2 py-2 text-right">{pos.total_pending_value?.value != null ? `$${pos.total_pending_value.value.toLocaleString()}` : '-'}</td>
                              <td className="px-2 py-2 text-right">{pos.order_date?.value ? new Date(pos.order_date.value).toLocaleDateString() : '-'}</td>
                              <td className="px-2 py-2 text-right text-destructive">{pos.expiry_date?.value ? new Date(pos.expiry_date.value).toLocaleDateString() : '-'}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    ) : (
                      <div className="p-4 text-center text-muted-foreground">No expiring POS found.</div>
                    )}
                  </div>
                </div>
                {/* COWS (dynamic) */}
                <div>
                  <div className="rounded-lg border p-3 text-xs">
                    <h3 className="mb-1 flex items-center gap-1.5 font-semibold">
                      <Truck className="h-3.5 w-3.5" />
                      COW
                    </h3>
                    <div className="overflow-x-auto">
                      {cowsLoading && expandedSupplierId === item.name ? (
                        <div className="p-2 text-center">Loading...</div>
                      ) : cows.length > 0 && expandedSupplierId === item.name ? (
                        <table className="w-full text-xs min-w-[350px]">
                          <thead className="text-muted-foreground">
                            <tr>
                              <th className="px-2 py-1 text-left font-medium">SKU</th>
                              <th className="px-2 py-1 text-left font-medium">Desc</th>
                              <th className="px-2 py-1 text-right font-medium">Units</th>
                              <th className="px-2 py-1 text-right font-medium">Value</th>
                              <th className="px-2 py-1 text-right font-medium">ETA</th>
                            </tr>
                          </thead>
                          <tbody>
                            {cows.map((cow, idx) => (
                              <tr className="border-t" key={idx}>
                                <td className="px-2 py-1 text-left">{cow.sku?.value ?? '-'}</td>
                                <td className="px-2 py-1 text-left">{cow.description?.value ?? '-'}</td>
                                <td className="px-2 py-1 text-right">{cow.quantity?.value ?? '-'}</td>
                                <td className="px-2 py-1 text-right">{cow.total_value?.value != null ? `$${cow.total_value.value.toLocaleString()}` : '-'}</td>
                                <td className="px-2 py-1 text-right">{cow.arrival_date?.value ? new Date(cow.arrival_date.value).toLocaleDateString() : '-'}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      ) : (
                        <div className="p-2 text-center text-muted-foreground">No COWs found.</div>
                      )}
                    </div>
                  </div>
                  {/* <div className="rounded-lg border p-3 text-xs">
                    <h3 className="mb-1 flex items-center gap-1.5 font-semibold">
                      <PackageCheck className="h-3.5 w-3.5" />
                      CONFIRMED
                    </h3>
                    -
                  </div> */}
                </div>
                {/* HISTORY (dynamic) */}
                <div>
                  <h3 className="mb-1 flex items-center gap-1.5 text-xs font-semibold">
                    <History className="h-3.5 w-3.5" />
                    HISTORY
                  </h3>
                  <div className="overflow-x-auto rounded-lg border">
                    {historyLoading && expandedSupplierId === item.name ? (
                      <div className="p-4 text-center">Loading...</div>
                    ) : purchaseHistory.length > 0 && expandedSupplierId === item.name ? (
                      <table className="w-full text-xs min-w-[400px]">
                        <thead className="text-muted-foreground">
                          <tr>
                            <th className="px-2 py-2 text-left font-medium">Brand</th>
                            <th className="px-2 py-2 text-left font-medium">Quarter</th>
                            <th className="px-2 py-2 text-right font-medium">Volume</th>
                            <th className="px-2 py-2 text-right font-medium">Value</th>
                            <th className="px-2 py-2 text-right font-medium">Avg Cost</th>
                          </tr>
                        </thead>
                        <tbody>
                          {purchaseHistory.map((row, idx) => (
                            <tr className="border-t" key={idx}>
                              <td className="px-2 py-2 text-left">{row.brand_name?.value ?? '-'}</td>
                              <td className="px-2 py-2 text-left">{row.order_quarter?.value ? new Date(row.order_quarter.value).toLocaleDateString(undefined, { year: 'numeric', month: 'short' }) : '-'}</td>
                              <td className="px-2 py-2 text-right">{row.quantity?.value ?? '-'}</td>
                              <td className="px-2 py-2 text-right">{row.total_value?.value != null ? `$${row.total_value.value.toLocaleString()}` : '-'}</td>
                              <td className="px-2 py-2 text-right">{row.average_cost?.value != null ? `$${row.average_cost.value.toLocaleString()}` : '-'}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    ) : (
                      <div className="p-4 text-center text-muted-foreground">No purchase history found.</div>
                    )}
                  </div>
                </div>
              </div>
            )}
          />
        )}
      </div>
    </div>
  );
};

export default SupplierPage;