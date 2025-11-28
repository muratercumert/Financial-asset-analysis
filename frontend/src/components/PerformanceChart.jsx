import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const PerformanceChart = ({ data, tickers }) => {
    if (!data || data.length === 0) return null;

    // Generate colors for lines
    const colors = ['#2563eb', '#dc2626', '#16a34a', '#d97706', '#9333ea'];

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mt-8">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">Historical Performance (Normalized to 100)</h3>
            <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                        data={data}
                        margin={{
                            top: 5,
                            right: 30,
                            left: 20,
                            bottom: 5,
                        }}
                    >
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis
                            dataKey="Date"
                            tick={{ fontSize: 12 }}
                            tickFormatter={(str) => {
                                const date = new Date(str);
                                return date.getFullYear();
                            }}
                            minTickGap={50}
                        />
                        <YAxis tick={{ fontSize: 12 }} />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e5e7eb' }}
                            labelStyle={{ fontWeight: 'bold', color: '#374151' }}
                        />
                        <Legend />
                        {tickers.map((ticker, index) => (
                            <Line
                                key={ticker}
                                type="monotone"
                                dataKey={ticker}
                                stroke={colors[index % colors.length]}
                                strokeWidth={2}
                                dot={false}
                                activeDot={{ r: 6 }}
                            />
                        ))}
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default PerformanceChart;
