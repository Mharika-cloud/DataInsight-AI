
import { useData } from '../context/DataContext';
import { Navigate } from 'react-router-dom';
import { Database, Rows, Columns, Activity, AlertCircle } from 'lucide-react';

const StatCard = ({ title, value, icon, subtitle }: any) => (
  <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-start gap-4">
    <div className="bg-primary-50 p-3 rounded-xl text-primary-600">
      {icon}
    </div>
    <div>
      <h3 className="text-gray-500 text-sm font-medium">{title}</h3>
      <div className="text-3xl font-bold text-gray-900 mt-1">{value}</div>
      {subtitle && <p className="text-sm text-gray-400 mt-1">{subtitle}</p>}
    </div>
  </div>
);

const DashboardHome = () => {
  const { activeDataset } = useData();

  if (!activeDataset) {
    return <Navigate to="/upload" replace />;
  }

  const { profile_data, quality_score, filename } = activeDataset;

  return (
    <div className="p-8">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Dashboard Overview</h1>
          <p className="text-gray-500 mt-2 text-lg">Dataset: <span className="font-semibold text-primary-700">{filename}</span></p>
        </div>
        <div className="bg-white px-5 py-3 rounded-xl border border-gray-200 shadow-sm flex items-center gap-3">
          <Activity size={22} className="text-primary-500" />
          <span className="font-medium text-gray-700">Quality Score:</span>
          <span className={`font-bold text-2xl ${quality_score > 80 ? 'text-green-600' : quality_score > 50 ? 'text-yellow-600' : 'text-red-600'}`}>
            {quality_score}/100
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard 
          title="Total Rows" 
          value={profile_data.row_count.toLocaleString()} 
          icon={<Rows size={24} />} 
        />
        <StatCard 
          title="Total Columns" 
          value={profile_data.col_count} 
          icon={<Columns size={24} />} 
        />
        <StatCard 
          title="Missing Values" 
          value={profile_data.missing_values_total.toLocaleString()} 
          subtitle={`${profile_data.missing_percentage.toFixed(2)}% of data`}
          icon={<AlertCircle size={24} />} 
        />
        <StatCard 
          title="Duplicate Rows" 
          value={profile_data.duplicate_rows.toLocaleString()} 
          icon={<Database size={24} />} 
        />
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-100 bg-gray-50">
          <h2 className="text-lg font-bold text-gray-900">Column Profiling</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-white text-gray-500 text-sm border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 font-semibold uppercase tracking-wider">Column Name</th>
                <th className="px-6 py-4 font-semibold uppercase tracking-wider">Data Type</th>
                <th className="px-6 py-4 font-semibold uppercase tracking-wider">Unique Values</th>
                <th className="px-6 py-4 font-semibold uppercase tracking-wider">Missing</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {profile_data.columns_info.map((col: any, idx: number) => (
                <tr key={idx} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{col.name}</td>
                  <td className="px-6 py-4">
                    <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-medium border border-gray-200">
                      {col.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{col.unique.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    {col.missing > 0 ? (
                      <span className="text-red-600 font-medium bg-red-50 px-2 py-1 rounded">{col.missing}</span>
                    ) : (
                      <span className="text-green-600 font-medium">0</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
