import ExpandableTable from "../components/ExpandableTable";
import { Button } from "../components/ui/button";
import {
  Tags,
  AlertTriangle,
  TrendingUp,
  Package,
  Clock3,
  ShoppingCart,
  Users,
  Download,
} from "lucide-react";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../store";

import { fetchCustomers } from "../slices/customersSlice";
import { fetchKeyBrands } from "../slices/keyBrandsSlice";
import { fetchKeySkus } from "../slices/keySkusSlice";
import { fetchCustomerExpiringSO } from "../slices/customerExpiringSalesOrdersSlice";

const CustomerPage = () => {
  // Handler to refresh key brands for the expanded customer
  const handleRefreshKeyBrands = () => {
    if (expandedCustomer) {
      dispatch(fetchKeyBrands(expandedCustomer));
    }
  };
  const dispatch = useDispatch<AppDispatch>();
  const { data, loading, error } = useSelector(
    (state: RootState) => state.customers,
  );
  const keyBrandsState = useSelector((state: RootState) => state.keyBrands);
  const keySkusState = useSelector((state: RootState) => state.keySkus);
  const expiringSOState = useSelector(
    (state: RootState) => state.customerExpiringSalesOrders,
  );

  const [expandedCustomer, setExpandedCustomer] = React.useState<string | null>(
    null,
  );

  useEffect(() => {
    dispatch(fetchCustomers());
  }, [dispatch]);

  useEffect(() => {
    if (expandedCustomer) {
      dispatch(fetchKeyBrands(expandedCustomer));
      dispatch(fetchKeySkus(expandedCustomer));
      dispatch(fetchCustomerExpiringSO(expandedCustomer));
    }
  }, [expandedCustomer, dispatch]);

  return (
    <div className="customer-report-page">
      {/* HEADER */}
      <div className="customer-report-header">
        <h1 className="customer-report-title">
          <Users className="h-5 w-5 text-muted-foreground" />
          Customer Report
        </h1>

        <Button type="button" variant="outline" size="sm" className="text-xs">
          <Download className="h-3.5 w-3.5" />
          Export
        </Button>
      </div>

      {/* TABLE */}
      <ExpandableTable
        data={data}
        getRowId={(i: any) => i.name} // ✅ safe id
        columns={[
          { key: "name", label: "Customer" },
          { key: "q3", label: "3M", className: "customer-report-col-right" },
          { key: "q6", label: "6M", className: "customer-report-col-right" },
          { key: "ytd", label: "YTD", className: "customer-report-col-right" },
          {
            key: "pending",
            label: "Pending",
            className: "customer-report-col-right",
          },
          {
            key: "blocker",
            label: "Block",
            className: "customer-report-col-right",
          },
        ]}
        onRowExpand={(item: any) =>
          setExpandedCustomer((prev) => (prev === item.name ? null : item.name))
        }
        // expandedRowId removed: handled internally by ExpandableTable
        renderExpanded={(item: any) => (
          <div className="customer-report-expand-wrap">
            {/* KEY BRANDS */}
            <div>
              <h3 className="customer-report-section-title">
                <Tags className="h-3.5 w-3.5" />
                KEY BRANDS
              </h3>

              <div className="customer-report-brand-grid">
                {keyBrandsState.loading && (
                  <div className="customer-report-loader">
                    <div className="spinner"></div>
                    <p>Loading brands...</p>
                  </div>
                )}

                {keyBrandsState.error && (
                  <div className="text-red-500">{keyBrandsState.error}</div>
                )}

                {Array.isArray(keyBrandsState.data) &&
                  keyBrandsState.data.length > 0
                  ? keyBrandsState.data.map((brand, idx) => (
                    <div
                      key={brand.brand_name.value + idx}
                      className="customer-report-brand-card"
                    >
                      <h4 className="customer-report-brand-title">
                        {brand.brand_name.value}
                      </h4>

                      <p>
                        {brand.ordered_quantity_last_3_months.title}:{" "}
                        {brand.ordered_quantity_last_3_months.value}
                      </p>

                      <p>
                        {brand.ordered_quantity_last_6_months.title}:{" "}
                        {brand.ordered_quantity_last_6_months.value}
                      </p>

                      <p className="customer-report-brand-warning">
                        {brand.pending_ordered_quantity.title}:{" "}
                        {brand.pending_ordered_quantity.value}
                      </p>
                    </div>
                  ))
                  : (
                    <div className="customer-report-empty">
                      {keyBrandsState.loading ? (
                        <div className="customer-report-loader">
                          <div className="spinner"></div>
                          <p>Loading brands...</p>
                        </div>
                      ) : (
                        <>
                          <p>No key brands found.</p>
                          <button
                            className="refresh-btn"
                            onClick={handleRefreshKeyBrands}
                          >
                            Refresh
                          </button>
                        </>
                      )}
                    </div>
                  )}
              </div>
            </div>


             <div>
              <h3 className="customer-report-section-title">
                <AlertTriangle className="h-3.5 w-3.5" />
                EXPIRING SO
              </h3>

              <div className="customer-report-expiring-wrap">
                <table className="customer-report-expiring-table">
                  <thead className="customer-report-table-head">
                    <tr>
                      <th>Order</th>
                      <th>SKU</th>
                      <th>Desc</th>
                      <th>Qty</th>
                      <th>Expiry</th>
                      <th>Bucket</th>
                    </tr>
                  </thead>

                  <tbody>
                    {expiringSOState.loading ? (
                      <tr className="customer-report-table-row">
                        <td colSpan={6}>Loading expiring SO...</td>
                      </tr>
                    ) : expiringSOState.error ? (
                      <tr className="customer-report-table-row">
                        <td colSpan={6} className="text-red-500">
                          {expiringSOState.error}
                        </td>
                      </tr>
                    ) : Array.isArray(expiringSOState.data) &&
                      expiringSOState.data.length > 0 ? (
                      expiringSOState.data.map((so, idx) => (
                        <tr className="customer-report-table-row" key={`${so.so_no.value}-${idx}`}>
                          <td>{so.so_no.value}</td>
                          <td>{so.sku.value}</td>
                          <td>{so.description.value}</td>
                          <td>{so.quantity.value}</td>
                          <td>{so.expiry_date.value.split("T")[0]}</td>
                          <td className="customer-report-td-right-danger">
                            {so.expiration_bucket.value}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr className="customer-report-table-row">
                        <td colSpan={6}>No expiring SO found.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div> 

            {/* VELOCITY */}
            {/* <div className="customer-report-velocity-card">
              <h3 className="customer-report-expand-card-title">
                <TrendingUp className="h-3.5 w-3.5" />
                VELOCITY
              </h3>
              Hugo Boss → +12.5% → $182k
            </div> */}

            {/* KEY SKUS (dynamic) */}
            <div>
              <h3 className="flex items-center gap-2 text-sm font-semibold text-gray-800 mb-2">
                <Package className="h-3.5 w-3.5" />
                KEY SKUS PURCHASED
              </h3>

              <div className="rounded-lg border">
                {keySkusState.loading && (
                  <div className="px-3 py-2 text-[11px] text-gray-500">
                    Loading SKUs...
                  </div>
                )}

                {keySkusState.error && (
                  <div className="px-3 py-2 text-[11px] text-red-500">
                    {keySkusState.error}
                  </div>
                )}

                <table className="w-full text-[11px] table-fixed">

                  {/* Header */}
                  <thead className="bg-gray-50 text-gray-500">
                    <tr>
                      <th className="px-2.5 py-1.5 text-left font-medium w-[120px]">
                        SKU
                      </th>
                      <th className="px-2.5 py-1.5 text-left font-medium w-[220px]">
                        Description
                      </th>
                      <th className="px-2.5 py-1.5 text-right font-medium w-[90px]">
                        3M Qty
                      </th>
                      <th className="px-2.5 py-1.5 text-right font-medium w-[90px]">
                        6M Qty
                      </th>
                      <th className="px-2.5 py-1.5 text-right font-medium w-[110px]">
                        Pending SO
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {Array.isArray(keySkusState.data) &&
                      keySkusState.data.length > 0 ? (
                      keySkusState.data.map((sku, idx) => (
                        <tr
                          key={sku.sku.value + idx}
                          className="border-t hover:bg-gray-50 transition-colors"
                        >
                          {/* SKU */}
                          <td className="px-2.5 py-1.5 text-gray-800 font-medium whitespace-nowrap">
                            {sku.sku.value}
                          </td>

                          {/* Description (truncate clean) */}
                          <td className="px-2.5 py-1.5 text-gray-600 truncate max-w-[220px]">
                            {sku.description.value}
                          </td>

                          {/* Numbers aligned */}
                          <td className="px-2.5 py-1.5 text-right tabular-nums text-gray-800">
                            {sku.ordered_quantity_last_3_months.value}
                          </td>

                          <td className="px-2.5 py-1.5 text-right tabular-nums text-gray-800">
                            {sku.ordered_quantity_last_6_months.value}
                          </td>

                          <td className="px-2.5 py-1.5 text-right tabular-nums text-gray-800">
                            {sku.pending_ordered_quantity.value}
                          </td>
                        </tr>
                      ))
                    ) : (
                      !keySkusState.loading && (
                        <tr>
                          <td
                            colSpan={5}
                            className="px-3 py-3 text-center text-gray-400 text-[11px]"
                          >
                            No SKUs found.
                          </td>
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* CARDS */}

            {/* <div className="customer-report-split-cards">
              <div className="customer-report-simple-card">
                <h3 className="customer-report-expand-card-title">
                  <Clock3 className="h-3.5 w-3.5" />
                  PENDING
                </h3>
                ORD-5515 → COVERED
              </div>

              <div className="customer-report-simple-card">
                <h3 className="customer-report-expand-card-title">
                  <ShoppingCart className="h-3.5 w-3.5" />
                  TO BUY
                </h3>
                Need 20 units
              </div>
            </div> */}
          </div>
        )}
      />
    </div>
  );
};

export default CustomerPage;
