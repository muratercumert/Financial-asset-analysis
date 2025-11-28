import React, { useState } from 'react';
import { Plus, Trash2, Search } from 'lucide-react';

const AssetInput = ({ onAnalyze, isLoading }) => {
    const [tickers, setTickers] = useState(['NVDA', 'SPY', 'GOOG']);
    const [error, setError] = useState('');

    const handleAddTicker = () => {
        if (tickers.length >= 5) {
            setError('Maximum 5 assets allowed.');
            return;
        }
        setTickers([...tickers, '']);
        setError('');
    };

    const handleRemoveTicker = (index) => {
        if (tickers.length <= 2) {
            setError('Minimum 2 assets required.');
            return;
        }
        const newTickers = tickers.filter((_, i) => i !== index);
        setTickers(newTickers);
        setError('');
    };

    const handleChange = (index, value) => {
        const newTickers = [...tickers];
        newTickers[index] = value.toUpperCase();
        setTickers(newTickers);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const cleanTickers = tickers.filter(t => t.trim() !== '');
        if (cleanTickers.length < 2) {
            setError('Please enter at least 2 valid tickers.');
            return;
        }
        setError('');
        onAnalyze(cleanTickers);
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Select Assets</h2>
            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    {tickers.map((ticker, index) => (
                        <div key={index} className="flex items-center gap-2">
                            <input
                                type="text"
                                value={ticker}
                                onChange={(e) => handleChange(index, e.target.value)}
                                placeholder="e.g. AAPL"
                                className="flex-1 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                            />
                            <button
                                type="button"
                                onClick={() => handleRemoveTicker(index)}
                                className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                                disabled={tickers.length <= 2}
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                    ))}
                    {tickers.length < 5 && (
                        <button
                            type="button"
                            onClick={handleAddTicker}
                            className="flex items-center justify-center gap-2 p-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-blue-500 hover:text-blue-500 transition-all"
                        >
                            <Plus size={18} />
                            <span>Add Asset</span>
                        </button>
                    )}
                </div>

                {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    {isLoading ? (
                        <>
                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                            Analyzing...
                        </>
                    ) : (
                        <>
                            <Search size={20} />
                            Analyze Portfolio
                        </>
                    )}
                </button>
            </form>
        </div>
    );
};

export default AssetInput;
