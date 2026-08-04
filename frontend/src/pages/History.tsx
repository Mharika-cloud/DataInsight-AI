import { useEffect, useState } from 'react';
import { useData } from '../context/DataContext';
import type { Dataset } from '../context/DataContext';
import { useNavigate } from 'react-router-dom';
import { getHistory } from '../services/api';
import { History as HistoryIcon, ArrowRight, Loader2 } from 'lucide-react';

const History = () => {
  const [history, setHistory] = useState<Dataset[]>([]);
  const [loading, setLoading] = useState(true);
  const { setActiveDataset } = useData();
  const navigate = useNavigate();

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const data = await getHistory();
      setHistory(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = (dataset: Dataset) => {
    setActiveDataset(dataset);
    navigate('/dashboard');
  };

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center">
        <Loader2 className="animate-spin text-primary-500" size={48} />
      </div>
    );
  }

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="mb-8 flex items-center gap-4">
        <div className="bg-primary-100 text-primary-600 p-3 rounded-xl">
          <HistoryIcon size={32} />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Dataset History</h1>
          <p className="text-gray-500 mt-1 text-lg">Access and revisit your previously uploaded datasets.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-100 text-gray-500 text-sm">
            <tr>
              <th className="px-6 py-4 font-semibold uppercase tracking-wider">File Name</th>
              <th className="px-6 py-4 font-semibold uppercase tracking-wider">Upload Date</th>
              <th className="px-6 py-4 font-semibold uppercase tracking-wider">Rows</th>
              <th className="px-6 py-4 font-semibold uppercase tracking-wider">Quality Score</th>
              <th className="px-6 py-4 font-semibold uppercase tracking-wider text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {history.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                  No dataset history found.
                </td>
              </tr>
            ) : (
              history.map((ds) => (
                <tr key={ds.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{ds.filename}</td>
                  <td className="px-6 py-4 text-gray-500">{new Date(ds.upload_time).toLocaleString()}</td>
                  <td className="px-6 py-4 text-gray-600">{ds.row_count.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className={`font-bold ${ds.quality_score > 80 ? 'text-green-600' : ds.quality_score > 50 ? 'text-yellow-600' : 'text-red-600'}`}>
                      {ds.quality_score}/100
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => handleSelect(ds)}
                      className="inline-flex items-center gap-1 bg-primary-50 text-primary-600 px-4 py-2 rounded-lg font-medium hover:bg-primary-100 transition-colors"
                    >
                      Load <ArrowRight size={16} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default History;
