const SectionHeader = ({ title, count, icon }) => {
  return (
    <div className="flex justify-between items-center mb-4">
      <h2 className="font-semibold text-foreground flex items-center gap-2">
        {icon} {title}
      </h2>
      <span className="bg-muted px-2 py-1 rounded-full text-sm text-muted-foreground">
        {count}
      </span>
    </div>
  );
};

export default SectionHeader;
