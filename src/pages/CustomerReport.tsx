import ExpandableTable from "../components/ExpandableTable";
import { Button } from "../components/ui/button";
import {
  Tags,
  AlertTriangle,
  TrendingUp,
  Package,
  Clock3,
  ShoppingCart,
  Users,
  Download,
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
    <div className="customer-report-page">

      {/* HEADER */}
      <div className="customer-report-header">
        <h1 className="customer-report-title">
          <Users className="h-5 w-5 text-muted-foreground" />
          Customer Report
        </h1>

        <Button type="button" variant="outline" size="sm" className="text-xs">
          <Download className="h-3.5 w-3.5" />
          Export
        </Button>
      </div>

      <div className="customer-report-wrap">

        <ExpandableTable
          data={data}
          getRowId={(i) => i.id}

          columns={[
            { key: "name", label: "Customer" },

            {
              key: "key",
              label: "Key",
              render: (i) => (
                <span className="customer-report-key-badge">
                  {i.key}
                </span>
              ),
            },

            { key: "q3", label: "3M", className: "customer-report-col-right" },
            { key: "q6", label: "6M", className: "customer-report-col-right" },

            {
              key: "csat",
              label: "CSAT",
              className: "customer-report-col-right",
              render: (i) => (
                <span className="customer-report-metric-positive">
                  {i.csat}
                </span>
              ),
            },

            {
              key: "ship",
              label: "Ship",
              className: "customer-report-col-right",
              render: (i) => (
                <span className="customer-report-metric-warning">
                  {i.ship}
                </span>
              ),
            },

            { key: "ytd", label: "YTD", className: "customer-report-col-right" },
            { key: "pending", label: "Pending", className: "customer-report-col-right" },

            {
              key: "price",
              label: "Δ",
              className: "customer-report-col-right",
              render: (i) => (
                <span className="customer-report-delta">
                  {i.price}
                </span>
              ),
            },

            { key: "blocker", label: "Block", className: "customer-report-col-right" },
          ]}

          /* 🔥 EXPANDED */
          renderExpanded={(item) => (
            <div className="customer-report-expand-wrap">

              {/* KEY BRANDS */}
              <div>
                <h3 className="customer-report-section-title">
                  <Tags className="h-3.5 w-3.5" />
                  KEY BRANDS
                </h3>

                <div className="customer-report-brand-grid">

                  {["Hugo Boss", "Christian Dior", "Bulgari"].map((b) => (
                    <div key={b} className="customer-report-brand-card">
                      <h4 className="customer-report-brand-title">{b}</h4>
                      <p>3M: 900</p>
                      <p>6M: 2,100</p>
                      <p className="customer-report-brand-warning">Pending $24k</p>
                    </div>
                  ))}

                </div>
              </div>

              {/* EXPIRING */}
              <div>
                <h3 className="customer-report-section-title">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  EXPIRING SO
                </h3>

                <div className="customer-report-expiring-wrap">
                  <table className="customer-report-expiring-table">
                    <thead className="customer-report-table-head">
                      <tr>
                        <th className="customer-report-th">Order</th>
                        <th className="customer-report-th">SKU</th>
                        <th className="customer-report-th">Desc</th>
                        <th className="customer-report-th-right">Qty</th>
                        <th className="customer-report-th-right">Expiry</th>
                        <th className="customer-report-th-right">Bucket</th>
                      </tr>
                    </thead>

                    <tbody>
                      <tr className="customer-report-table-row">
                        <td className="customer-report-td-left">ORD-5515</td>
                        <td className="customer-report-td-left">BV-AQA-30</td>
                        <td className="customer-report-td-left">Aqva</td>
                        <td className="customer-report-td-right">180</td>
                        <td className="customer-report-td-right">2026-02-28</td>
                        <td className="customer-report-td-right-danger">0-30d</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* VELOCITY */}
              <div className="customer-report-velocity-card">
                <h3 className="customer-report-expand-card-title">
                  <TrendingUp className="h-3.5 w-3.5" />
                  VELOCITY
                </h3>
                Hugo Boss → +12.5% → $182k
              </div>

              {/* KEY SKUS */}
              <div>
                <h3 className="customer-report-section-title">
                  <Package className="h-3.5 w-3.5" />
                  KEY SKUS
                </h3>

                <div className="customer-report-keysku-wrap">
                  <table className="customer-report-keysku-table">
                    <tbody>
                      <tr className="customer-report-table-row">
                        <td className="customer-report-keysku-cell">HB-BTL-30</td>
                        <td className="customer-report-keysku-value-cell">Boss 30ml</td>
                        <td className="customer-report-keysku-value-cell">500</td>
                        <td className="customer-report-keysku-value-cell">1,100</td>
                        <td className="customer-report-keysku-value-cell">$12k</td>
                      </tr>
                      <tr className="customer-report-table-row">
                        <td className="customer-report-keysku-cell">BV-AQA-50</td>
                        <td className="customer-report-keysku-value-cell">Aqva 50ml</td>
                        <td className="customer-report-keysku-value-cell">300</td>
                        <td className="customer-report-keysku-value-cell">700</td>
                        <td className="customer-report-keysku-value-cell">$6k</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* SIMPLE CARDS */}
              <div className="customer-report-split-cards">

                <div className="customer-report-simple-card">
                  <h3 className="customer-report-expand-card-title">
                    <Clock3 className="h-3.5 w-3.5" />
                    PENDING
                  </h3>
                  ORD-5515 → COVERED
                </div>

                <div className="customer-report-simple-card">
                  <h3 className="customer-report-expand-card-title">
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