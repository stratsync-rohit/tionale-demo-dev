import BrandCard from "./BrandCard";
import SectionTable from "./SectionTable";

const ExpandedCustomerView = () => {
  return (
    <div className="bg-muted p-4 space-y-6">
      {/* Key Brands */}
      <div>
        <h3 className="text-xs font-semibold text-muted-foreground mb-3">
          KEY BRANDS PURCHASED
        </h3>
        <div className="grid grid-cols-3 gap-4">
          <BrandCard name="Christian Dior" qty3={1600} qty6={3800} pending="$68,000" />
          <BrandCard name="Hugo Boss" qty3={1200} qty6={2800} pending="$38,500" />
          <BrandCard name="Bulgari" qty3={400} qty6={800} pending="$18,000" />
        </div>
      </div>
      {/* Expiring Orders */}
      <SectionTable
        title="EXPIRING SALES ORDERS"
        headers={["Order ID", "SKU", "Description", "Qty", "Expiry", "Bucket"]}
        rows={[["ORD-5502", "HB-BTL-100", "Boss Bottled EDT 100ml", "120", "2026-02-08", "0-30 days"]]}
      />
      {/* Velocity */}
      <SectionTable
        title="VELOCITY-BASED SUGGESTIONS"
        headers={["Brand", "Last Vol.", "Growth", "Projected Vol.", "Projected Value"]}
        rows={[
          ["Christian Dior", "1600", "+14.3%", "1829", "$539,555"],
          ["Hugo Boss", "1200", "+14.3%", "1371", "$253,635"],
        ]}
      />
    </div>
  );
};

export default ExpandedCustomerView;
