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
    <div className="bg-card border rounded-xl overflow-x-auto">
      <table className="w-full min-w-[700px] text-sm">
        <thead className="border-b text-muted-foreground">
          <tr>
            <th className="p-4 text-left min-w-[120px]">Supplier</th>
            <th className="min-w-[80px]">Geo</th>
            <th className="min-w-[100px]">Reliability</th>
            <th className="min-w-[100px]">Key Items</th>
            <th className="min-w-[120px]">Business Value</th>
            <th className="min-w-[80px]">PPO</th>
            <th className="min-w-[80px]">CPO</th>
            <th className="min-w-[80px]">COW</th>
            <th className="min-w-[100px]">Mat. Score</th>
            <th className="min-w-[90px]">Ship Time</th>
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
