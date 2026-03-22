import SupplierTable from "@/components/SupplierTable";
import { AppSidebar } from "@/components/dashboard/AppSidebar";
import { useState } from "react";

const SIDEBAR_WIDTH = 240;
const SIDEBAR_COLLAPSED_WIDTH = 64;

const SupplierReportPage = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  return (
    <div className="client-theme min-h-full bg-background flex mt-8">
      <div className="fixed left-0 top-0 h-full z-40">
        <AppSidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed((c) => !c)} />
      </div>
      <main
        className="flex-1 p-6 transition-all duration-300 ml-0 md:ml-[240px]"
        style={{ marginLeft: sidebarCollapsed ? SIDEBAR_COLLAPSED_WIDTH : SIDEBAR_WIDTH }}
      >
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-xl font-semibold text-foreground">Supplier Report</h1>
          <button className="border px-4 py-2 rounded-lg text-sm bg-card hover:bg-muted">
            ⬇ Export
          </button>
        </div>
        <div className="w-full">
          <SupplierTable />
        </div>
      </main>
    </div>
  );
};

export default SupplierReportPage;
