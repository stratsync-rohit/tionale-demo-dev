const SectionTable = ({ title, headers, rows }) => {
  return (
    <div>
      <h3 className="text-xs font-semibold text-muted-foreground mb-2">
        {title}
      </h3>
      <div className="bg-card border rounded-lg">
        <table className="w-full text-sm">
          <thead className="text-muted-foreground border-b">
            <tr>
              {headers.map((h, i) => (
                <th key={i} className="p-3 text-left">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} className="border-b">
                {row.map((cell, j) => (
                  <td key={j} className="p-3">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SectionTable;
