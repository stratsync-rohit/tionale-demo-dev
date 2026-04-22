import React from "react";
import StatCard from "../components/StatCard";
import PendingCard from "../components/PendingCard";
import TableCard from "../components/TableCard";
import SectionHeader from "../components/SectionHeader";
// import { expiringOrders } from "../data/dummyData";
import { fetchExpiringSalesOrders } from "../slices/expiringSalesOrdersSlice";
import {
  Clock3,
  CalendarClock,
  Hourglass,
  PackageCheck,
  FileWarning,
  Truck,
  
} from "lucide-react";
import { useEffect } from "react";
import { fetchCowsArriving } from "../slices/cowsArrivingSlice";
import { useAppDispatch, useAppSelector } from "../hooks/redux";
import { fetchPendingPOValue } from "../slices/pendingPOValueSlice";
import { fetchPendingSOValue } from "../slices/pendingSOValueSlice";
import { fetchSOExpiryBuckets } from "../slices/soExpiryBucketsSlice";

import { fetchExpiringPurchaseOrders } from "../slices/expiringPurchaseOrdersSlice";

const Summary = () => {
  const [expandedRow, setExpandedRow] = React.useState<number | null>(null);
  const dispatch = useAppDispatch();

  const { data: pendingPOValue, loading: pendingPOLoading } = useAppSelector(
    (state) => state.pendingPOValue,
  );
  const { data: pendingSOValue, loading: pendingSOLoading } = useAppSelector(
    (state) => state.pendingSOValue,
  );
  const { data: soExpiryBuckets, loading: soExpiryLoading } = useAppSelector(
    (state) => state.soExpiryBuckets,
  );
  const {
    data: cowsArrivingData,
    meta: cowsArrivingMeta,
    loading: cowsArrivingLoading,
  } = useAppSelector((state) => state.cowsArriving);
  const {
    data: expiringSalesOrdersData,
    meta: expiringSalesOrdersMeta,
    loading: expiringSalesOrdersLoading,
  } = useAppSelector((state) => state.expiringSalesOrders);
  const {
    data: expiringPurchaseOrdersData,
    meta: expiringPurchaseOrdersMeta,
    loading: expiringPurchaseOrdersLoading,
  } = useAppSelector((state) => state.expiringPurchaseOrders);

  useEffect(() => {
    dispatch(fetchPendingPOValue());
    dispatch(fetchPendingSOValue());
    dispatch(fetchSOExpiryBuckets());
    dispatch(fetchCowsArriving());
    dispatch(fetchExpiringSalesOrders());
    dispatch(fetchExpiringPurchaseOrders());
  }, [dispatch]);
  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="p-4 sm:p-5 max-w-8xl mx-auto space-y-5">

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {/* SO Expiry Buckets StatCards */}
          {soExpiryLoading ? (
            <>
              <StatCard title="Loading..." value="-" subtitle="-" />
              <StatCard title="Loading..." value="-" subtitle="-" />
              <StatCard title="Loading..." value="-" subtitle="-" />
            </>
          ) : (
            soExpiryBuckets?.map((bucket) => {
              const quantityValue = Number(bucket.quantity.value ?? 0);
              if (quantityValue === 0) return null;

              const type = bucket.expiration_bucket.value;


              let variant: "red" | "yellow" | "green" | "default" = "default";

              if (type === "already_expired" || type === "expires_in_1_to_30_days") {
                variant = "red";
              } else if (type === "expires_in_30_to_60_days") {
                variant = "yellow";
              } else if (
                type === "expires_in_60_to_90_days" ||
                type === "expires_in_90+_days"
              ) {
                variant = "green";
              }

              let icon = null;
              if (type === "already_expired") icon = <FileWarning size={14} />;
              else if (type === "expires_in_1_to_30_days")
                icon = <Clock3 size={14} />;
              else if (type === "expires_in_30_to_60_days")
                icon = <CalendarClock size={14} />;
              else if (
                type === "expires_in_60_to_90_days" ||
                type === "expires_in_90+_days"
              )
                icon = <Hourglass size={14} />;


              const suffixMap: Record<string, string> = {
                already_expired: " (Expired)",
                expires_in_1_to_30_days: " (1-30d)",
                expires_in_30_to_60_days: " (30-60d)",
                expires_in_60_to_90_days: " (60-90d)",
                "expires_in_90+_days": " (90+d)",
              };

              return (
                <StatCard
                  key={type}
                  title={bucket.expiration_bucket.title + (suffixMap[type] || "")}
                  value={quantityValue.toLocaleString()}
                  subtitle={bucket.quantity.title || "Units"}
                  count={bucket.pending_sales_count.value?.toString() || "0"}
                  icon={icon}
                  variant={variant} 
                />
              );
            })
          )}

          {/* Pending Cards (always neutral) */}
          <PendingCard
            type="SO"
            loading={pendingSOLoading}
            value={pendingSOValue?.total_pending_sale_value.value}
            valueTitle={pendingSOValue?.total_pending_sale_value.title}
            count={pendingSOValue?.total_pending_sale_count.value}
            countTitle={pendingSOValue?.total_pending_sale_count.title}
          />

          <PendingCard
            type="PO"
            loading={pendingPOLoading}
            value={pendingPOValue?.total_pending_purchase_value.value}
            valueTitle={pendingPOValue?.total_pending_purchase_value.title}
            count={pendingPOValue?.total_pending_purchase_count.value}
            countTitle={pendingPOValue?.total_pending_purchase_count.title}
          />
        </div>



        <div>
          {/* EXPIRING */}

          <div className="space-y-2 rounded-xl border border-red-200 bg-red-50/40 p-3 shadow-sm">

            <div className="flex items-center justify-between">

              {/* LEFT */}
              <div className="flex items-center gap-2">

                <div className="text-red-600">
                  <FileWarning size={14} />
                </div>

                <h3 className="text-grey-800 font-semibold">
                  Expiring Sales Orders
                </h3>

              </div>

              {/* RIGHT BADGE */}
              <span className="inline-flex items-center justify-center min-w-[24px] h-[24px] px-2 rounded-full bg-red-100 text-red-600 text-[11px] font-semibold border border-red-200">
                {expiringSalesOrdersMeta?.sales_orders_at_risk_count || 0}
              </span>

            </div>

            <div className="overflow-auto max-h-[320px] rounded-lg border">
              <table className="w-full text-[11px] table-fixed">

                {/* Header */}
                <thead className="bg-gray-100 sticky top-0 z-10">
                  <tr className="text-gray-500">
                    <th className="px-2.5 py-1.5 text-left font-medium w-[110px]">Order</th>
                    <th className="px-2.5 py-1.5 text-left font-medium w-[110px]">Customer</th>
                    <th className="px-2.5 py-1.5 text-left font-medium w-[140px]">SKU</th>
                    <th className="px-2.5 py-1.5 text-right font-medium w-[70px]">Qty</th>
                    <th className="px-2.5 py-1.5 text-right font-medium w-[100px]">Expiry</th>
                    <th className="px-2.5 py-1.5 text-right font-medium w-[110px]">Bucket</th>
                  </tr>
                </thead>

                <tbody>
                  {(expiringSalesOrdersData || []).map((row, i) => {
                    const days = Number(row.days_to_expire?.value ?? 0);



                    let bucketStyle = "";
                    let bucketLabel = "";

                    if (days <= 30) {
                      bucketStyle = "bg-red-100 text-red-600";
                      bucketLabel = "0–30 days";
                    } else if (days <= 60) {
                      bucketStyle = "bg-orange-100 text-orange-600";
                      bucketLabel = "30–60 days";
                    } else {
                      bucketStyle = "bg-green-100 text-green-600";
                      bucketLabel = "60+ days";
                    }


                    return (
                      <React.Fragment key={i}>

                        {/* Main Row */}
                        <tr className="border-t hover:bg-gray-50 transition-colors">

                          <td className="px-2.5 py-1.5 text-gray-800 bg-white font-medium whitespace-nowrap">
                            {row.so_no?.value}
                          </td>

                          <td className="px-2.5 py-1.5 text-gray-600 bg-white whitespace-nowrap">
                            {row.customer_code?.value}
                          </td>


                          <td
                            className="px-2.5 py-1.5 text-gray-700 bg-white truncate cursor-pointer"
                            onClick={() =>
                              setExpandedRow(expandedRow === i ? null : i)
                            }
                          >
                            {row.sku?.value}
                          </td>

                          <td className="px-2.5 py-1.5 text-right text-gray-800 bg-white tabular-nums">
                            {row.quantity?.value}
                          </td>

                          <td
                            className={`px-2.5 py-1.5 text-right bg-white font-medium whitespace-nowrap ${days <= 30 ? "text-red-500" : "text-gray-700"
                              }`}
                          >
                            {row.expiry_date?.value?.slice(0, 10)}
                          </td>

                          <td className="px-2.5 py-1.5 text-right bg-white">
                            <span
                              className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium ${bucketStyle}`}
                            >
                              {bucketLabel}
                            </span>
                          </td>
                        </tr>
                      </React.Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>


          {/* Consignment on the Way */}
          <div className="space-y-2 rounded-xl border border-green-200 bg-green-50/40 p-3 shadow-sm mt-5">

            <div className="flex items-center justify-between">

              <div className="flex items-center gap-2">
                <div className="text-green-600">
                  <PackageCheck size={14} />
                </div>

                <h3 className="text-grey-800 font-semibold">
                  Consignment on the Way
                </h3>
              </div>

              <span className="inline-flex items-center justify-center min-w-[24px] h-[24px] px-2 rounded-full bg-green-100 text-green-600 text-[11px] font-semibold border border-green-200">
                {cowsArrivingMeta?.cow_arriving_soon_count || 0}
              </span>

            </div>
            <div className="overflow-auto max-h-[300px] rounded-lg border">
              <table className="w-full text-[11px] table-fixed">

                {/* Header */}
                <thead className="bg-gray-100 sticky top-0 z-10">
                  <tr className="text-gray-500">
                    <th className="px-2.5 py-1.5 text-left font-medium">SKU</th>
                    <th className="px-2.5 py-1.5 text-left font-medium">Desc</th>
                    <th className="px-2.5 py-1.5 text-right font-medium">Units</th>
                    <th className="px-2.5 py-1.5 text-right font-medium">Value</th>
                    <th className="px-2.5 py-1.5 text-right font-medium">ETA</th>
                    <th className="px-2.5 py-1.5 text-right font-medium">Supplier</th>
                  </tr>
                </thead>

                <tbody>
                  {(cowsArrivingData || []).map((row, i) => (
                    <tr
                      key={i}
                      className="border-t hover:bg-gray-50 transition-colors"
                    >
                      {/* SKU */}
                      <td className="px-2.5 py-1.5 text-gray-800 bg-white font-medium whitespace-nowrap">
                        {row.sku?.value}
                      </td>

                      {/* Description */}
                      <td
                        className={`px-2.5 py-1.5 text-gray-600 bg-white cursor-pointer ${expandedRow === i ? "" : "truncate max-w-[140px]"
                          }`}
                        onClick={() =>
                          setExpandedRow(expandedRow === i ? null : i)
                        }
                      >
                        {row.description?.value}
                      </td>


                      {/* Units */}
                      <td className="px-2.5 py-1.5 text-right bg-white text-gray-800 tabular-nums">
                        {row.quantity?.value}
                      </td>

                      {/* Value */}
                      <td className="px-2.5 py-1.5 text-right text-gray-700 bg-white tabular-nums">
                        {row.total_value?.value?.toLocaleString("en-US", {
                          style: "currency",
                          currency: "USD",
                          maximumFractionDigits: 2,
                        })}
                      </td>

                      {/* ETA */}
                      <td className="px-2.5 py-1.5 text-right font-medium text-green-600 bg-white whitespace-nowrap">
                        {row.arrival_date?.value?.slice(0, 10)}
                      </td>

                      {/* Supplier */}
                      <td className="px-2.5 py-1.5 text-right text-gray-600 bg-white whitespace-nowrap">
                        {row.supplier_code?.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>





          {/* Expiring POs — No Updates */}

          <div className="space-y-2 rounded-xl border border-yellow-200 bg-[#F59F0A0D] p-3 mt-4 xl:col-span-2 shadow-sm">

            <div className="flex items-center justify-between">

              <div className="flex items-center gap-2">
                <div className="text-yellow-600">
                  <Truck size={14} />
                </div>

                <h3 className="text-grey-800 font-semibold">
                  Expiring POs - No Updates
                </h3>
              </div>

              <span className="inline-flex items-center justify-center min-w-[24px] h-[24px] px-2 rounded-full bg-yellow-100 text-yellow-700 text-[11px] font-semibold border border-yellow-200">
                {expiringPurchaseOrdersMeta?.purchase_orders_at_risk_count || 0}
              </span>

            </div>

            <div className="overflow-auto max-h-[300px] rounded-lg border">
              <table className="w-full text-[11px] table-fixed">


                <thead className="bg-gray-100 sticky top-0 z-10">
                  <tr className="text-gray-500">
                    <th className="px-2.5 py-1.5 text-left font-medium">SKU</th>
                    <th className="px-2.5 py-1.5 text-left font-medium">Description</th>
                    <th className="px-2.5 py-1.5 text-right font-medium">Units</th>
                    <th className="px-2.5 py-1.5 text-right font-medium">Value</th>
                    <th className="px-2.5 py-1.5 text-right font-medium">Confirmed</th>
                    <th className="px-2.5 py-1.5 text-right font-medium">Delivery</th>
                  </tr>
                </thead>

                <tbody>
                  {(expiringPurchaseOrdersData || []).map((row, i) => {
                    const deliveryDate = row.expiry_date?.value?.slice(0, 10);

                    return (
                      <tr
                        key={i}
                        className="border-t hover:bg-gray-50 transition-colors"
                      >
                        {/* SKU */}
                        <td className="px-2.5 py-1.5 text-gray-800 font-medium bg-white whitespace-nowrap">
                          {row.sku?.value}
                        </td>

                        {/* Description */}
                        <td
                          className={`px-2.5 py-1.5 text-gray-600 bg-white cursor-pointer ${expandedRow === i ? "" : "truncate max-w-[140px]"
                            }`}
                          onClick={() =>
                            setExpandedRow(expandedRow === i ? null : i)
                          }
                        >
                          {row.description?.value}
                        </td>

                        {/* Units */}
                        <td className="px-2.5 py-1.5 text-right text-gray-800 bg-white tabular-nums">
                          {row.pending_quantity?.value}
                        </td>

                        {/* Value */}
                        <td className="px-2.5 py-1.5 text-right text-gray-700 bg-white tabular-nums">
                          {row.total_pending_value?.value?.toLocaleString("en-US", {
                            style: "currency",
                            currency: "USD",
                            maximumFractionDigits: 2,
                          })}
                        </td>

                        {/* Confirmed */}
                        <td className="px-2.5 py-1.5 text-right text-green-600 bg-white font-medium whitespace-nowrap">
                          {row.order_date?.value?.slice(0, 10)}
                        </td>

                        {/* Delivery (important → highlight) */}
                        <td className="px-2.5 py-1.5 text-right font-medium text-red-500 bg-white whitespace-nowrap">
                          {deliveryDate}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>

              </table>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default Summary;
