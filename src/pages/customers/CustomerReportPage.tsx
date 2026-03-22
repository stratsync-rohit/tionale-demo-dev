import CustomerTable from "@/components/CustomerTable";
import { AppSidebar } from "@/components/dashboard/AppSidebar";
import { useState } from "react";

const SIDEBAR_WIDTH = 240;
const SIDEBAR_COLLAPSED_WIDTH = 64;

const CustomerReportPage = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  return (
    <div className="client-theme min-h-full bg-background flex flex-col md:flex-row mt-8">
      <div className="fixed md:static left-0 top-0 h-full z-40 w-full md:w-auto">
        <AppSidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed((c) => !c)} />
      </div>
      <main
        className="flex-1 p-2 md:p-6 transition-all duration-300 mt-16 md:mt-0 overflow-x-auto"
        style={{ marginLeft: sidebarCollapsed ? SIDEBAR_COLLAPSED_WIDTH : SIDEBAR_WIDTH }}
      >
        <div className="flex flex-col md:flex-row justify-between items-center mb-4 gap-2 md:gap-0">
          <h1 className="text-xl font-semibold text-foreground">Customer Report</h1>
          <button className="border px-4 py-2 rounded-lg text-sm bg-card hover:bg-muted">
            ⬇ Export
          </button>
        </div>
        <CustomerTable />
      </main>
    </div>
  );
};

export default CustomerReportPage;
