const StatCard = ({ title, value, subtitle, color, count }) => {
  return (
    <div className={`rounded-xl border p-5 bg-card shadow-sm ${color}`}>
      <div className="flex justify-between items-start">
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        <span className="text-xs px-2 py-1 rounded-full bg-muted-foreground text-background">
          {count}
        </span>
      </div>
      <p className="text-lg font-bold mt-2 text-foreground">{value}</p>
      <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>
    </div>
  );
};

export default StatCard;
