import { useState } from "react";
import ExpandedBrandView from "./ExpandedBrandView";
import StatusBadge from "./StatusBadge";

const BrandRow = ({ item }) => {
  const [open, setOpen] = useState(item.name === "Christian Dior");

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
        <td><StatusBadge value={item.reliability} /></td>
        <td>{item.skus}</td>
        <td>{item.sih}</td>
        <td>{item.cow}</td>
        <td>{item.avail}</td>
        <td className="text-destructive-foreground">{item.clear}</td>
        <td className="text-destructive-foreground">{item.cover}</td>
        <td>{item.ppo}</td>
        <td>{item.cpo}</td>
        <td className="text-success-foreground font-medium">{item.score}</td>
      </tr>
      {open && (
        <tr>
          <td colSpan={11}>
            <ExpandedBrandView />
          </td>
        </tr>
      )}
    </>
  );
};

export default BrandRow;
