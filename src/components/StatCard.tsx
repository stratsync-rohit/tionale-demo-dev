import React from "react";

type StatCardProps = {
  title: string;
  value: string;
  subtitle?: string;
  count?: string;
  icon?: React.ReactNode;
};

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  count,
  icon,
}) => {
  return (
    <div className="relative rounded-xl border border-border/60 bg-card px-3 py-2.5 shadow-sm hover:shadow-md hover:border-border transition-all flex flex-col gap-2">
      
      {/* 🔘 Count Badge */}
      {count && (
        <div className="absolute top-2 right-2 flex h-6 min-w-[26px] items-center justify-center rounded-full bg-muted text-xs font-semibold text-foreground border">
          {count}
        </div>
      )}

      {/* 🧠 Title + Icon */}
      <div className="flex items-center gap-2 pr-7">
        {icon && (
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-muted text-muted-foreground">
            {icon}
          </div>
        )}
        <p className="text-xs font-medium text-muted-foreground tracking-tight">
          {title}
        </p>
      </div>

      {/* 💰 Value (MAIN FOCUS) */}
      <div className="leading-none">
        <span className="text-base sm:text-lg font-semibold text-foreground tracking-tight">
          {value}
        </span>
      </div>

      
    </div>
  );
};

export default StatCard;