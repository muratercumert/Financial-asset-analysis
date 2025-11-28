import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const HistogramChart = ({ data, tickers }) => {
    if (!data || data.length === 0) return null;

    // We need to process the raw daily returns into bins for the histogram
    // Since Recharts doesn't do binning automatically, we'll do a simple approximation or just show the raw data if it's not too much.
    // Actually, showing raw daily returns as a line/bar chart over time isn't a histogram.
    // A proper histogram needs binning. Let's implement a simple binning function here.

    const createHistogramData = (tickerData, currentTicker) => {
        const values = tickerData.map(d => d[currentTicker]).filter(v => v !== undefined && v !== null);
        if (values.length === 0) return [];

        const min = Math.min(...values);
        const max = Math.max(...values);
        const binCount = 30;
        const binSize = (max - min) / binCount;

        const bins = Array(binCount).fill(0).map((_, i) => ({
            binStart: min + i * binSize,
            binEnd: min + (i + 1) * binSize,
            count: 0,
            name: `${(min + i * binSize).toFixed(3)} - ${(min + (i + 1) * binSize).toFixed(3)}`
        }));

        values.forEach(v => {
            const binIndex = Math.min(Math.floor((v - min) / binSize), binCount - 1);
            if (binIndex >= 0) bins[binIndex].count++;
        });

        return bins;
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            {tickers.map((ticker) => {
                const histData = createHistogramData(data, ticker);

                return (
                    <div key={ticker} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h3 className="text-lg font-semibold mb-4 text-gray-800">{ticker} Daily Return Distribution</h3>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={histData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                                    <XAxis
                                        dataKey="binStart"
                                        tickFormatter={(val) => val.toFixed(2)}
                                        tick={{ fontSize: 10 }}
                                    />
                                    <YAxis tick={{ fontSize: 10 }} />
                                    <Tooltip
                                        labelFormatter={(label) => `Range: ${label}`}
                                    />
                                    <Bar dataKey="count" fill="#3b82f6" name="Frequency" />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default HistogramChart;
