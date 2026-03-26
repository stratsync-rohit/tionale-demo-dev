import React from "react";

type StatCardProps = {
  title: string;
  value: string;
  subtitle?: string;
  count?: string | number;
};

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  count,
}) => {
  return (
    <div className="relative rounded-lg border bg-card p-3 sm:p-4 shadow-sm hover:shadow-md transition">

      {/* COUNT BADGE */}
      {count && (
        <span className="absolute top-2 right-2 text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">
          {count}
        </span>
      )}

      {/* TITLE */}
      <p className="text-[10px] sm:text-xs text-muted-foreground font-medium">
        {title}
      </p>

      {/* VALUE */}
      <h3 className="text-sm sm:text-base font-semibold mt-1">
        {value}
      </h3>

      {/* SUBTITLE */}
      {subtitle && (
        <p className="text-[10px] sm:text-xs text-muted-foreground mt-1">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default StatCard;