import { BarChart3, Package, Users, Truck, Tag, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const menuItems = [
  { title: "Summary", icon: BarChart3 },
  { title: "Inventory Report", icon: Package, active: true },
  { title: "Customer Report", icon: Users },
  { title: "Supplier Report", icon: Truck },
  { title: "Brand Report", icon: Tag },
];

export function AppSidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`fixed left-0 top-0 h-screen flex flex-col transition-all duration-300 z-50 ${
        collapsed ? "w-16" : "w-60"
      }`}
      style={{ backgroundColor: "hsl(222, 47%, 11%)" }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-white/10">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm shrink-0">
          S
        </div>
        {!collapsed && (
          <div>
            <div className="text-white font-semibold text-sm">StratSync</div>
            <div className="text-white/50 text-xs">Reports & Analytics</div>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.title}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
              item.active
                ? "text-white font-medium"
                : "text-white/60 hover:text-white/80 hover:bg-white/5"
            }`}
            style={item.active ? { backgroundColor: "hsl(217, 33%, 17%)" } : {}}
          >
            <item.icon className="w-4 h-4 shrink-0" />
            {!collapsed && <span>{item.title}</span>}
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-4 py-4 border-t border-white/10">
        {!collapsed && (
          <>
            <div className="text-white/40 text-xs">Pilot v1.0</div>
            <div className="text-white/60 text-xs mt-0.5">Category Manager</div>
          </>
        )}
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-8 w-6 h-6 rounded-full bg-card border border-border shadow flex items-center justify-center hover:bg-muted transition-colors"
      >
        {collapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
      </button>
    </aside>
  );
}
