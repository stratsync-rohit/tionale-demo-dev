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

            {/* EXPIRING SO */}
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
                    <tr className="customer-report-table-row">
                      <td>ORD-5515</td>
                      <td>Aqva</td>
                      <td>Perfume</td> {/* ✅ fix */}
                      <td>180</td>
                      <td>2026-02-28</td>
                      <td className="customer-report-td-right-danger">0-30d</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* VELOCITY */}
            <div className="customer-report-velocity-card">
              <h3 className="customer-report-expand-card-title">
                <TrendingUp className="h-3.5 w-3.5" />
                VELOCITY
              </h3>
              Hugo Boss → +12.5% → $182k
            </div>

            {/* KEY SKUS (dynamic) */}
            <div>
              <h3 className="customer-report-section-title">
                <Package className="h-3.5 w-3.5" />
                KEY SKUS PURCHASED
              </h3>
              <div className="customer-report-keysku-wrap">
                {keySkusState.loading && <div>Loading SKUs...</div>}
                {keySkusState.error && (
                  <div className="text-red-500">{keySkusState.error}</div>
                )}
                <table className="customer-report-keysku-table">
                  <thead className="customer-report-keysku-head">
                    <tr>
                      <th>SKU</th>
                      <th>Description</th>
                      <th className="text-right">3M Qty</th>
                      <th className="text-right">6M Qty</th>
                      <th className="text-right">Pending SO</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Array.isArray(keySkusState.data) &&
                    keySkusState.data.length > 0
                      ? keySkusState.data.map((sku, idx) => (
                          <tr key={sku.sku.value + idx}>
                            <td>{sku.sku.value}</td>
                            <td>{sku.description.value}</td>
                            <td className="text-right">
                              {sku.ordered_quantity_last_3_months.value}
                            </td>
                            <td className="text-right">
                              {sku.ordered_quantity_last_6_months.value}
                            </td>
                            <td className="text-right">
                              {sku.pending_ordered_quantity.value}
                            </td>
                          </tr>
                        ))
                      : !keySkusState.loading && (
                          <tr>
                            <td colSpan={5}>No SKUs found.</td>
                          </tr>
                        )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* CARDS */}
            <div className="customer-report-split-cards">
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
            </div>
          </div>
        )}
      />
    </div>
  );
};

export default CustomerPage;
