import React, { useState } from 'react';
import axios from 'axios';
import AssetInput from './components/AssetInput';
import StatsTable from './components/StatsTable';
import BlackScholesTable from './components/BlackScholesTable';
import PerformanceChart from './components/PerformanceChart';
import HistogramChart from './components/HistogramChart';

function App() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [analyzedTickers, setAnalyzedTickers] = useState([]);

  const handleAnalyze = async (tickers) => {
    setLoading(true);
    setError('');
    setData(null);

    try {
      // Convert array to query string: ?tickers=NVDA&tickers=SPY...
      const queryString = tickers.map(t => `tickers=${t}`).join('&');
      const response = await axios.get(`http://localhost:8000/api/analyze?${queryString}`);

      setData(response.data);
      setAnalyzedTickers(tickers);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.detail || 'An error occurred while fetching data. Please check your tickers and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-2">
            Financial Asset Analysis
          </h1>
          <p className="text-lg text-gray-600">
            Black-Scholes Pricing, Comparative Statistics & Historical Performance
          </p>
        </div>

        <AssetInput onAnalyze={handleAnalyze} isLoading={loading} />

        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8 rounded-r-lg">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            </div>
          </div>
        )}

        {data && (
          <div className="space-y-8 animate-fade-in">
            <StatsTable data={data.stats} />
            <BlackScholesTable data={data.black_scholes} />
            <PerformanceChart data={data.historical_data} tickers={analyzedTickers} />
            <HistogramChart data={data.histogram_data} tickers={analyzedTickers} />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
