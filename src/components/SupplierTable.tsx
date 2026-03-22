import SupplierRow from "./SupplierRow";

const data = [
  {
    name: "LVMH Distribution",
    geo: "France",
    reliability: "H",
    items: "H",
    value: "$1,596,400",
    ppo: "$385,000",
    cpo: "$299,000",
    cow: "$182,000",
    score: "94%",
    ship: "18d",
  },
  {
    name: "Bulgari MEA",
    geo: "Italy",
    reliability: "M",
    items: "L",
    value: "$874,400",
    ppo: "$142,000",
    cpo: "$88,000",
    cow: "$62,000",
    score: "72%",
    ship: "25d",
  },
];

const SupplierTable = () => {
  return (
    <div className="bg-card border rounded-xl">
      <table className="w-full text-sm">
        <thead className="border-b text-muted-foreground">
          <tr>
            <th className="p-4 text-left">Supplier</th>
            <th>Geo</th>
            <th>Reliability</th>
            <th>Key Items</th>
            <th>Business Value</th>
            <th>PPO</th>
            <th>CPO</th>
            <th>COW</th>
            <th>Mat. Score</th>
            <th>Ship Time</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, i) => (
            <SupplierRow key={i} item={item} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SupplierTable;
