from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from typing import List
import pandas as pd
from finance_utils import (
    download_data, 
    calculate_log_returns, 
    calculate_statistics, 
    calculate_black_scholes,
    get_historical_data,
    get_histogram_data
)

app = FastAPI()

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/analyze")
async def analyze_assets(tickers: List[str] = Query(..., min_length=2, max_length=5)):
    """
    Analyzes the given list of tickers.
    """
    # Validate input
    if len(tickers) < 2 or len(tickers) > 5:
        raise HTTPException(status_code=400, detail="Please provide between 2 and 5 tickers.")
    
    try:
        # 1. Download Data
        data = download_data(tickers)
        
        if data.empty:
             raise HTTPException(status_code=404, detail="No data found for the provided tickers.")

        # 2. Calculate Daily Log Returns
        log_returns = calculate_log_returns(data)
        
        if log_returns.empty:
             raise HTTPException(status_code=400, detail="Insufficient data to calculate returns.")

        # 3. Comparative Statistics & Normality Check
        stats_df = calculate_statistics(log_returns)
        
        # 4. Black-Scholes Option Pricing
        bs_df = calculate_black_scholes(data, stats_df)
        
        # 5. Prepare Chart Data
        historical_data = get_historical_data(data)
        histogram_data = get_histogram_data(log_returns)
        
        return {
            "stats": stats_df.to_dict(orient='records'),
            "black_scholes": bs_df.to_dict(orient='records'),
            "historical_data": historical_data,
            "histogram_data": histogram_data
        }

    except Exception as e:
        # Log the error for debugging (in a real app)
        print(f"Error processing request: {e}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
