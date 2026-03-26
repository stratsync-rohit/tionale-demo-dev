import { Download, ChevronDown, Package } from "lucide-react";
import { useState, useRef, useEffect } from "react";

export function DashboardHeader() {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <header className="flex items-center justify-between px-6 py-3 bg-background border-b border-border">
      
      {/* LEFT */}
      <div>
        <h1 className="text-lg font-semibold text-foreground flex items-center gap-1">
          <Package className="w-5 h-5 text-muted-foreground" />
          Inventory Report
        </h1>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-2">
        
        {/* Generate Offer */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setShowDropdown((prev) => !prev)}
            className="flex items-center gap-2 px-3 py-1.5 bg-primary text-primary-foreground 
                       rounded-md text-sm font-medium hover:opacity-90 transition"
          >
            Generate Offer
            <ChevronDown
              className={`w-4 h-4 transition-transform ${
                showDropdown ? "rotate-180" : ""
              }`}
            />
          </button>

          {showDropdown && (
            <div className="absolute right-0 top-full mt-1 w-44 bg-card rounded-md shadow-md border border-border py-1 z-50">
              {["Stock Only", "Stock + COW", "Stock + COW + POs"].map((opt) => (
                <button
                  key={opt}
                  onClick={() => setShowDropdown(false)}
                  className="w-full text-left px-3 py-2 text-sm text-foreground hover:bg-muted transition"
                >
                  {opt}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Export */}
        <button
          className="flex items-center gap-2 h-9 px-3 rounded-md border border-input bg-background 
                     text-xs font-medium text-foreground hover:bg-accent hover:text-accent-foreground transition"
        >
          <Download className="w-4 h-4" />
          Export
        </button>
      </div>
    </header>
  );
}