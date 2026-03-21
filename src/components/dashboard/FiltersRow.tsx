import { ChevronDown } from "lucide-react";
import { useState, useRef, useEffect } from "react";

function FilterDropdown({ label, options }: { label: string; options: string[] }) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(label);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-3 py-2 border border-border rounded-lg text-sm text-foreground bg-card hover:bg-muted transition-colors"
      >
        {selected}
        <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
      </button>
      {open && (
        <div className="absolute left-0 top-full mt-1 w-44 bg-card rounded-lg shadow-lg border border-border py-1 z-50">
          <button
            className="w-full text-left px-3 py-2 text-sm hover:bg-muted transition-colors"
            onClick={() => { setSelected(label); setOpen(false); }}
          >
            {label}
          </button>
          {options.map((opt) => (
            <button
              key={opt}
              className="w-full text-left px-3 py-2 text-sm hover:bg-muted transition-colors"
              onClick={() => { setSelected(opt); setOpen(false); }}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function FiltersRow() {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <FilterDropdown label="All Brands" options={["Christian Dior", "Bulgari", "Hugo Boss"]} />
        <FilterDropdown label="All Sizes" options={["30ml", "50ml", "100ml"]} />
        <FilterDropdown label="All Status" options={["Green", "Amber", "Red"]} />
      </div>
      <div className="flex items-center gap-4 text-xs font-medium">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-destructive" />
          Critical: 5 SKUs &gt;60d
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-warning" />
          Warning: 2 SKUs 31–60d
        </span>
      </div>
    </div>
  );
}
