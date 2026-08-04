import { useEffect, useState } from 'react';
import type { Dataset } from '../context/DataContext';
import { getHistory } from '../services/api';
import { GitCompare, Loader2, ArrowRightLeft, Database, AlertCircle } from 'lucide-react';

const Compare = () => {
  const [history, setHistory] = useState<Dataset[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [dataset1, setDataset1] = useState<Dataset | null>(null);
  const [dataset2, setDataset2] = useState<Dataset | null>(null);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const data = await getHistory();
      setHistory(data);
      if (data.length >= 2) {
        setDataset1(data[0]);
        setDataset2(data[1]);
      } else if (data.length === 1) {
        setDataset1(data[0]);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center">
        <Loader2 className="animate-spin text-primary-500" size={48} />
      </div>
    );
  }

  if (history.length < 2) {
    return (
      <div className="p-8 max-w-5xl mx-auto text-center mt-20">
        <Database size={64} className="mx-auto text-gray-300 mb-6" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Not Enough Data</h2>
        <p className="text-gray-500">You need to upload at least two datasets to use the comparison feature.</p>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="mb-8 flex items-center gap-4">
        <div className="bg-primary-100 text-primary-600 p-3 rounded-xl">
          <GitCompare size={32} />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Dataset Comparison</h1>
          <p className="text-gray-500 mt-1 text-lg">Compare profiles and metrics between two datasets.</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6 mb-8 items-center">
        <div className="flex-1 w-full">
          <label className="block text-sm font-semibold text-gray-700 mb-2">Dataset A</label>
          <select 
            className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 shadow-sm focus:ring-2 focus:ring-primary-500 outline-none"
            value={dataset1?.id || ''}
            onChange={(e) => setDataset1(history.find(d => d.id === parseInt(e.target.value)) || null)}
          >
            {history.map(ds => (
              <option key={ds.id} value={ds.id}>{ds.filename} ({new Date(ds.upload_time).toLocaleDateString()})</option>
            ))}
          </select>
        </div>
        
        <div className="bg-gray-100 p-3 rounded-full text-gray-500 hidden md:block">
          <ArrowRightLeft size={24} />
        </div>

        <div className="flex-1 w-full">
          <label className="block text-sm font-semibold text-gray-700 mb-2">Dataset B</label>
          <select 
            className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 shadow-sm focus:ring-2 focus:ring-primary-500 outline-none"
            value={dataset2?.id || ''}
            onChange={(e) => setDataset2(history.find(d => d.id === parseInt(e.target.value)) || null)}
          >
            {history.map(ds => (
              <option key={ds.id} value={ds.id}>{ds.filename} ({new Date(ds.upload_time).toLocaleDateString()})</option>
            ))}
          </select>
        </div>
      </div>

      {dataset1 && dataset2 && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 font-semibold text-gray-600 uppercase tracking-wider w-1/3">Metric</th>
                <th className="px-6 py-4 font-bold text-gray-900 w-1/3 text-lg border-l border-gray-100">{dataset1.filename}</th>
                <th className="px-6 py-4 font-bold text-gray-900 w-1/3 text-lg border-l border-gray-100">{dataset2.filename}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-700">Quality Score</td>
                <td className="px-6 py-4 border-l border-gray-100">
                  <span className={`font-bold text-xl ${dataset1.quality_score > 80 ? 'text-green-600' : 'text-yellow-600'}`}>
                    {dataset1.quality_score}/100
                  </span>
                </td>
                <td className="px-6 py-4 border-l border-gray-100">
                  <span className={`font-bold text-xl ${dataset2.quality_score > 80 ? 'text-green-600' : 'text-yellow-600'}`}>
                    {dataset2.quality_score}/100
                  </span>
                </td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-700">Total Rows</td>
                <td className="px-6 py-4 border-l border-gray-100 text-gray-800">{dataset1.row_count.toLocaleString()}</td>
                <td className="px-6 py-4 border-l border-gray-100 text-gray-800">{dataset2.row_count.toLocaleString()}</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-700">Total Columns</td>
                <td className="px-6 py-4 border-l border-gray-100 text-gray-800">{dataset1.col_count}</td>
                <td className="px-6 py-4 border-l border-gray-100 text-gray-800">{dataset2.col_count}</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-700">Missing Values</td>
                <td className="px-6 py-4 border-l border-gray-100">
                  {dataset1.profile_data.missing_values_total > 0 ? (
                     <span className="text-red-600 font-medium flex items-center gap-1">
                       <AlertCircle size={16} /> {dataset1.profile_data.missing_values_total.toLocaleString()}
                     </span>
                  ) : <span className="text-green-600">0</span>}
                </td>
                <td className="px-6 py-4 border-l border-gray-100">
                  {dataset2.profile_data.missing_values_total > 0 ? (
                     <span className="text-red-600 font-medium flex items-center gap-1">
                       <AlertCircle size={16} /> {dataset2.profile_data.missing_values_total.toLocaleString()}
                     </span>
                  ) : <span className="text-green-600">0</span>}
                </td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-700">Duplicate Rows</td>
                <td className="px-6 py-4 border-l border-gray-100">
                   {dataset1.profile_data.duplicate_rows > 0 ? (
                     <span className="text-amber-600 font-medium">{dataset1.profile_data.duplicate_rows.toLocaleString()}</span>
                   ) : <span className="text-green-600">0</span>}
                </td>
                <td className="px-6 py-4 border-l border-gray-100">
                   {dataset2.profile_data.duplicate_rows > 0 ? (
                     <span className="text-amber-600 font-medium">{dataset2.profile_data.duplicate_rows.toLocaleString()}</span>
                   ) : <span className="text-green-600">0</span>}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Compare;
