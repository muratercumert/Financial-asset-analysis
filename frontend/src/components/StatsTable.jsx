import React from 'react';

const StatsTable = ({ data }) => {
    if (!data || data.length === 0) return null;

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 overflow-x-auto">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">Comparative Statistics (1-Year Window)</h3>
            <table className="w-full text-sm text-left">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                    <tr>
                        <th className="px-6 py-3">Ticker</th>
                        <th className="px-6 py-3">Mean Daily Return</th>
                        <th className="px-6 py-3">Daily Volatility</th>
                        <th className="px-6 py-3">Annual Volatility</th>
                        <th className="px-6 py-3">Skewness</th>
                        <th className="px-6 py-3">Kurtosis</th>
                        <th className="px-6 py-3">Is Normal?</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((row, index) => (
                        <tr key={index} className="bg-white border-b hover:bg-gray-50">
                            <td className="px-6 py-4 font-medium text-gray-900">{row.Ticker}</td>
                            <td className="px-6 py-4">{row['Mean Daily Return']?.toFixed(4)}</td>
                            <td className="px-6 py-4">{row['Daily Volatility (sigma_d)']?.toFixed(4)}</td>
                            <td className="px-6 py-4 font-semibold text-blue-600">{row['Annual Volatility (sigma_a)']?.toFixed(4)}</td>
                            <td className="px-6 py-4">{row['skew']?.toFixed(4)}</td>
                            <td className="px-6 py-4">{row['kurtosis']?.toFixed(4)}</td>
                            <td className="px-6 py-4">
                                <span className={`px-2 py-1 rounded-full text-xs ${row['Is Normal? (p<0.05)'].includes('Yes')
                                        ? 'bg-green-100 text-green-800'
                                        : 'bg-red-100 text-red-800'
                                    }`}>
                                    {row['Is Normal? (p<0.05)']}
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default StatsTable;
