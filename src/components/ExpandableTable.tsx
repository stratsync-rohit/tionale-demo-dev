import React, { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";

/* ---------- TYPES ---------- */

export type Column<T> = {
  key: string;
  label: string;
  render?: (item: T) => React.ReactNode;
  className?: string; // 🔥 NEW (alignment control)
};

type ExpandableTableProps<T> = {
  data: T[];
  columns: Column<T>[];
  getRowId: (item: T) => string;
  renderExpanded: (item: T) => React.ReactNode;
  onRowExpand?: (item: T) => void;
};

/* ---------- COMPONENT ---------- */

function ExpandableTable<T>({
  data,
  columns,
  getRowId,
  renderExpanded,
  onRowExpand,
}: ExpandableTableProps<T>) {
  const [openRow, setOpenRow] = useState<string | null>(null);
  const [closingRow, setClosingRow] = useState<string | null>(null);
  const closeTimeoutRef = useRef<NodeJS.Timeout>();

  const toggleRow = (id: string) => {
    if (openRow === id) {
      setClosingRow(id);
      closeTimeoutRef.current = setTimeout(() => {
        setOpenRow(null);
        setClosingRow(null);
      }, 250);
    } else {
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
      setOpenRow(id);
      setClosingRow(null);
      // Call onRowExpand with the expanded item
      if (onRowExpand) {
        const expandedItem = data.find((item) => getRowId(item) === id);
        if (expandedItem) onRowExpand(expandedItem);
      }
    }
  };

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    };
  }, []);

  return (
    <div className="expandable-table-shell">

      {/* 🔥 TABLE FIX */}
      <table className="expandable-table">

        {/* HEADER */}
        <thead className="expandable-table-head">
          <tr>
            <th className="expandable-table-toggle-head"></th>

            {columns.map((col) => (
              <th
                key={col.key}
                className={`expandable-table-head-cell ${
                  col.className || ""
                }`}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>

        {/* BODY */}
        <tbody>
          {data.map((item) => {
            const id = getRowId(item);
            const isOpen = openRow === id;
            const isClosing = closingRow === id;

            return (
              <React.Fragment key={id}>

                {/* MAIN ROW */}
                <tr
                  onClick={() => toggleRow(id)}
                  className="expandable-table-row"
                >
                  <td className="expandable-table-toggle-cell">
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-300 ${
                        isOpen || isClosing ? "rotate-180" : ""
                      }`}
                    />
                  </td>

                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={`expandable-table-cell ${
                        col.className || ""
                      }`}
                    >
                      {col.render
                        ? col.render(item)
                        : (item as any)[col.key]}
                    </td>
                  ))}
                </tr>

                {/* EXPANDED */}
                {(isOpen || isClosing) && (
                  <tr>
                    <td colSpan={columns.length + 1} className="p-0">
                      
                      {/* 🔥 IMPORTANT FIX */}
                      <div
                        className={`expandable-table-expanded-wrap ${
                          isClosing
                            ? "animate-collapse-up"
                            : "animate-expand-down"
                        }`}
                      >
                        {renderExpanded(item)}
                      </div>

                    </td>
                  </tr>
                )}

              </React.Fragment>
            );
          })}
        </tbody>

      </table>
    </div>
  );
}

export default ExpandableTable;