import { AppSidebar } from "@/components/dashboard/AppSidebar";
import { useState } from "react";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { KPICards } from "@/components/dashboard/KPICards";
import { AlertSection } from "@/components/dashboard/AlertSection";
import { ToCoverSection } from "@/components/dashboard/ToCoverSection";
import { FiltersRow } from "@/components/dashboard/FiltersRow";
import { InventoryTable } from "@/components/dashboard/InventoryTable";

const SIDEBAR_WIDTH = 240; // 60 (tailwind) * 4 = 240px
const SIDEBAR_COLLAPSED_WIDTH = 64; // 16 (tailwind) * 4 = 64px

const Inventory = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      <div className="fixed md:static left-0 top-0 h-full z-40 w-full md:w-auto">
        <AppSidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed((c) => !c)} />
      </div>
      <main
        className="flex-1 p-2 md:p-6 space-y-4 md:space-y-6 transition-all duration-300 mt-16 md:mt-0 overflow-x-auto"
        style={{ marginLeft: sidebarCollapsed ? SIDEBAR_COLLAPSED_WIDTH : SIDEBAR_WIDTH }}
      >
        <DashboardHeader />
        <KPICards />
        <AlertSection />
        <ToCoverSection />
        <FiltersRow />
        <InventoryTable />
      </main>
    </div>
  );
};

export default Inventory;