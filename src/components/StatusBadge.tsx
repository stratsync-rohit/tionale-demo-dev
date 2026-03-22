const StatusBadge = ({ value }) => {
  const styles = {
    H: "bg-success text-success-foreground",
    M: "bg-warning text-warning-foreground",
    L: "bg-muted text-muted-foreground",
  };
  return (
    <span className={`px-2 py-1 rounded-full text-xs ${styles[value]}`}>
      {value}
    </span>
  );
};

export default StatusBadge;
