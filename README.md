# DataInsight AI

"Transform Raw Data into Intelligent Insights"

DataInsight AI is a complete dynamic AI-powered Data Cleaning and Visualization platform. Users can upload raw datasets (CSV), and the system automatically profiles, cleans, analyzes, visualizes, and generates insights from the data.

## Features
- **Dynamic Dataset Upload:** Drag and drop CSV upload with automatic type detection.
- **Data Profiling:** In-depth analysis of missing values, duplicates, and distributions. Data Quality Score generation.
- **Automated Data Cleaning:** One-click automated filling of missing values, removing duplicates, and handling outliers.
- **Interactive Visualizations:** Automatic plotting of distributions, comparisons, and feature relationships using Plotly.
- **AI Insights Generation:** Heuristics-based automated business intelligence and actionable recommendations.

## Tech Stack
- **Frontend:** React, Vite, Tailwind CSS, Lucide React, Plotly.js.
- **Backend:** Python FastAPI, Pandas, Scikit-learn, SQLAlchemy, SQLite.

## Installation

Run the included `setup.bat` script to start both servers.

Alternatively:
1. **Backend:**
   ```bash
   cd backend
   python -m venv venv
   .\venv\Scripts\activate
   pip install -r requirements.txt
   python main.py
   ```
2. **Frontend:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
