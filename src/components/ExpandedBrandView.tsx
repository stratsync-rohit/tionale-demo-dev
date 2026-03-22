import SectionCard from "./SectionCard";
import Chip from "./Chip";

const ExpandedBrandView = () => {
  return (
    <div className="bg-muted p-4 space-y-6">
      {/* Pending SOs */}
      <div>
        <h3 className="text-xs font-semibold text-warning-foreground mb-2">
          ⚠ PENDING SOS — 0–30 DAYS
        </h3>
        <SectionCard
          headers={["Order", "Customer", "SKU", "Qty", "Expiry", "Bucket"]}
          rows={[["ORD-5501", "Duty Free DXB", "CD-SAU-50", "400", "2026-02-10", "0–30 days"],["ORD-5510", "Rivoli Group", "CD-SAU-30", "250", "2026-02-24", "0–30 days"]]}
        />
      </div>
      {/* COW Details */}
      <SectionCard
        title="COW DETAILS"
        headers={["SKU", "Description", "Units", "Value", "ETA", "WH"]}
        rows={[["CD-SAU-30", "Sauvage EDT 30ml", "120", "$14,220", "2026-03-05", "Dubai Main"]]}
      />
      {/* Confirmed */}
      <SectionCard
        title="CONFIRMED POS (2)"
        headers={["SKU", "Description", "Units", "Value", "WH"]}
        rows={[["CD-SAU-30", "Sauvage EDT 30ml", "200", "$23,700", "Dubai Main"],["CD-SAU-50", "Sauvage EDT 50ml", "150", "$21,750", "Dubai Main"]]}
      />
      {/* Bottom Cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-card border rounded-lg p-4">
          <h4 className="text-xs text-muted-foreground mb-2">KEY CUSTOMERS</h4>
          <div className="flex flex-wrap gap-2">
            <Chip text="Duty Free DXB" />
            <Chip text="Paris Gallery LLC" />
            <Chip text="Rivoli Group" />
            <Chip text="Al Shaya Perfumes" />
            <Chip text="Faces Beauty Stores" />
          </div>
        </div>
        <div className="bg-card border rounded-lg p-4">
          <h4 className="text-xs text-muted-foreground mb-2">KEY SUPPLIERS</h4>
          <div className="flex gap-2">
            <Chip text="LVMH Distribution" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpandedBrandView;
