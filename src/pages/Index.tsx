import { AppSidebar } from "@/components/dashboard/AppSidebar";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { KPICards } from "@/components/dashboard/KPICards";
import { AlertSection } from "@/components/dashboard/AlertSection";
import { ToCoverSection } from "@/components/dashboard/ToCoverSection";
import { FiltersRow } from "@/components/dashboard/FiltersRow";
import { InventoryTable } from "@/components/dashboard/InventoryTable";

const Index = () => {
  return (
    <div className="min-h-screen bg-background flex">
      <AppSidebar />
      <main className="flex-1 ml-60 p-6 space-y-6">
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

export default Index;
