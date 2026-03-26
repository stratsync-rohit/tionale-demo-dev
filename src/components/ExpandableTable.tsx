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
};

/* ---------- COMPONENT ---------- */

function ExpandableTable<T>({
  data,
  columns,
  getRowId,
  renderExpanded,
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
    }
  };

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    };
  }, []);

  return (
    <div className="w-full overflow-x-auto rounded-lg border bg-white">

      {/* 🔥 TABLE FIX */}
      <table className="w-full table-fixed border-collapse">

        {/* HEADER */}
        <thead className="bg-gray-50 text-gray-500 text-xs">
          <tr>
            <th className="w-10 px-2 py-2"></th>

            {columns.map((col) => (
              <th
                key={col.key}
                className={`px-2 py-2 text-left font-medium ${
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
                  className="border-t hover:bg-gray-50 cursor-pointer transition"
                >
                  <td className="px-2 py-2 align-middle">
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
                      className={`px-2 py-2 text-xs align-middle ${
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
                        className={`w-full px-3 py-3 bg-gray-50 border-t ${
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