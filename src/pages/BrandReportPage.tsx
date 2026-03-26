import ExpandableTable from "../components/ExpandableTable";
import { AlertTriangle, Truck, PackageCheck, Users, Building2 } from "lucide-react";

/* ---------------- DATA ---------------- */

type Brand = {
  id: string;
  name: string;
  reliability: string;
  skus: number;
  sih: number;
  cow: number;
  avail: number;
  ppo: string;
  cpo: string;
  score: string;
};

const data: Brand[] = [
  {
    id: "1",
    name: "Christian Dior",
    reliability: "H",
    skus: 4,
    sih: 930,
    cow: 120,
    avail: 1010,
    ppo: "$385,000",
    cpo: "$299,000",
    score: "94%",
  },
];

/* ---------------- PAGE ---------------- */

const BrandPage = () => {
  return (
    <div className="min-h-screen p-3 sm:p-4 bg-background text-foreground text-sm">

      {/* HEADER */}
      <h1 className="mb-3 text-lg sm:text-xl font-semibold">
        Brand Report
      </h1>

      <div className="w-full overflow-x-auto rounded-lg border">

        <ExpandableTable
          data={data}
          getRowId={(i) => i.id}

          columns={[
            { key: "name", label: "Brand" },

            {
              key: "reliability",
              label: "Reliability",
              render: (i) => (
                <span className="rounded-full px-1.5 py-0.5 text-[10px] bg-success/20 text-success">
                  {i.reliability}
                </span>
              ),
            },

            { key: "skus", label: "SKUs", className: "text-right" },
            { key: "sih", label: "SiH", className: "text-right" },
            { key: "cow", label: "COW", className: "text-right" },
            { key: "avail", label: "Avail", className: "text-right" },

            { key: "ppo", label: "PPO", className: "text-right" },
            { key: "cpo", label: "CPO", className: "text-right" },

            {
              key: "score",
              label: "Score",
              className: "text-right",
              render: (i) => (
                <span className="font-semibold text-success text-xs">
                  {i.score}
                </span>
              ),
            },
          ]}

          /* 🔥 EXPANDED */
          renderExpanded={(item) => (
            <div className="space-y-4">

              {/* PENDING SOS */}
              <div>
                <h3 className="mb-1 flex items-center gap-1.5 text-xs font-semibold">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  PENDING SOS
                </h3>

                <div className="overflow-x-auto rounded-lg border">
                  <table className="w-full text-xs min-w-[600px]">
                    <thead className="bg-muted text-muted-foreground">
                      <tr>
                        <th className="px-2 py-2 text-left font-medium">Order</th>
                        <th className="px-2 py-2 text-left font-medium">Customer</th>
                        <th className="px-2 py-2 text-left font-medium">SKU</th>
                        <th className="px-2 py-2 text-right font-medium">Qty</th>
                        <th className="px-2 py-2 text-right font-medium">Expiry</th>
                        <th className="px-2 py-2 text-right font-medium">Bucket</th>
                      </tr>
                    </thead>

                    <tbody>
                      <tr className="border-t">
                        <td className="px-2 py-2 text-left">ORD-5501</td>
                        <td className="px-2 py-2 text-left">Duty Free DXB</td>
                        <td className="px-2 py-2 text-left">CD-SAU-50</td>
                        <td className="px-2 py-2 text-right">400</td>
                        <td className="px-2 py-2 text-right">2026-02-10</td>
                        <td className="px-2 py-2 text-right text-destructive">0-30d</td>
                      </tr>

                      <tr className="border-t">
                        <td className="px-2 py-2 text-left">ORD-5510</td>
                        <td className="px-2 py-2 text-left">Rivoli Group</td>
                        <td className="px-2 py-2 text-left">CD-SAU-30</td>
                        <td className="px-2 py-2 text-right">250</td>
                        <td className="px-2 py-2 text-right">2026-02-24</td>
                        <td className="px-2 py-2 text-right text-destructive">0-30d</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* COW + CONFIRMED */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                <div className="rounded-lg border p-3 text-xs">
                  <h3 className="mb-1 flex items-center gap-1.5 font-semibold">
                    <Truck className="h-3.5 w-3.5" />
                    COW
                  </h3>
                  CD-SAU-30 → 120 units → $14,220
                </div>

                <div className="rounded-lg border p-3 text-xs">
                  <h3 className="mb-1 flex items-center gap-1.5 font-semibold">
                    <PackageCheck className="h-3.5 w-3.5" />
                    CONFIRMED
                  </h3>
                  CD-SAU-50 → $21,750
                </div>

              </div>

              {/* CONFIRMED TABLE */}
              <div>
                <h3 className="mb-1 text-xs font-semibold">
                  CONFIRMED POS
                </h3>

                <div className="overflow-x-auto rounded-lg border">
                  <table className="w-full text-xs min-w-[500px]">
                    <thead className="bg-muted text-muted-foreground">
                      <tr>
                        <th className="px-4 py-2 text-left font-medium">SKU</th>
                        <th className="px-4 py-2 text-left font-medium">Description</th>
                        <th className="px-4 py-2 text-right font-medium">Units</th>
                        <th className="px-4 py-2 text-right font-medium">Value</th>
                        <th className="px-4 py-2 text-right font-medium">Warehouse</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t">
                        <td className="px-4 py-2 text-left">CD-SAU-30</td>
                        <td className="px-4 py-2 text-left">Sauvage 30ml</td>
                        <td className="px-4 py-2 text-right">200</td>
                        <td className="px-4 py-2 text-right">$23k</td>
                        <td className="px-4 py-2 text-right">Dubai</td>
                      </tr>

                      <tr className="border-t">
                        <td className="px-4 py-2 text-left">CD-SAU-50</td>
                        <td className="px-4 py-2 text-left">Sauvage 50ml</td>
                        <td className="px-4 py-2 text-right">150</td>
                        <td className="px-4 py-2 text-right">$21k</td>
                        <td className="px-4 py-2 text-right">Dubai</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* TAGS */}
              <div className="grid gap-3 sm:grid-cols-2">

                <div className="rounded-lg border p-3 text-xs">
                  <h3 className="mb-2 flex items-center gap-1.5 font-semibold">
                    <Users className="h-3.5 w-3.5" />
                    CUSTOMERS
                  </h3>

                  <div className="flex flex-wrap gap-1">
                    <span className="rounded-full px-2 py-0.5 text-[10px] bg-secondary">
                      DXB
                    </span>
                    <span className="rounded-full px-2 py-0.5 text-[10px] bg-secondary">
                      Paris
                    </span>
                    <span className="rounded-full px-2 py-0.5 text-[10px] bg-secondary">
                      Rivoli
                    </span>
                  </div>
                </div>

                <div className="rounded-lg border p-3 text-xs">
                  <h3 className="mb-2 flex items-center gap-1.5 font-semibold">
                    <Building2 className="h-3.5 w-3.5" />
                    SUPPLIER
                  </h3>

                  <span className="rounded-full px-2 py-0.5 text-[10px] bg-secondary">
                    LVMH
                  </span>
                </div>

              </div>

            </div>
          )}
        />
      </div>
    </div>
  );
};

export default BrandPage;