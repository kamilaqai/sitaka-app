interface TableProps {
  headers: string[];
  rows: any[][];
}

export default function Table({ headers, rows }: TableProps) {
  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
      <table className="w-full text-sm text-left text-gray-600">
        <thead className="text-xs text-gray-700 uppercase bg-green-50">
          <tr>
            {headers.map((header, i) => (
              <th key={i} className="px-6 py-3 font-semibold">{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="bg-white border-b hover:bg-gray-50 transition">
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className="px-6 py-4">
                  {cell === "Kritis" ? (
                    <span className="px-2 py-1 bg-red-100 text-red-700 rounded-md text-xs font-bold">{cell}</span>
                  ) : cell === "Aman" ? (
                    <span className="px-2 py-1 bg-green-100 text-green-700 rounded-md text-xs font-bold">{cell}</span>
                  ) : (
                    cell
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
} 