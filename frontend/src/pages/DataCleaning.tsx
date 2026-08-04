import { useState } from 'react';
import { useData } from '../context/DataContext';
import { Navigate } from 'react-router-dom';
import { Sparkles, Loader2, CheckCircle2, Download } from 'lucide-react';
import { cleanDataset } from '../services/api';

const DataCleaning = () => {
  const { activeDataset, setActiveDataset } = useData();
  const [isCleaning, setIsCleaning] = useState(false);

  if (!activeDataset) {
    return <Navigate to="/upload" replace />;
  }

  const { cleaning_summary, profile_data, id, quality_score } = activeDataset;
  const isCleaned = !!cleaning_summary;

  const handleClean = async () => {
    setIsCleaning(true);
    try {
      const updatedDataset = await cleanDataset(id);
      setActiveDataset(updatedDataset);
    } catch (err) {
      console.error(err);
      alert("Failed to clean dataset.");
    } finally {
      setIsCleaning(false);
    }
  };

  const handleDownload = () => {
    window.open(`http://localhost:8000/api/data/${id}/download`, '_blank');
  };

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Automated Data Cleaning</h1>
        <p className="text-gray-500 mt-2 text-lg">Let our AI engine automatically fix missing values, duplicates, and outliers.</p>
      </div>

      {!isCleaned ? (
        <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm text-center">
          <div className="bg-primary-50 text-primary-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Sparkles size={40} />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Ready to clean your dataset?</h2>
          <p className="text-gray-600 mb-8 max-w-lg mx-auto">
            Your dataset currently has a quality score of <span className="font-bold text-gray-900">{quality_score}/100</span>.
            We detected <span className="font-semibold">{profile_data.missing_values_total}</span> missing values and <span className="font-semibold">{profile_data.duplicate_rows}</span> duplicate rows.
          </p>
          <button
            onClick={handleClean}
            disabled={isCleaning}
            className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 flex items-center justify-center mx-auto"
          >
            {isCleaning ? (
              <>
                <Loader2 className="animate-spin mr-3" size={24} />
                Cleaning Engine Running...
              </>
            ) : (
              <>
                <Sparkles className="mr-2" size={24} />
                Start Auto-Cleaning
              </>
            )}
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="bg-green-50 border border-green-200 rounded-2xl p-6 text-center">
            <CheckCircle2 size={48} className="text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Cleaning Complete!</h2>
            <p className="text-gray-600">Your dataset has been successfully cleaned and optimized.</p>
            <p className="text-lg font-medium text-gray-800 mt-2">New Quality Score: <span className="text-green-600 font-bold">{quality_score}/100</span></p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <h3 className="text-gray-500 font-medium mb-1">Missing Values Handled</h3>
              <div className="text-3xl font-bold text-primary-600">{cleaning_summary.missing_filled}</div>
              <p className="text-sm text-gray-400 mt-2">Filled using mean/mode imputation</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <h3 className="text-gray-500 font-medium mb-1">Duplicates Removed</h3>
              <div className="text-3xl font-bold text-primary-600">{cleaning_summary.rows_removed}</div>
              <p className="text-sm text-gray-400 mt-2">Exact matching rows deleted</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <h3 className="text-gray-500 font-medium mb-1">Outliers Capped</h3>
              <div className="text-3xl font-bold text-primary-600">{cleaning_summary.outliers_handled}</div>
              <p className="text-sm text-gray-400 mt-2">Adjusted using IQR method</p>
            </div>
          </div>

          <div className="flex justify-center mt-8">
            <button
              onClick={handleDownload}
              className="flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white px-6 py-3 rounded-xl font-medium transition-colors"
            >
              <Download size={20} />
              Download Cleaned CSV
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataCleaning;
