import ExpandableTable from "../components/ExpandableTable";
import {
  Tags,
  AlertTriangle,
  TrendingUp,
  Package,
  Clock3,
  ShoppingCart,
} from "lucide-react";

/* ---------------- DATA ---------------- */

type Customer = {
  id: string;
  name: string;
  key: string;
  q3: string;
  q6: string;
  csat: number;
  ship: number;
  ytd: string;
  pending: string;
  price: string;
  blocker: string;
};

const data: Customer[] = [
  {
    id: "1",
    name: "Faces Beauty Stores",
    key: "M",
    q3: "1,800",
    q6: "4,200",
    csat: 85,
    ship: 82,
    ytd: "$390,000",
    pending: "$48,200",
    price: "+1.9%",
    blocker: "",
  },
];

/* ---------------- PAGE ---------------- */

const CustomerPage = () => {
  return (
    <div className="min-h-screen p-3 sm:p-4 bg-background text-foreground text-sm">

      {/* HEADER */}
      <h1 className="mb-3 text-lg sm:text-xl font-semibold">
        Customer Report
      </h1>

      <div className="w-full overflow-x-auto rounded-lg border">

        <ExpandableTable
          data={data}
          getRowId={(i) => i.id}

          columns={[
            { key: "name", label: "Customer" },

            {
              key: "key",
              label: "Key",
              render: (i) => (
                <span className="rounded-full px-1.5 py-0.5 text-[10px] bg-warning/20">
                  {i.key}
                </span>
              ),
            },

            { key: "q3", label: "3M", className: "text-right" },
            { key: "q6", label: "6M", className: "text-right" },

            {
              key: "csat",
              label: "CSAT",
              className: "text-right",
              render: (i) => (
                <span className="font-semibold text-success text-xs">
                  {i.csat}
                </span>
              ),
            },

            {
              key: "ship",
              label: "Ship",
              className: "text-right",
              render: (i) => (
                <span className="font-semibold text-warning text-xs">
                  {i.ship}
                </span>
              ),
            },

            { key: "ytd", label: "YTD", className: "text-right" },
            { key: "pending", label: "Pending", className: "text-right" },

            {
              key: "price",
              label: "Δ",
              className: "text-right",
              render: (i) => (
                <span className="text-success text-xs">
                  {i.price}
                </span>
              ),
            },

            { key: "blocker", label: "Block", className: "text-right" },
          ]}

          /* 🔥 EXPANDED */
          renderExpanded={(item) => (
            <div className="space-y-4">

              {/* KEY BRANDS */}
              <div>
                <h3 className="mb-1 flex items-center gap-1.5 text-xs font-semibold">
                  <Tags className="h-3.5 w-3.5" />
                  KEY BRANDS
                </h3>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">

                  {["Hugo Boss", "Christian Dior", "Bulgari"].map((b) => (
                    <div key={b} className="rounded-lg border p-3 text-xs">
                      <h4 className="font-semibold">{b}</h4>
                      <p>3M: 900</p>
                      <p>6M: 2,100</p>
                      <p className="text-warning">Pending $24k</p>
                    </div>
                  ))}

                </div>
              </div>

              {/* EXPIRING */}
              <div>
                <h3 className="mb-1 flex items-center gap-1.5 text-xs font-semibold">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  EXPIRING SO
                </h3>

                <div className="overflow-x-auto rounded-lg border">
                  <table className="w-full text-xs min-w-[600px]">
                    <thead className="bg-muted text-muted-foreground">
                      <tr>
                        <th className="px-2 py-2 text-left font-medium">Order</th>
                        <th className="px-2 py-2 text-left font-medium">SKU</th>
                        <th className="px-2 py-2 text-left font-medium">Desc</th>
                        <th className="px-2 py-2 text-right font-medium">Qty</th>
                        <th className="px-2 py-2 text-right font-medium">Expiry</th>
                        <th className="px-2 py-2 text-right font-medium">Bucket</th>
                      </tr>
                    </thead>

                    <tbody>
                      <tr className="border-t">
                        <td className="px-2 py-2 text-left">ORD-5515</td>
                        <td className="px-2 py-2 text-left">BV-AQA-30</td>
                        <td className="px-2 py-2 text-left">Aqva</td>
                        <td className="px-2 py-2 text-right">180</td>
                        <td className="px-2 py-2 text-right">2026-02-28</td>
                        <td className="px-2 py-2 text-right text-destructive">0-30d</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* VELOCITY */}
              <div className="rounded-lg border p-3 text-xs">
                <h3 className="mb-1 flex items-center gap-1.5 font-semibold">
                  <TrendingUp className="h-3.5 w-3.5" />
                  VELOCITY
                </h3>
                Hugo Boss → +12.5% → $182k
              </div>

              {/* KEY SKUS */}
              <div>
                <h3 className="mb-1 flex items-center gap-1.5 text-xs font-semibold">
                  <Package className="h-3.5 w-3.5" />
                  KEY SKUS
                </h3>

                <div className="overflow-x-auto rounded-lg border">
                  <table className="w-full text-xs min-w-[500px]">
                    <tbody>
                      <tr className="border-t">
                        <td className="p-2">HB-BTL-30</td>
                        <td>Boss 30ml</td>
                        <td>500</td>
                        <td>1,100</td>
                        <td>$12k</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-2">BV-AQA-50</td>
                        <td>Aqva 50ml</td>
                        <td>300</td>
                        <td>700</td>
                        <td>$6k</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* SIMPLE CARDS */}
              <div className="grid gap-3 sm:grid-cols-2">

                <div className="rounded-lg border p-3 text-xs">
                  <h3 className="mb-1 flex items-center gap-1.5 font-semibold">
                    <Clock3 className="h-3.5 w-3.5" />
                    PENDING
                  </h3>
                  ORD-5515 → COVERED
                </div>

                <div className="rounded-lg border p-3 text-xs">
                  <h3 className="mb-1 flex items-center gap-1.5 font-semibold">
                    <ShoppingCart className="h-3.5 w-3.5" />
                    TO BUY
                  </h3>
                  Need 20 units
                </div>

              </div>

            </div>
          )}
        />
      </div>
    </div>
  );
};

export default CustomerPage;