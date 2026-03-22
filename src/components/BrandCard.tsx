const BrandCard = ({ name, qty3, qty6, pending }) => {
  return (
    <div className="bg-card border rounded-lg p-4">
      <h4 className="font-medium text-foreground">{name}</h4>
      <div className="text-sm text-muted-foreground mt-2">
        <p>3M Qty: {qty3}</p>
        <p>6M Qty: {qty6}</p>
        <p className="text-warning-foreground font-medium">Pending SO: {pending}</p>
      </div>
    </div>
  );
};

export default BrandCard;
