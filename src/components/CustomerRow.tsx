import { useState } from "react";
import ExpandedCustomerView from "./ExpandedCustomerView";

const CustomerRow = ({ item }) => {
  const [open, setOpen] = useState(item.name === "Paris Gallery LLC");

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
        <td>
          <span className="bg-success text-success-foreground px-2 py-1 rounded-full text-xs">
            {item.key}
          </span>
        </td>
        <td>{item.qty3.toLocaleString()}</td>
        <td>{item.qty6.toLocaleString()}</td>
        <td className="text-success-foreground font-medium">{item.csat}</td>
        <td className="text-success-foreground font-medium">{item.ship}</td>
        <td>{item.ytd}</td>
        <td>{item.pending}</td>
        <td className="text-success-foreground">{item.price}</td>
        <td>-</td>
      </tr>
      {open && (
        <tr>
          <td colSpan={10}>
            <ExpandedCustomerView />
          </td>
        </tr>
      )}
    </>
  );
};

export default CustomerRow;
