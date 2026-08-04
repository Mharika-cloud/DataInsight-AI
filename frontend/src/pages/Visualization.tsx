import { useEffect, useState } from 'react';
import { useData } from '../context/DataContext';
import { Navigate } from 'react-router-dom';
import Plot from 'react-plotly.js';
import { getDatasetData } from '../services/api';
import { Loader2 } from 'lucide-react';

const Visualization = () => {
  const { activeDataset } = useData();
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (activeDataset) {
      loadData();
    }
  }, [activeDataset]);

  const loadData = async () => {
    try {
      const result = await getDatasetData(activeDataset!.id, 500); // load up to 500 rows for viz
      setData(result.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!activeDataset) {
    return <Navigate to="/upload" replace />;
  }

  const { profile_data } = activeDataset;
  const numCols = profile_data.numerical_columns;
  const catCols = profile_data.categorical_columns;

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center">
        <Loader2 className="animate-spin text-primary-500" size={48} />
      </div>
    );
  }

  // Generate some automatic charts based on available columns
  const charts = [];

  // 1. Distribution of the first numerical column (Histogram)
  if (numCols.length > 0) {
    const colName = numCols[0];
    charts.push(
      <div key="hist" className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <h3 className="font-semibold text-gray-800 mb-2 text-center">Distribution of {colName}</h3>
        <Plot
          data={[
            {
              x: data.map(row => row[colName]),
              type: 'histogram',
              marker: { color: '#22c55e' },
            }
          ]}
          layout={{ width: 450, height: 350, margin: { t: 20, r: 20, b: 40, l: 40 } }}
          config={{ responsive: true }}
        />
      </div>
    );
  }

  // 2. Bar chart for the first categorical column
  if (catCols.length > 0) {
    const colName = catCols[0];
    // Count occurrences
    const counts: Record<string, number> = {};
    data.forEach(row => {
      const val = String(row[colName]);
      counts[val] = (counts[val] || 0) + 1;
    });
    
    // Sort and take top 10
    const sortedCategories = Object.keys(counts).sort((a, b) => counts[b] - counts[a]).slice(0, 10);
    const sortedCounts = sortedCategories.map(k => counts[k]);

    charts.push(
      <div key="bar" className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <h3 className="font-semibold text-gray-800 mb-2 text-center">Top Categories in {colName}</h3>
        <Plot
          data={[
            {
              x: sortedCategories,
              y: sortedCounts,
              type: 'bar',
              marker: { color: '#3b82f6' },
            }
          ]}
          layout={{ width: 450, height: 350, margin: { t: 20, r: 20, b: 80, l: 40 } }}
          config={{ responsive: true }}
        />
      </div>
    );
  }

  // 3. Scatter plot if at least 2 numerical columns
  if (numCols.length >= 2) {
    const col1 = numCols[0];
    const col2 = numCols[1];
    charts.push(
      <div key="scatter" className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <h3 className="font-semibold text-gray-800 mb-2 text-center">{col1} vs {col2}</h3>
        <Plot
          data={[
            {
              x: data.map(row => row[col1]),
              y: data.map(row => row[col2]),
              mode: 'markers',
              type: 'scatter',
              marker: { color: '#8b5cf6', size: 8, opacity: 0.7 },
            }
          ]}
          layout={{ width: 450, height: 350, margin: { t: 20, r: 20, b: 40, l: 40 } }}
          config={{ responsive: true }}
        />
      </div>
    );
  }
  
  // 4. Box plot for the first numerical column
  if (numCols.length > 0) {
    const colName = numCols[0];
    charts.push(
      <div key="box" className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <h3 className="font-semibold text-gray-800 mb-2 text-center">Box Plot of {colName}</h3>
        <Plot
          data={[
            {
              y: data.map(row => row[colName]),
              type: 'box',
              name: colName,
              marker: { color: '#f59e0b' },
            }
          ]}
          layout={{ width: 450, height: 350, margin: { t: 20, r: 20, b: 40, l: 40 } }}
          config={{ responsive: true }}
        />
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Interactive Visualizations</h1>
        <p className="text-gray-500 mt-2 text-lg">Automatically generated charts based on your data structure.</p>
      </div>

      {charts.length > 0 ? (
        <div className="flex flex-wrap gap-6">
          {charts}
        </div>
      ) : (
        <div className="text-center py-20 text-gray-500">
          Not enough data columns to generate automatic visualizations.
        </div>
      )}
    </div>
  );
};

export default Visualization;
