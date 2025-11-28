import React from 'react';

const BlackScholesTable = ({ data }) => {
    if (!data || data.length === 0) return null;

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 overflow-x-auto mt-8">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">Black-Scholes Call Option Prices</h3>
            <div className="mb-4 p-4 bg-blue-50 rounded-lg text-sm text-blue-800">
                <p><strong>Assumptions:</strong> Time to Expiration (T) = 1 Year, Risk-free Rate (r) = 0, Dividend Yield (q) = 0, Strike Price (K) = Current Price (S).</p>
            </div>
            <table className="w-full text-sm text-left">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                    <tr>
                        <th className="px-6 py-3">Ticker</th>
                        <th className="px-6 py-3">Current Price (S)</th>
                        <th className="px-6 py-3">Strike Price (K)</th>
                        <th className="px-6 py-3">Volatility (σ)</th>
                        <th className="px-6 py-3">Call Option Price</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((row, index) => (
                        <tr key={index} className="bg-white border-b hover:bg-gray-50">
                            <td className="px-6 py-4 font-medium text-gray-900">{row.Ticker}</td>
                            <td className="px-6 py-4">${row['S (Last Price)']?.toFixed(2)}</td>
                            <td className="px-6 py-4">${row['K (Strike Price)']?.toFixed(2)}</td>
                            <td className="px-6 py-4">{(row['Sigma (Annual Volatility)'] * 100)?.toFixed(2)}%</td>
                            <td className="px-6 py-4 font-bold text-green-600">${row['Call Option Price']?.toFixed(2)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default BlackScholesTable;
