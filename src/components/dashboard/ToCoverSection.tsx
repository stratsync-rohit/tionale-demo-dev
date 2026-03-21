const rows = [
  {
    sku: "CD-SAU-50",
    desc: "Sauvage EDT 50ml",
    key: "H",
    bucket: "0–30 days",
    pso: 300,
    sih: 50,
    cow: 0,
    toCover: 250,
    pendingSOs: "3 orders",
  },
  {
    sku: "HB-BTL-50",
    desc: "Boss Bottled EDT 50ml",
    key: "M",
    bucket: "30–60 days",
    pso: 200,
    sih: 80,
    cow: 0,
    toCover: 120,
    pendingSOs: "2 orders",
  },
];

function KeyBadge({ level }: { level: string }) {
  const styles: Record<string, string> = {
    H: "bg-success/15 text-success",
    M: "bg-warning/15 text-warning",
    L: "bg-muted text-muted-foreground",
  };
  return (
    <span className={`px-2 py-0.5 rounded text-xs font-semibold ${styles[level] || styles.L}`}>
      {level}
    </span>
  );
}

function BucketBadge({ bucket }: { bucket: string }) {
  const isUrgent = bucket.includes("0–30");
  return (
    <span
      className={`px-2 py-0.5 rounded-full text-xs font-medium ${
        isUrgent ? "bg-destructive/15 text-destructive" : "bg-warning/15 text-warning"
      }`}
    >
      {bucket}
    </span>
  );
}

export function ToCoverSection() {
  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="font-semibold text-sm text-foreground">To Cover / Buy — SKU Breakdown</span>
        <span className="text-xs font-medium text-muted-foreground bg-muted px-2.5 py-1 rounded-full">
          950 units total
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs text-muted-foreground border-b border-border">
              {["SKU", "Description", "Key", "Bucket", "PSO", "SiH", "COW", "To Cover", "Pending SOs"].map((h) => (
                <th key={h} className="text-left py-2 pr-4 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.sku} className="border-b border-border/50 hover:bg-muted/50 transition-colors">
                <td className="py-2.5 pr-4 font-mono text-xs">{r.sku}</td>
                <td className="py-2.5 pr-4">{r.desc}</td>
                <td className="py-2.5 pr-4"><KeyBadge level={r.key} /></td>
                <td className="py-2.5 pr-4"><BucketBadge bucket={r.bucket} /></td>
                <td className="py-2.5 pr-4">{r.pso}</td>
                <td className="py-2.5 pr-4">{r.sih}</td>
                <td className="py-2.5 pr-4">{r.cow || "—"}</td>
                <td className="py-2.5 pr-4">
                  <span className="text-destructive font-semibold">{r.toCover}</span>
                </td>
                <td className="py-2.5 pr-4">
                  <span className="bg-primary/10 text-primary text-xs px-2 py-0.5 rounded-full font-medium">
                    {r.pendingSOs}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
