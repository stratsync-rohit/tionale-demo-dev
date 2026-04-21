// import React from "react";
// import { Package, AlertTriangle } from "lucide-react";

// interface PendingCardProps {
//   type: "SO" | "PO";
//   loading: boolean;
//   value: number | undefined;
//   valueTitle?: string;
//   count: number | undefined;
//   countTitle?: string;
// }

// const PendingCard: React.FC<PendingCardProps> = ({
//   type,
//   loading,
//   value,
//   valueTitle,
//   count,
//   countTitle,
// }) => {
//   const icon =
//     type === "SO" ? <Package size={14} /> : <AlertTriangle size={14} />;

//   return (
//     <div className="relative rounded-lg border bg-card px-3 py-2 shadow-sm hover:shadow-md transition flex flex-col gap-1.5">
      
//       {/* 🔴 Top Right Count Badge */}
//       {count !== undefined && (
//         <div className="absolute top-2 right-2 flex h-6 min-w-[24px] items-center justify-center rounded-full border bg-muted px-1.5 text-xs font-semibold text-foreground">
//           {count}
//         </div>
//       )}

//       {/* Title Row (icon + valueTitle) */}
//       {valueTitle && (
//         <div className="flex items-center gap-1.5 pr-6">
//           <span className="flex h-5 w-5 items-center justify-center rounded bg-primary/10 text-primary text-[10px]">
//             {icon}
//           </span>
//           <span className="text-[10px] sm:text-xs text-muted-foreground">
//             {valueTitle}
//           </span>
//         </div>
//       )}

//       {/* Value */}
//       <div className="leading-tight">
//         <span className="text-xs sm:text-base font-semibold text-foreground">
//           {loading
//             ? "Loading..."
//             : value !== undefined
//             ? value.toLocaleString("en-US", {
//                 style: "currency",
//                 currency: "USD",
//                 maximumFractionDigits: 2,
//               })
//             : "-"}
//         </span>
//       </div>

      
//     </div>
//   );
// };

// export default PendingCard;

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
    type === "SO" ? <Package size={14} /> : <AlertTriangle size={14} />;

  return (
    <div className="relative rounded-xl border border-border/60 bg-card px-3 py-2.5 shadow-sm hover:shadow-md hover:border-border transition-all flex flex-col gap-2">
      
      {/* 🔘 Count Badge */}
      {count !== undefined && (
        <div className="absolute top-2 right-2 flex h-6 min-w-[26px] items-center justify-center rounded-full bg-muted text-xs font-semibold border">
          {count}
        </div>
      )}

      {/* Header */}
      {valueTitle && (
        <div className="flex items-center gap-2 pr-7">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-muted text-muted-foreground">
            {icon}
          </div>
          <span className="text-xs text-muted-foreground font-medium">
            {valueTitle}
          </span>
        </div>
      )}

      {/* Value */}
      <div className="leading-tight">
        <span className="text-base sm:text-lg font-semibold text-foreground tracking-tight">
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