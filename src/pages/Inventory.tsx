import { DashboardHeader } from "@/components/inventory/DashboardHeader";
import { KPICards } from "@/components/inventory/KPICards";
import { AlertSection } from "@/components/inventory/AlertSection";
import ToCoverSection from "@/components/inventory/ToCoverSection";
import { InventoryTable } from "@/components/inventory/InventoryTable";
import InventoryRepricing from "@/components/inventory/InventoryRepricing";



const Inventory = () => {
  return (
    <main className="flex-1 p-2 md:p-6 space-y-4 md:space-y-6 transition-all duration-300 mt-16 md:mt-0 overflow-x-auto">
      <DashboardHeader />
      <KPICards />
<AlertSection />
       <ToCoverSection /> 
      
          <InventoryTable />
      {/* <InventoryRepricing /> */}
    </main>
  );
};

export default Inventory;