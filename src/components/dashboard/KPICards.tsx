import { Package, BoxSelect, Truck, ShoppingCart, ClipboardList, BarChart3 } from "lucide-react";

const kpis = [
  { title: "Total Inventory", value: "4,465", sub: "$435K value", icon: Package, color: "text-primary" },
  { title: "Stock in Hand", value: "3,665", sub: "$355K value", icon: BoxSelect, color: "text-success" },
  { title: "Consignments (COW)", value: "400", sub: "$32K value", icon: Truck, color: "text-warning" },
  { title: "Pending Sales Orders", value: "800", sub: "$80K value", icon: ShoppingCart, color: "text-destructive" },
  { title: "Pending Purchase Orders", value: "850", sub: "$88K value", icon: ClipboardList, color: "text-primary" },
  { title: "Net Inventory", value: "4,915", sub: "$475K value", icon: BarChart3, color: "text-success" },
];

export function KPICards() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {kpis.map((kpi) => (
        <div
          key={kpi.title}
          className="bg-card rounded-lg border border-border p-4 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground font-medium">{kpi.title}</span>
            <kpi.icon className={`w-4 h-4 ${kpi.color}`} />
          </div>
          <div className="text-2xl font-bold text-foreground">{kpi.value}</div>
          <div className="text-xs text-muted-foreground mt-1">{kpi.sub}</div>
        </div>
      ))}
    </div>
  );
}
