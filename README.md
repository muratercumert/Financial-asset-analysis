# Financial Asset Analysis Web App

A full-stack web application for analyzing financial assets, converted from a Jupyter Notebook. This tool allows users to select assets, view Black-Scholes option prices, comparative statistics, and historical performance.

> [!NOTE]
> This project was prepared with **Antigravity** for the purpose of the **Generative AI Bootcamp**. It demonstrates the capability of AI agents to transform legacy code (Jupyter Notebooks) into modern, full-stack web applications.

## Features

-   **Asset Selection**: Analyze between 2 and 5 assets simultaneously.
-   **Black-Scholes Pricing**: Calculates European Call option prices using the Black-Scholes-Merton model.
-   **Comparative Statistics**: Displays Mean Daily Return, Volatility, Skewness, Kurtosis, and Normality tests (Jarque-Bera).
-   **Interactive Charts**:
    -   Historical Performance (Normalized to 100).
    -   Daily Return Distribution Histograms.
-   **Tech Stack**:
    -   **Backend**: Python, FastAPI, Pandas, Scipy, YFinance.
    -   **Frontend**: React, Vite, Tailwind CSS, Recharts.

## Project Structure

```
.
├── backend/                # FastAPI Backend
│   ├── main.py            # API Entry Point
│   ├── finance_utils.py   # Financial Calculations & Data Fetching
│   └── requirements.txt   # Python Dependencies
├── frontend/               # React Frontend
│   ├── src/               # Source Code
│   ├── public/            # Static Assets
│   └── package.json       # Node.js Dependencies
└── main.ipynb             # Original Jupyter Notebook (Reference)
```

## Getting Started

### Prerequisites

-   Python 3.8+
-   Node.js 16+

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd <repository-name>
    ```

2.  **Backend Setup:**
    ```bash
    cd backend
    pip install -r requirements.txt
    uvicorn main:app --reload
    ```
    The backend will start at `http://localhost:8000`.

3.  **Frontend Setup:**
    ```bash
    cd ../frontend
    npm install
    npm run dev
    ```
    The frontend will start at `http://localhost:5173` (or similar).

## Usage

1.  Open the frontend URL in your browser.
2.  Enter the ticker symbols (e.g., NVDA, SPY, GOOG) in the input fields.
3.  Click "Analyze Portfolio".
4.  View the generated tables and charts.

## License

[MIT](https://choosealicense.com/licenses/mit/)
