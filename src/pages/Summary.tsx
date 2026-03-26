import StatCard from "../components/StatCard";
import TableCard from "../components/TableCard";
import SectionHeader from "../components/SectionHeader";
import { expiringOrders, consignments } from "../data/dummyData";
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

const Summary = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">

      <main className="p-4 sm:p-5 max-w-6xl mx-auto space-y-5">

        {/* 🔥 TOP STATS */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          <StatCard
            title="SOs 0–30d"
            value="Immediate"
            subtitle="950 units"
            count="4"
            icon={<Clock3 size={14} />}
          />
          <StatCard
            title="SOs 30–60d"
            value="Plan"
            subtitle="550 units"
            count="3"
            icon={<CalendarClock size={14} />}
          />
          <StatCard
            title="SOs 60+d"
            value="Later"
            subtitle="100 units"
            count="1"
            icon={<Hourglass size={14} />}
          />
          <StatCard
            title="Consign"
            value="In progress"
            subtitle="2,000 units"
            count="2"
            icon={<Package size={14} />}
          />
          <StatCard
            title="Expiring"
            value="Check"
            subtitle="300 units"
            count="1"
            icon={<AlertTriangle size={14} />}
          />
        </div>

        {/* 🔥 TABLE SECTION */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">

          {/* EXPIRING */}
          <div className="space-y-2 rounded-xl border bg-card p-3">
            <SectionHeader title="Expiring Orders" icon={<FileWarning size={14} />} />

            <TableCard
              headers={["Order", "Customer", "SKU", "Qty", "Expiry", "Bucket"]}
              data={expiringOrders}
              renderRow={(row) => (
                <>
                  <td className="px-3 py-2.5 text-xs">{row.order}</td>
                  <td className="px-3 py-2.5 text-xs">{row.customer}</td>
                  <td className="px-3 py-2.5 text-xs">{row.sku}</td>

                  <td className="px-3 py-2.5 text-xs text-right">{row.qty}</td>

                  <td className="px-3 py-2.5 text-xs text-right">{row.expiry}</td>

                  <td className="px-3 py-2.5 text-right">
                    <span className="inline-flex rounded-full px-2 py-0.5 text-[10px] bg-red-100 text-red-600">
                      {row.bucket}d
                    </span>
                  </td>
                </>
              )}
            />
          </div>

          {/* CONSIGNMENTS */}
          <div className="space-y-2 rounded-xl border bg-card p-3">
            <SectionHeader title="Consignments" icon={<Truck size={14} />} />

            <TableCard
              headers={["SKU", "Desc", "Units", "Value", "ETA", "WH"]}
              data={consignments}
              renderRow={(row) => (
                <>
                  <td className="px-3 py-2.5 text-xs">{row.sku}</td>
                  <td className="px-3 py-2.5 text-xs">{row.desc}</td>

                  <td className="px-3 py-2.5 text-xs text-right">{row.units}</td>

                  <td className="px-3 py-2.5 text-xs text-right">{row.value}</td>

                  <td className="px-3 py-2.5 text-xs text-success text-right">{row.eta}</td>

                  <td className="px-3 py-2.5 text-xs text-right">{row.warehouse}</td>
                </>
              )}
            />
          </div>

        </div>

        {/* 🔥 ALERT CARDS */}
        <div className="grid gap-3 sm:grid-cols-2">

          <div className="flex items-center justify-between rounded-lg border border-warning/40 bg-warning/10 p-3">
            <div>
              <h3 className="flex items-center gap-1.5 text-sm font-semibold">
                <ShoppingCart size={14} />
                Items to Buy
              </h3>
              <p className="text-xs text-muted-foreground">
                Negative stock → reorder
              </p>
            </div>

            <span className="text-xs px-2 py-0.5 rounded-full bg-warning">
              1
            </span>
          </div>

          <div className="flex items-center justify-between rounded-lg border border-destructive/40 bg-destructive/10 p-3">
            <div>
              <h3 className="flex items-center gap-1.5 text-sm font-semibold">
                <CircleX size={14} />
                Clear Now
              </h3>
              <p className="text-xs text-muted-foreground">
                Aging stock &gt;30d
              </p>
            </div>

            <span className="text-xs px-2 py-0.5 rounded-full bg-destructive text-white">
              7
            </span>
          </div>

        </div>

      </main>
    </div>
  );
};

export default Summary;