
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Package, BoxSelect, Truck, ShoppingCart, ClipboardList, BarChart3 } from "lucide-react";
import type { RootState, AppDispatch } from "../../store";
import { fetchKPIs } from "../../slices/kpiSlice";

export function KPICards() {
  const dispatch = useDispatch<AppDispatch>();
  const { kpis, loading, error } = useSelector((state: RootState) => state.kpi);

  useEffect(() => {
    dispatch(fetchKPIs());
  }, [dispatch]);

  const cards = [
    {
      title: "Total Inventory",
      field: "total_inventory_quantity",
      valueField: "total_inventory_value",
      icon: Package,
      color: "text-primary",
    },
    {
      title: "Stock in Hand",
      field: "total_stock_in_hand_quantity",
      valueField: "total_stock_in_hand_value",
      icon: BoxSelect,
      color: "text-success",
    },
    {
      title: "Consignments (COW)",
      field: "cow_quantity",
      valueField: "cow_value",
      icon: Truck,
      color: "text-warning",
    },
    {
      title: "Pending Sales",
      field: "total_pending_sale_order_quantity",
      valueField: "total_pending_sale_order_value",
      icon: ShoppingCart,
      color: "text-destructive",
    },
    {
      title: "Pending Purchase",
      field: "total_pending_purchase_order_quantity",
      valueField: "total_pending_purchase_order_value",
      icon: ClipboardList,
      color: "text-primary",
    },
    {
      title: "Net Inventory",
      field: "total_net_inventory_quantity",
      valueField: "total_net_inventory_value",
      icon: BarChart3,
      color: "text-success",
    },
  ];

  if (loading) {
    return <div>Loading...</div>;
  }
  if (error) {
    return <div className="text-red-500">Error: {error}</div>;
  }
  if (!kpis) {
    return null;
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {cards.map((card) => {
        const value = kpis[card.field] ?? 0;
        const subValue = kpis[card.valueField] ?? 0;
        return (
          <div
            key={card.title}
            className="bg-card rounded-lg border border-border p-4 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-muted-foreground font-medium">{card.title}</span>
              <card.icon className={`w-4 h-4 ${card.color}`} />
            </div>
            <div className="text-2xl font-bold text-foreground">{value.toLocaleString()}</div>
            <div className="text-xs text-muted-foreground mt-1">$ {subValue.toLocaleString(undefined, { maximumFractionDigits: 2 })}</div>
          </div>
        );
      })}
    </div>
  );
}
