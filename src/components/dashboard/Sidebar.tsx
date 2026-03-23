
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

export function Sidebar({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  const location = useLocation();
  const currentPath = location.pathname;
  return (
    <aside
      className={`fixed left-0 top-0 h-screen flex flex-col z-50 ${
        collapsed ? "w-12" : "w-48"
      } bg-[hsl(var(--sidebar-background))] text-[hsl(var(--sidebar-foreground))]`}
      style={{
        backgroundColor: "hsl(var(--sidebar-background))",
        color: "hsl(var(--sidebar-foreground))",
        transition: "width 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
      }}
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

      {/* Sidebar Edge Toggle Button (Top) */}
      <button
        className="absolute z-50 flex items-center justify-center w-6 h-6 rounded-full bg-background border border-border shadow text-xs text-muted-foreground hover:text-foreground transition-colors"
        style={{
          right: collapsed ? '-0.8rem' : '-0.8rem',
          top: '1rem',
          borderLeft: 'none',
          borderRight: '2px solid var(--border-color, #e5e7eb)',
          transition: 'right 0.3s',
        }}
        onClick={onToggle}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
      </button>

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

     

      {/* Bottom Info */}
      <div className="px-4 py-3 border-t border-border text-xs text-muted-foreground text-center select-none">
        <div>Pilot v1.0</div>
        <div>Category Manager</div>
      </div>
    </aside>
  );
}
