import { AlertTriangle } from "lucide-react";

export function AlertSection() {
  return (
    <div className="rounded-lg border-2 border-destructive/30 bg-destructive/5 p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-destructive" />
          <span className="font-semibold text-sm text-foreground">Key Items — Need Inventory</span>
        </div>
        <span className="text-xs font-medium text-destructive bg-destructive/10 px-2.5 py-1 rounded-full">
          1 SKUs at risk
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs text-muted-foreground border-b border-destructive/20">
              {["SKU", "Description", "SiH", "COW", "PSO", "PPO", "Net Inv", "True Avail."].map((h) => (
                <th key={h} className="text-left py-2 pr-4 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="text-foreground">
              <td className="py-2 pr-4 font-mono text-xs">HB-BTL-50</td>
              <td className="py-2 pr-4">Boss Bottled EDT 50ml</td>
              <td className="py-2 pr-4">80</td>
              <td className="py-2 pr-4 text-muted-foreground">—</td>
              <td className="py-2 pr-4">100</td>
              <td className="py-2 pr-4 text-muted-foreground">—</td>
              <td className="py-2 pr-4">
                <span className="text-destructive font-semibold">80</span>
              </td>
              <td className="py-2 pr-4">80</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
