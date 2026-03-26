import ExpandableTable from "../components/ExpandableTable";
import { Button } from "../components/ui/button";
import {
  ShieldCheck,
  Tags,
  AlertTriangle,
  Truck,
  PackageCheck,
  History,
  Download,
} from "lucide-react";

/* ---------------- DATA ---------------- */

type Supplier = {
  id: string;
  name: string;
  geo: string;
  reliability: string;
  keyItems: string;
  business: string;
  ppo: string;
  cpo: string;
  cow: string;
  score: string;
  ship: string;
};

const data: Supplier[] = [
  {
    id: "1",
    name: "LVMH Distribution",
    geo: "France",
    reliability: "H",
    keyItems: "H",
    business: "$1,596,400",
    ppo: "$385,000",
    cpo: "$299,000",
    cow: "$182,000",
    score: "94%",
    ship: "18d",
  },
  {
    id: "2",
    name: "Bulgari MEA",
    geo: "Italy",
    reliability: "M",
    keyItems: "L",
    business: "$874,400",
    ppo: "$142,000",
    cpo: "$88,000",
    cow: "$62,000",
    score: "72%",
    ship: "25d",
  },
];

/* ---------------- PAGE ---------------- */

const SupplierPage = () => {
  return (
    <div className="min-h-screen bg-background text-foreground p-3 sm:p-4 text-sm">

      {/* HEADER */}
      <div className="mb-3 flex items-center justify-between gap-2">
        <h1 className="text-lg sm:text-xl font-semibold flex items-center gap-2">
          <Truck className="h-5 w-5 text-muted-foreground" />
          Supplier Report
        </h1>

        <Button type="button" variant="outline" size="sm" className="text-xs">
          <Download className="h-3.5 w-3.5" />
          Export
        </Button>
      </div>

      {/* TABLE WRAPPER (RESPONSIVE) */}
      <div className="w-full overflow-x-auto rounded-lg border">

        <ExpandableTable
          data={data}
          getRowId={(i) => i.id}

          columns={[
            { key: "name", label: "Supplier" },
            { key: "geo", label: "Geo" },

            {
              key: "reliability",
              label: "Reliability",
              render: (item) => (
                <span className="rounded-full px-1.5 py-0.5 text-[10px] bg-success/20 text-success">
                  {item.reliability}
                </span>
              ),
            },

            {
              key: "keyItems",
              label: "Key Items",
              render: (item) => (
                <span className="rounded-full px-1.5 py-0.5 text-[10px] bg-success/20 text-success">
                  {item.keyItems}
                </span>
              ),
            },

            { key: "business", label: "Business" },
            { key: "ppo", label: "PPO" },
            { key: "cpo", label: "CPO" },
            { key: "cow", label: "COW" },

            {
              key: "score",
              label: "Score",
              render: (item) => (
                <span className="font-semibold text-success text-xs">
                  {item.score}
                </span>
              ),
            },

            { key: "ship", label: "Ship" },
          ]}

          /* 🔥 EXPANDED */
          renderExpanded={(item) => (
            <div className="space-y-4">

              {/* RELIABILITY */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 rounded-lg border p-3 bg-success/10 border-success/30">
                <div>
                  <h3 className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    SUPPLIER RELIABILITY
                  </h3>
                  <p className="text-[10px] text-muted-foreground">
                    Avg materialization
                  </p>
                </div>

                <div className="text-lg font-bold text-success">
                  {item.score}
                </div>
              </div>

              {/* TOP BRANDS */}
              <div>
                <h3 className="mb-1 flex items-center gap-1.5 text-xs font-semibold">
                  <Tags className="h-3.5 w-3.5" />
                  TOP BRANDS
                </h3>

                <div className="overflow-x-auto rounded-lg border">
                  <table className="w-full text-xs min-w-[500px]">
                    <thead className="bg-muted text-muted-foreground">
                      <tr>
                        <th className="px-2 py-2 text-left font-medium">Brand</th>
                        <th className="px-2 py-2 text-center font-medium">Rel</th>
                        <th className="px-2 py-2 text-center font-medium">Items</th>
                        <th className="px-2 py-2 text-right font-medium">PPO</th>
                        <th className="px-2 py-2 text-right font-medium">CPO</th>
                        <th className="px-2 py-2 text-right font-medium">COW</th>
                        <th className="px-2 py-2 text-right font-medium">Score</th>
                        <th className="px-2 py-2 text-right font-medium">Ship</th>
                      </tr>
                    </thead>

                    <tbody>
                      <tr className="border-t">
                        <td className="px-2 py-2 text-left">Christian Dior</td>
                        <td className="px-2 py-2 text-center">H</td>
                        <td className="px-2 py-2 text-center">H</td>
                        <td className="px-2 py-2 text-right">$385k</td>
                        <td className="px-2 py-2 text-right">$299k</td>
                        <td className="px-2 py-2 text-right">$182k</td>
                        <td className="px-2 py-2 text-right font-semibold text-success">94%</td>
                        <td className="px-2 py-2 text-right">18d</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* EXPIRING */}
              <div className="rounded-lg border p-3 bg-destructive/10 border-destructive/30">
                <h3 className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-destructive">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  EXPIRING POS
                </h3>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs min-w-[400px]">
                    <thead className="text-muted-foreground">
                      <tr>
                        <th className="px-2 py-2 text-left font-medium">SKU</th>
                        <th className="px-2 py-2 text-left font-medium">Desc</th>
                        <th className="px-2 py-2 text-right font-medium">Units</th>
                        <th className="px-2 py-2 text-right font-medium">Value</th>
                        <th className="px-2 py-2 text-right font-medium">Days</th>
                      </tr>
                    </thead>

                    <tbody>
                      <tr className="border-t border-destructive/20">
                        <td className="px-2 py-2 text-left">CD-SAU-30</td>
                        <td className="px-2 py-2 text-left">Sauvage</td>
                        <td className="px-2 py-2 text-right">200</td>
                        <td className="px-2 py-2 text-right">$23k</td>
                        <td className="px-2 py-2 text-right text-destructive">44d</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* SIMPLE CARDS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                <div className="rounded-lg border p-3 text-xs">
                  <h3 className="mb-1 flex items-center gap-1.5 font-semibold">
                    <Truck className="h-3.5 w-3.5" />
                    COW
                  </h3>
                  CD-SAU-30 - $14,220
                </div>

                <div className="rounded-lg border p-3 text-xs">
                  <h3 className="mb-1 flex items-center gap-1.5 font-semibold">
                    <PackageCheck className="h-3.5 w-3.5" />
                    CONFIRMED
                  </h3>
                  CD-SAU-50 - $21,750
                </div>

              </div>

              {/* HISTORY */}
              <div>
                <h3 className="mb-1 flex items-center gap-1.5 text-xs font-semibold">
                  <History className="h-3.5 w-3.5" />
                  HISTORY
                </h3>

                <div className="overflow-x-auto rounded-lg border">
                  <table className="w-full text-xs min-w-[300px]">
                    <tbody>
                      <tr className="border-t">
                        <td className="p-2">Q1</td>
                        <td>5,200</td>
                        <td>$624k</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-2">Q2</td>
                        <td>6,100</td>
                        <td>$756k</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}
        />
      </div>
    </div>
  );
};

export default SupplierPage;