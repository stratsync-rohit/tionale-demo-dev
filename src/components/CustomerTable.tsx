import CustomerRow from "./CustomerRow";

const data = [
  {
    name: "Paris Gallery LLC",
    key: "H",
    qty3: 3200,
    qty6: 7400,
    csat: 92,
    ship: 88,
    ytd: "$798,000",
    pending: "$124,500",
    price: "+2.5%",
  },
  {
    name: "Faces Beauty Stores",
    key: "M",
    qty3: 1800,
    qty6: 4200,
    csat: 85,
    ship: 82,
    ytd: "$390,000",
    pending: "$48,200",
    price: "+1.9%",
  },
];

const CustomerTable = () => {
  return (
    <div className="bg-card rounded-xl border">
      <table className="w-full text-sm">
        <thead className="text-muted-foreground border-b">
          <tr>
            <th className="p-4 text-left">Customer</th>
            <th>Key</th>
            <th>3M Qty</th>
            <th>6M Qty</th>
            <th>CSAT</th>
            <th>Ship Score</th>
            <th>YTD Value</th>
            <th>Pending Orders</th>
            <th>Price Δ</th>
            <th>Blockers</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, i) => (
            <CustomerRow key={i} item={item} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CustomerTable;
