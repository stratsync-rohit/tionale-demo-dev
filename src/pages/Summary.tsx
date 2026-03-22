
import StatCard from "../components/StatCard";
import TableCard from "../components/TableCard";
import Badge from "../components/Badge";
import SectionHeader from "../components/SectionHeader";
import { expiringOrders, consignments } from "../data/dummyData";
import { AppSidebar } from "../components/dashboard/AppSidebar";
import { useState } from "react";

const SIDEBAR_WIDTH = 240;
const SIDEBAR_COLLAPSED_WIDTH = 64;

const Summary = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  return (
    <div className="client-theme min-h-full bg-background flex mt-8">
      <AppSidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed((c) => !c)} />
      <main
        className="flex-1 p-6 transition-all duration-300"
        style={{ marginLeft: sidebarCollapsed ? SIDEBAR_COLLAPSED_WIDTH : SIDEBAR_WIDTH }}
      >
        <div className="space-y-6">
          {/* TOP STATS */}
          <div className="grid grid-cols-5 gap-4">
            <StatCard
              title="SOs 0–30 days"
              value="Immediate action needed"
              subtitle="950 total units"
              count="4"
            />
            <StatCard 
              title="SOs 30–60 days"
              value="Plan coverage soon"
              subtitle="550 total units"
              count="3"
            />
            <StatCard
              title="SOs 60+ days"
              value="Longer horizon"
              subtitle="100 total units"
              count="1"
            />
            <StatCard
              title="Total SO Value"
              value="$591K"
              subtitle="Pending sales orders"
              count="5"
            />
            <StatCard
              title="Total PO Value"
              value="$746K"
              subtitle="Pending purchase orders"
              count="3"
            />
          </div>

          {/* MAIN GRID */}
          <div className="grid grid-cols-2 gap-6">
            {/* LEFT */}
            <div className="bg-card p-4 rounded-xl border">
              <SectionHeader title="Expiring Sales Orders" count="8" icon="⚠️" />
              <TableCard
                headers={["Order", "Customer", "SKU", "Qty", "Expiry", "Bucket"]}
                data={expiringOrders}
                renderRow={(row) => (
                  <>
                    <td className="p-3">{row.order}</td>
                    <td className="p-3">{row.customer}</td>
                    <td className="p-3">{row.sku}</td>
                    <td className="p-3">{row.qty}</td>
                    <td className="p-3 text-destructive-foreground">{row.expiry}</td>
                    <td className="p-3">
                      <Badge text="0-30 days" type="red" />
                    </td>
                  </>
                )}
              />
            </div>
            {/* RIGHT */}
            <div className="bg-card p-4 rounded-xl border">
              <SectionHeader title="Consignment on the Way" count="3" icon="📦" />
              <TableCard
                headers={["SKU", "Description", "Units", "Value", "ETA", "Warehouse"]}
                data={consignments}
                renderRow={(row) => (
                  <>
                    <td className="p-3">{row.sku}</td>
                    <td className="p-3">{row.desc}</td>
                    <td className="p-3">{row.units}</td>
                    <td className="p-3">{row.value}</td>
                    <td className="p-3 text-success-foreground">{row.eta}</td>
                    <td className="p-3">{row.warehouse}</td>
                  </>
                )}
              />
            </div>
          </div>

          {/* BOTTOM ALERTS */}
          <div className="bg-card border border-warning p-4 rounded-xl flex justify-between">
            <div>
              <h3 className="font-semibold">Items to Cover / Buy</h3>
              <p className="text-sm text-gray-500">
                Net negative position — place orders with suppliers
              </p>
            </div>
            <span className="bg-warning px-2 py-1 rounded-full">1</span>
          </div>
          <div className="bg-card border p-4 rounded-xl flex justify-between">
            <div>
              <h3 className="font-semibold">Clear Now</h3>
              <p className="text-sm text-gray-500">
                Stock aging &gt;30 days — revenue impact
              </p>
            </div>
            <span className="bg-destructive px-2 py-1 rounded-full">7</span>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Summary;
