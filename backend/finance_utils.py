import pandas as pd
import numpy as np
import yfinance as yf
from scipy.stats import norm, jarque_bera
from datetime import datetime, timedelta

def download_data(tickers):
    """
    Downloads historical data for the given tickers for the last 5 years.
    """
    end_date = datetime.now()
    start_date = end_date - timedelta(days=5*365)
    
    # yfinance download
    data = yf.download(tickers, start=start_date, end=end_date)['Close']
    
    if len(tickers) == 1:
        # If only one ticker, yfinance returns a Series, convert to DataFrame
        data = pd.DataFrame({tickers[0]: data})
        
    return data

def calculate_log_returns(data):
    """
    Calculates daily log returns.
    """
    log_returns = np.log(data / data.shift(1)).dropna()
    return log_returns

def calculate_statistics(log_returns):
    """
    Calculates comparative statistics and normality check for the last 1 year.
    """
    # Filter for last 1 year
    end_date = log_returns.index.max()
    one_year_ago = end_date - pd.DateOffset(years=1)
    returns_1yr = log_returns[log_returns.index >= one_year_ago]
    
    statistics = returns_1yr.agg(['mean', 'std', 'skew', 'kurtosis']).T
    statistics.rename(columns={'mean': 'Mean Daily Return', 
                               'std': 'Daily Volatility (sigma_d)'}, inplace=True)
    
    # Annualize Daily Volatility
    statistics['Annual Volatility (sigma_a)'] = statistics['Daily Volatility (sigma_d)'] * np.sqrt(252)
    
    normality_results = {}
    for ticker in returns_1yr.columns:
        # Jarque-Bera Test
        jb_test_result = jarque_bera(returns_1yr[ticker].dropna())
        p_value = jb_test_result[1]
        
        is_normal = 'No (Reject H0)' if p_value < 0.05 else 'Yes (Fail to Reject H0)'
        
        normality_results[ticker] = {
            'JB p-value': p_value,
            'Is Normal? (p<0.05)': is_normal
        }
        
    normality_df = pd.DataFrame(normality_results).T
    final_stats = pd.concat([statistics, normality_df], axis=1)
    
    # Reset index to make ticker a column
    final_stats.index.name = 'Ticker'
    final_stats.reset_index(inplace=True)
    
    return final_stats

def black_scholes_call(S, K, T, sigma, r=0, q=0):
    """
    Calculates European Call option price using the Black-Scholes-Merton model.
    """
    d1 = (np.log(S / K) + (r + q + sigma**2 / 2) * T) / (sigma * np.sqrt(T))
    d2 = d1 - sigma * np.sqrt(T)
    
    call_price = (S * norm.cdf(d1)) - \
                 (K * np.exp(-r * T) * norm.cdf(d2))
    
    return call_price

def calculate_black_scholes(data, stats_df):
    """
    Calculates Black-Scholes call option prices for all tickers.
    """
    # Last observed price
    last_prices = data.iloc[-1]
    
    option_prices = []
    
    # T = 1 year, r = 0, q = 0 as per requirements
    T = 1.0
    r = 0.0
    q = 0.0
    
    for ticker in data.columns:
        S = last_prices[ticker]
        K = S # Strike Price = Last Observed Price
        
        # Get Annual Volatility from stats
        # stats_df has Ticker column, so we filter by it
        sigma_a = stats_df.loc[stats_df['Ticker'] == ticker, 'Annual Volatility (sigma_a)'].values[0]
        
        call_value = black_scholes_call(S, K, T, sigma_a, r, q)
        
        option_prices.append({
            'Ticker': ticker,
            'S (Last Price)': S,
            'K (Strike Price)': K,
            'T (Time to Exp.)': T,
            'Sigma (Annual Volatility)': sigma_a,
            'Call Option Price': call_value
        })
        
    return pd.DataFrame(option_prices)

def get_historical_data(data):
    """
    Prepares historical data for frontend charts (normalized to 100).
    """
    # Normalize to 100 at the beginning
    normalized_data = data.div(data.iloc[0]) * 100
    
    # Reset index to make Date a column and convert to string for JSON serialization
    chart_data = normalized_data.reset_index()
    chart_data['Date'] = chart_data['Date'].dt.strftime('%Y-%m-%d')
    
    # Melt to long format for easier charting in frontend if needed, 
    # or keep wide format. Wide format is usually easier for Recharts with multiple lines.
    # Let's keep wide format but ensure column names are clean.
    
    return chart_data.to_dict(orient='records')

def get_histogram_data(log_returns):
    """
    Prepares histogram data for frontend.
    """
    # We need to bin the data or provide raw data for frontend to bin.
    # Providing raw daily returns is flexible.
    
    hist_data = log_returns.reset_index()
    hist_data['Date'] = hist_data['Date'].dt.strftime('%Y-%m-%d')
    
    return hist_data.to_dict(orient='records')
