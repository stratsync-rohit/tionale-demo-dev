import SectionCard from "./SectionCard";

const ExpandedSupplierView = () => {
  return (
    <div className="bg-muted p-4 space-y-6">
      {/* Reliability Index */}
      <div className="rounded-lg p-4 flex justify-between" style={{ background: '#29A3561A', border: 'none' }}>
        <div>
          <p className="text-xs text-neutral-800 font-semibold">
            SUPPLIER RELIABILITY INDEX
          </p>
          <p className="text-sm text-neutral-700">
            Consolidated avg. materialization across 1 brand
          </p>
        </div>
        <p className="text-xl font-semibold" style={{ color: '#29A256' }}>94%</p>
      </div>
      {/* Top Brands */}
      <SectionCard
        title="TOP BRANDS"
        headers={["Brand", "Reliability", "Key Items", "PPO", "CPO", "COW", "Mat. Score", "Ship Time"]}
        rows={[["Christian Dior", "H", "H", "$385,000", "$299,000", "$182,000", "94%", "18d"]]}
      />
      {/* Expiring POS */}
      <div className="border rounded-lg p-4" style={{ background: '#FEE2E2', borderColor: '#FCA5A5' }}>
        <div className="flex justify-between mb-2">
          <h3 className="text-sm font-semibold text-destructive-foreground">
            EXPIRING POS — STAGNANT &gt;14 DAYS
          </h3>
          <span className="text-xs text-destructive-foreground">2 POs at risk</span>
        </div>
        <SectionCard
          headers={["SKU", "Description", "Units", "Value", "Days Stagnant"]}
          rows={[["CD-SAU-30", "Sauvage EDT 30ml", "200", "$23,700", "40d"],["CD-SAU-50", "Sauvage EDT 50ml", "150", "$21,750", "38d"]]}
        />
      </div>
      {/* COW Details */}
      <SectionCard
        title="COW DETAILS"
        headers={["SKU", "Description", "Units", "Value", "ETA"]}
        rows={[["CD-SAU-30", "Sauvage EDT 30ml", "120", "$14,220", "2026-03-05"]]}
      />
      {/* Confirmed POs */}
      <SectionCard
        title="CONFIRMED POS"
        headers={["SKU", "Description", "Units", "Value"]}
        rows={[["CD-SAU-30", "Sauvage EDT 30ml", "200", "$23,700"],["CD-SAU-50", "Sauvage EDT 50ml", "150", "$21,750"]]}
      />
      {/* Buying History */}
      <SectionCard
        title="QUARTERLY BUYING HISTORY"
        headers={["Brand", "Quarter", "Volume", "Value"]}
        rows={[["Christian Dior", "Q1 2025", "5,200", "$624,000"],["Christian Dior", "Q2 2025", "6,100", "$756,400"],["Christian Dior", "Q3 2025", "7,400", "$940,800"]]}
      />
    </div>
  );
};

export default ExpandedSupplierView;
