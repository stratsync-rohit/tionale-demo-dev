import React from "react";
import { Package, AlertTriangle } from "lucide-react";

interface PendingCardProps {
  type: "SO" | "PO";
  loading: boolean;
  value: number | undefined;
  valueTitle?: string;
  count: number | undefined;
}

const PendingCard: React.FC<PendingCardProps> = ({
  type,
  loading,
  value,
  valueTitle,
  count,
}) => {
  const icon =
    type === "SO" ? <Package /> : <AlertTriangle />;

  return (
    <div className="rounded-xl border border-border/60 bg-card px-4 py-3 shadow-sm hover:shadow-md hover:border-border transition-all flex flex-col gap-2">

      {/* HEADER */}
      {valueTitle && (
        <div className="flex items-center justify-between">

          {/* LEFT */}
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center text-muted-foreground">
              {React.cloneElement(icon as React.ReactElement, {
                size: 14,
                strokeWidth: 1.8,
              })}
            </div>

            <span className="text-xs text-muted-foreground font-medium leading-tight">
              {valueTitle}
            </span>
          </div>

          {/* RIGHT BADGE */}
          {count !== undefined && (
            <span className="inline-flex items-center justify-center min-w-[26px] h-6 px-2 rounded-full bg-muted text-[11px] font-semibold border text-foreground">
              {count}
            </span>
          )}

        </div>
      )}

      {/* VALUE */}
      <div className="leading-none">
        <span className="text-[20px] font-semibold text-foreground tracking-tight">
          {loading
            ? "Loading..."
            : value !== undefined
            ? value.toLocaleString("en-US", {
                style: "currency",
                currency: "USD",
                maximumFractionDigits: 2,
              })
            : "-"}
        </span>
      </div>

    </div>
  );
};

export default PendingCard;