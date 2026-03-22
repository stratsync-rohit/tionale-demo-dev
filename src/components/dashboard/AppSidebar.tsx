
import { BarChart3, Package, Users, Truck, Tag, ChevronLeft, ChevronRight } from "lucide-react";
import React from "react";
import { useLocation } from "react-router-dom";


const menuItems = [
  { title: "Summary", icon: BarChart3, path: "/summary" },
  { title: "Inventory Report", icon: Package, path: "/inventory", active: true },
  { title: "Customer Report", icon: Users, path: "/customers" },
  { title: "Supplier Report", icon: Truck, path: "/suppliers" },
  { title: "Brand Report", icon: Tag, path: "/brands" },
];

export function AppSidebar({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  const location = useLocation();
  const currentPath = location.pathname;
  return (
    <aside
      className={`fixed left-0 top-0 h-screen flex flex-col transition-all duration-300 z-50 ${
        collapsed ? "w-16" : "w-60"
      } bg-[hsl(var(--sidebar-background))] text-[hsl(var(--sidebar-foreground))]`}
      style={{ backgroundColor: "hsl(var(--sidebar-background))", color: "hsl(var(--sidebar-foreground))" }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-border">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm shrink-0">
          S
        </div>
        {!collapsed && (
          <div>
            <div className="font-semibold text-sm" style={{ color: 'hsl(var(--sidebar-highlight))' }}>StratSync</div>
            <div className="text-xs" style={{ color: 'hsl(var(--sidebar-highlight))' }}>Reports & Analytics</div>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {menuItems.map((item) => {
          const isActive = currentPath === item.path;
          return (
            <a
              key={item.title}
              href={item.path}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors no-underline ${
                isActive
                  ? "bg-primary text-primary-foreground font-medium"
                  : "text-[hsl(var(--sidebar-foreground))] hover:bg-[hsl(var(--sidebar-accent))] hover:text-[hsl(var(--sidebar-accent-foreground))]"
              }`}
              tabIndex={0}
              onClick={() => {
                if (collapsed) {
                  setTimeout(() => {
                    onToggle(); // auto-expand after navigation
                  }, 200);
                }
              }}
            >
              <item.icon className="w-4 h-4 shrink-0" />
              {!collapsed && <span>{item.title}</span>}
            </a>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-4 py-4 border-t border-border">
        {!collapsed && (
          <>
            <div className="text-xs" style={{ color: 'hsl(var(--sidebar-highlight))' }}>Pilot v1.0</div>
            <div className="text-xs mt-0.5" style={{ color: 'hsl(var(--sidebar-highlight))' }}>Category Manager</div>
          </>
        )}
      </div>

      {/* Collapse toggle */}
      <button
        onClick={onToggle}
        className="absolute -right-3 top-8 w-6 h-6 rounded-full bg-card border border-border shadow flex items-center justify-center hover:bg-muted transition-colors"
      >
        {collapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
      </button>
    </aside>
  );
}
