import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Package,
  BoxSelect,
  Truck,
  ShoppingCart,
  ClipboardList,
  BarChart3,
  Loader2,
} from "lucide-react";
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
      field: "total_inventory_quantity",
      valueField: "total_inventory_value",
      icon: Package,
      color: "text-primary",
    },
    {
      field: "total_stock_in_hand_quantity",
      valueField: "total_stock_in_hand_value",
      icon: BoxSelect,
      color: "text-success",
    },
    {
      field: "cow_quantity",
      valueField: "cow_value",
      icon: Truck,
      color: "text-warning",
    },
    {
      field: "total_pending_sale_order_quantity",
      valueField: "total_pending_sale_order_value",
      icon: ShoppingCart,
      color: "text-destructive",
    },
    {
      field: "total_pending_purchase_order_quantity",
      valueField: "total_pending_purchase_order_value",
      icon: ClipboardList,
      color: "text-primary",
    },
    {
      field: "total_net_inventory_quantity",
      valueField: "total_net_inventory_value",
      icon: BarChart3,
      color: "text-success",
    },
  ];

  /* ---------- STATES ---------- */

  if (loading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3">
        {cards.map((card) => {
          const valueObj = kpis?.[card.field] || { value: 0, title: "" };
          const subValueObj = kpis?.[card.valueField] || {
            value: 0,
            title: "",
          };
          return (
            <div
              key={valueObj.title || card.field}
              className="rounded-lg border bg-card p-3 shadow-sm"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] sm:text-xs text-muted-foreground font-medium">
                  {valueObj.title}
                </span>
                <card.icon className={`w-4 h-4 ${card.color} opacity-40`} />
              </div>
              <div className="flex items-center justify-center py-2">
                <Loader2 className="h-4 w-4 animate-spin text-primary" />
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  if (error) {
    return <div className="text-xs text-destructive">Error: {error}</div>;
  }

  if (!kpis || Object.keys(kpis).length === 0) {
    return (
      <div className="rounded-lg border border-dashed bg-card p-4 text-center text-xs text-muted-foreground">
        No data
      </div>
    );
  }

  /* ---------- UI ---------- */

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3">
      {cards.map((card) => {
        const valueObj = kpis[card.field] ?? { value: 0, title: "" };
        const subValueObj = kpis[card.valueField] ?? { value: 0, title: "" };
        return (
          <div
            key={valueObj.title || card.field}
            className="relative rounded-lg border bg-card p-3 shadow-sm hover:shadow-md transition"
          >
            {/* HEADER */}
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] sm:text-xs text-muted-foreground font-medium">
                {valueObj.title}
              </span>
              <card.icon className={`w-4 h-4 ${card.color} opacity-80`} />
            </div>
            {/* VALUE */}
            <div className="text-sm sm:text-base font-semibold text-foreground">
              {Number(valueObj.value).toLocaleString()}
            </div>
            {/* SUB VALUE */}
            <div className="text-[10px] sm:text-xs text-muted-foreground mt-0.5">
              ${" "}
              {Number(subValueObj.value).toLocaleString(undefined, {
                maximumFractionDigits: 2,
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
