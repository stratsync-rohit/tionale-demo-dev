import { ReactNode } from "react";

type SectionHeaderProps = {
  title: string;
  count?: string | number;
  icon?: ReactNode;
};

const SectionHeader = ({ title, count, icon }: SectionHeaderProps) => {
  return (
    <div className="flex justify-between items-center mb-4">
      <h2 className="font-semibold text-foreground flex items-center gap-2">
        {icon && icon} {title}
      </h2>
      {count !== undefined && (
        <span className="bg-muted px-2 py-1 rounded-full text-sm text-muted-foreground">
          {count}
        </span>
      )}
    </div>
  );
};

export default SectionHeader;
