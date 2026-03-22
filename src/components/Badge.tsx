const Badge = ({ text, type }) => {
  const styles = {
    red: "bg-destructive text-destructive-foreground",
    yellow: "bg-warning text-warning-foreground",
    green: "bg-success text-success-foreground",
  };
  return (
    <span className={`px-2 py-1 text-xs rounded-full ${styles[type]}`}>
      {text}
    </span>
  );
};

export default Badge;
