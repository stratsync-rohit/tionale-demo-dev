import { useState } from "react";
import ExpandedSupplierView from "./ExpandedSupplierView";
import StatusBadge from "./StatusBadge";

const SupplierRow = ({ item }) => {
  const [open, setOpen] = useState(item.name === "LVMH Distribution");

  return (
    <>
      <tr
        className="border-b hover:bg-muted cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        <td className="p-4 flex items-center gap-2">
          <span>{open ? "▼" : "▶"}</span>
          {item.name}
        </td>
        <td>{item.geo}</td>
        <td><StatusBadge value={item.reliability} /></td>
        <td><StatusBadge value={item.items} /></td>
        <td>{item.value}</td>
        <td>{item.ppo}</td>
        <td>{item.cpo}</td>
        <td>{item.cow}</td>
        <td className="text-success-foreground font-medium">{item.score}</td>
        <td>{item.ship}</td>
      </tr>
      {open && (
        <tr>
          <td colSpan={10}>
            <ExpandedSupplierView />
          </td>
        </tr>
      )}
    </>
  );
};

export default SupplierRow;
