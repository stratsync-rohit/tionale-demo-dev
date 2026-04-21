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
  Package,
  AlertTriangle,
  FileWarning,
  Truck,
  ShoppingCart,
  CircleX,
} from "lucide-react";
import { useEffect } from "react";
import { fetchCowsArriving } from "../slices/cowsArrivingSlice";
import { useAppDispatch, useAppSelector } from "../hooks/redux";
import { fetchPendingPOValue } from "../slices/pendingPOValueSlice";
import { fetchPendingSOValue } from "../slices/pendingSOValueSlice";
import { fetchSOExpiryBuckets } from "../slices/soExpiryBucketsSlice";

import { fetchExpiringPurchaseOrders } from "../slices/expiringPurchaseOrdersSlice";

const Summary = () => {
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
            soExpiryBuckets?.map((bucket, idx) => {
              const quantityValue = Number(bucket.quantity.value ?? 0);
              if (quantityValue === 0) return null;

              // Choose icon based on bucket value
              let icon = null;
              if (bucket.expiration_bucket.value === "already_expired")
                icon = <FileWarning size={14} />;
              else if (
                bucket.expiration_bucket.value === "expires_in_1_to_30_days"
              )
                icon = <Clock3 size={14} />;
              else if (
                bucket.expiration_bucket.value === "expires_in_30_to_60_days"
              )
                icon = <CalendarClock size={14} />;
              else if (
                bucket.expiration_bucket.value === "expires_in_60_to_90_days"
              )
                icon = <Hourglass size={14} />;
              else if (bucket.expiration_bucket.value === "expires_in_90+_days")
                icon = <Hourglass size={14} />;
              return (
                <StatCard
                  key={bucket.expiration_bucket.value}
                  title={
                    bucket.expiration_bucket.title +
                    (bucket.expiration_bucket.value === "already_expired"
                      ? " (Expired)"
                      : bucket.expiration_bucket.value ===
                          "expires_in_1_to_30_days"
                        ? " (1-30d)"
                        : bucket.expiration_bucket.value ===
                            "expires_in_30_to_60_days"
                          ? " (30-60d)"
                          : bucket.expiration_bucket.value ===
                              "expires_in_60_to_90_days"
                            ? " (60-90d)"
                            : bucket.expiration_bucket.value ===
                                "expires_in_90+_days"
                              ? " (90+d)"
                              : "")
                  }
                  value={quantityValue.toLocaleString()}
                  subtitle={bucket.quantity.title || "Units"}
                  count={bucket.pending_sales_count.value?.toString() || "0"}
                  countTitle={bucket.pending_sales_count.title || "Count"}
                  icon={icon}
                />
              );
            })
          )}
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
          <div className="space-y-2 rounded-xl border bg-card p-3">
            <SectionHeader
              title="Expiring Sales Orders"
              count={expiringSalesOrdersMeta?.sales_orders_at_risk_count || 0}
              icon={<FileWarning size={14} />}
            />
            <TableCard
              headers={["Order", "Customer", "SKU", "Qty", "Expiry", "Bucket"]}
              data={expiringSalesOrdersData || []}
              renderRow={(row) => (
                <>
                  <td className="px-3 py-2.5 text-xs">{row.so_no?.value}</td>
                  <td className="px-3 py-2.5 text-xs">
                    {row.customer_code?.value}
                  </td>
                  <td className="px-3 py-2.5 text-xs">{row.sku?.value}</td>
                  <td className="px-3 py-2.5 text-xs text-right">
                    {row.quantity?.value}
                  </td>
                  <td className="px-3 py-2.5 text-xs text-right">
                    {row.expiry_date?.value?.slice(0, 10)}
                  </td>
                  <td className="px-3 py-2.5 text-right">
                    <span className="inline-flex rounded-full px-2 py-0.5 text-[10px] bg-red-100 text-red-600">
                      {row.days_to_expire?.value}d
                    </span>
                  </td>
                </>
              )}
            />
          </div>

          {/* CONSIGNMENTS */}
          <div className="space-y-2 rounded-xl border bg-card p-3">
            <SectionHeader
              title="Consignment on the Way"
              count={cowsArrivingMeta?.cow_arriving_soon_count || 0}
              icon={<Truck size={14} />}
            />
            <TableCard
              headers={["SKU", "Desc", "Units", "Value", "ETA", "Supplier"]}
              data={cowsArrivingData || []}
              renderRow={(row) => (
                <>
                  <td className="px-3 py-2.5 text-xs">{row.sku?.value}</td>
                  <td className="px-3 py-2.5 text-xs">
                    {row.description?.value}
                  </td>
                  <td className="px-3 py-2.5 text-xs text-right">
                    {row.quantity?.value}
                  </td>
                  <td className="px-3 py-2.5 text-xs text-right">
                    {row.total_value?.value?.toLocaleString("en-US", {
                      style: "currency",
                      currency: "USD",
                      maximumFractionDigits: 2,
                    })}
                  </td>
                  <td className="px-3 py-2.5 text-xs text-success text-right">
                    {row.arrival_date?.value?.slice(0, 10)}
                  </td>
                  <td className="px-3 py-2.5 text-xs text-right">
                    {row.supplier_code?.value}
                  </td>
                </>
              )}
            />
          </div>

          {/* Expiring POs — No Updates */}

          <div className="space-y-2 rounded-xl border bg-card p-3 mt-4 xl:col-span-2">
            <SectionHeader
              title="Expiring POs - No Updates"
              count={
                expiringPurchaseOrdersMeta?.purchase_orders_at_risk_count || 0
              }
              icon={<Truck size={14} />}
            />
            <TableCard
              headers={[
                "SKU",
                "Description",
                "Units",
                "Value",
                "Confirmed",
                "Delivery",
              ]}
              headerClassNames={[
                "text-left",
                "text-left",
                "text-right",
                "text-right",
                "text-right",
                "text-right",
              ]}
              data={expiringPurchaseOrdersData || []}
              renderRow={(row) => (
                <>
                  <td className="px-3 py-2.5 text-xs">{row.sku?.value}</td>
                  <td className="px-3 py-2.5 text-xs">
                    {row.description?.value}
                  </td>
                  <td className="px-3 py-2.5 text-xs text-right">
                    {row.pending_quantity?.value}
                  </td>
                  <td className="px-3 py-2.5 text-xs text-right">
                    {row.total_pending_value?.value?.toLocaleString("en-US", {
                      style: "currency",
                      currency: "USD",
                      maximumFractionDigits: 2,
                    })}
                  </td>
                  <td className="px-3 py-2.5 text-xs text-success text-right">
                    {row.order_date?.value?.slice(0, 10)}
                  </td>
                  <td className="px-3 py-2.5 text-xs text-right">
                    {row.expiry_date?.value?.slice(0, 10)}
                  </td>
                </>
              )}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Summary;
