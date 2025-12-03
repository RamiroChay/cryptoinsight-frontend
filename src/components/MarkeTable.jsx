import React from 'react';

const MarketTable = ({ data, columns }) => {
  if (!data || data.length === 0) return <div className="text-gray-500">No hay datos para mostrar.</div>;

  return (
    <div className="overflow-x-auto border border-green-500/20 rounded-lg bg-gray-900/40 backdrop-blur-sm">
      <table className="min-w-full text-left text-sm whitespace-nowrap">
        <thead className="uppercase tracking-wider border-b border-gray-700 bg-black/50 text-green-500">
          <tr>
            {columns.map((col) => (
              <th key={col.key} scope="col" className="px-6 py-4 font-bold">
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-800">
          {data.map((item, index) => (
            <tr key={index} className="hover:bg-green-500/10 transition-colors">
              {columns.map((col) => (
                <td key={col.key} className="px-6 py-4 font-mono text-gray-300">
                  {col.render ? col.render(item) : item[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MarketTable;