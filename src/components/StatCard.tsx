import React from "react";

type StatCardProps = {
  title: string;
  value: string;
  subtitle?: string;
  count?: string;
  icon?: React.ReactNode;
  variant?: "red" | "yellow" | "green" | "default";
};

const variantStyles = {
  red: {
    card: "border-red-200 bg-red-50",
    badge: "bg-red-100 text-red-600 border-red-200",
    icon: "bg-red-100 text-red-600",
  },
  yellow: {
    card: "border-yellow-200 bg-[#F59F0A0D]",
    badge: "bg-yellow-100 text-yellow-600 border-yellow-200",
    icon: "bg-yellow-100 text-yellow-600",
  },
  green: {
    card: "border-green-200 bg-green-50",
    badge: "bg-green-100 text-green-600 border-green-200",
    icon: "bg-green-100 text-green-600",
  },
  default: {
    card: "border-gray-200 bg-white",
    badge: "bg-gray-100 text-gray-700 border-gray-200",
    icon: "bg-gray-100 text-gray-600",
  },
};

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  
  count,
  icon,
  variant = "default",
}) => {
  const styles = variantStyles[variant];

  return (
    <div
    className={`relative rounded-xl px-3.5 py-3 shadow-sm transition-all hover:shadow-md border ${styles.card}`}
  >
  
      {count && (
        <div
          className={`absolute top-3 right-2 flex items-center justify-center min-w-[24px] h-5 px-1.5 rounded-full text-[10px] font-semibold border ${styles.badge}`}
        >
          {count}
        </div>
      )}
  
    
    <div className="flex items-center gap-2 pr-6">
    {icon && (
  <div className={styles.icon}>
    {React.cloneElement(icon as React.ReactElement, { size: 14 })}
  </div>
)}
  
      <p className="text-sm font-medium text-gray-700 leading-tight">
        {title}
      </p>
    </div>
  

    <div className="mt-2 text-[18px] font-semibold text-gray-900 leading-none">
      {value}
    </div>
  </div>
  );
};

export default StatCard;