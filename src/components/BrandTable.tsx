import BrandRow from "./BrandRow";

const data = [
  {
    name: "Christian Dior",
    reliability: "H",
    skus: 4,
    sih: 930,
    cow: 120,
    avail: 1010,
    clear: "-",
    cover: "-",
    ppo: "$385,000",
    cpo: "$299,000",
    score: "94%",
  },
  {
    name: "Bulgari",
    reliability: "M",
    skus: 4,
    sih: 1500,
    cow: 80,
    avail: 1520,
    clear: "4",
    cover: "-",
    ppo: "$142,000",
    cpo: "$88,000",
    score: "72%",
  },
];

const BrandTable = () => {
  return (
    <div className="bg-card border rounded-xl">
      <table className="w-full text-sm">
        <thead className="border-b text-muted-foreground">
          <tr>
            <th className="p-4 text-left">Brand</th>
            <th>Reliability</th>
            <th>SKUs</th>
            <th>SiH</th>
            <th>COW</th>
            <th>True Avail.</th>
            <th>To Clear</th>
            <th>To Cover</th>
            <th>PPO</th>
            <th>CPO</th>
            <th>Mat. Score</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, i) => (
            <BrandRow key={i} item={item} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BrandTable;
