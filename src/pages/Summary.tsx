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

const expiringPOsNoUpdates = [
  {
    sku: "HB-BTL-100",
    desc: "Boss Bottled EDT 100ml",
    units: 100,
    value: "$9.3K",
    confirmed: "2026-02-01",
    delivery: "2026-03-02",
  },
  {
    sku: "CD-SAU-30",
    desc: "Sauvage EDT 30ml",
    units: 200,
    value: "$23.7K",
    confirmed: "2026-02-10",
    delivery: "2026-03-05",
  },
  {
    sku: "CD-SAU-50",
    desc: "Sauvage EDT 50ml",
    units: 150,
    value: "$21.8K",
    confirmed: "2026-02-12",
    delivery: "2026-03-08",
  },
  {
    sku: "BV-AQA-30",
    desc: "Aqva Pour Homme 30ml",
    units: 80,
    value: "$6.4K",
    confirmed: "2026-02-05",
    delivery: "2026-03-10",
  },
  {
    sku: "HB-BTL-30",
    desc: "Boss Bottled EDT 30ml",
    units: 300,
    value: "$16.9K",
    confirmed: "2026-02-14",
    delivery: "2026-03-18",
  },
];

const Summary = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">

      <main className="p-4 sm:p-5 max-w-8xl mx-auto space-y-5">

       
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

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">

          {/* EXPIRING */}
          <div className="space-y-2 rounded-xl border bg-card p-3">
            <SectionHeader
              title="Expiring Sales Orders"
              count={expiringOrders.length}
              icon={<FileWarning size={14} />}
            />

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
            <SectionHeader
              title="Consignment on the Way"
              count={consignments.length}
              icon={<Truck size={14} />}
            />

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
           <div className="space-y-2 rounded-xl border bg-card p-3 xl:col-span-2">
            <SectionHeader
              title="Expiring POs - No Updates"
              count={expiringPOsNoUpdates.length}
              icon={<Truck size={14} />}
            />

            <TableCard
              headers={["SKU", "Description", "Units", "Value", "Confirmed", "Delivery"]}
              headerClassNames={[
                "text-left",
                "text-left",
                "text-right",
                "text-right",
                "text-right",
                "text-right",
              ]}
              data={expiringPOsNoUpdates}
              renderRow={(row) => (
                <>
                  <td className="px-3 py-2.5 text-xs">{row.sku}</td>
                  <td className="px-3 py-2.5 text-xs">{row.desc}</td>

                  <td className="px-3 py-2.5 text-xs text-right">{row.units}</td>

                  <td className="px-3 py-2.5 text-xs text-right">{row.value}</td>

                  <td className="px-3 py-2.5 text-xs text-success text-right">{row.confirmed}</td>

                  <td className="px-3 py-2.5 text-xs text-right">{row.delivery}</td>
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