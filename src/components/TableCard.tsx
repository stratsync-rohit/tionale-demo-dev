const TableCard = ({ headers, data, renderRow, headerClassNames = [] }) => {
  return (
    <div className="bg-card rounded-xl border shadow-sm overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-muted text-muted-foreground">
          <tr>
            {headers.map((h, i) => (
              <th key={i} className={`p-3 ${headerClassNames[i] ?? "text-left"}`}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i} className="border-t border-border">
              {renderRow(row)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TableCard;
