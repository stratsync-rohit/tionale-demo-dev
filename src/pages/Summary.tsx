import { AppSidebar } from "@/components/dashboard/AppSidebar";
import { useState } from "react";

const SIDEBAR_WIDTH = 240;
const SIDEBAR_COLLAPSED_WIDTH = 64;

const Summary = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  return (
    <div className="min-h-screen bg-background flex">
      <AppSidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed((c) => !c)} />
      <main
        className="flex-1 p-6 flex items-center justify-center transition-all duration-300"
        style={{ marginLeft: sidebarCollapsed ? SIDEBAR_COLLAPSED_WIDTH : SIDEBAR_WIDTH }}
      >
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Coming Soon</h1>
          <p className="text-lg text-gray-500">The Summary page is under construction.</p>
        </div>
      </main>
    </div>
  );
};

export default Summary;
