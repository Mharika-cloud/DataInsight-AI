
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, UploadCloud, Eraser, LineChart, Lightbulb, Database, History, GitCompare } from 'lucide-react';

const Sidebar = () => {
  const navItems = [
    { name: 'Upload Data', path: '/upload', icon: <UploadCloud size={20} /> },
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Data Cleaning', path: '/cleaning', icon: <Eraser size={20} /> },
    { name: 'Visualization', path: '/visualization', icon: <LineChart size={20} /> },
    { name: 'AI Insights', path: '/insights', icon: <Lightbulb size={20} /> },
    { name: 'History', path: '/history', icon: <History size={20} /> },
    { name: 'Compare', path: '/compare', icon: <GitCompare size={20} /> },
  ];

  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col h-full shadow-sm z-10">
      <div className="p-6 flex items-center gap-3">
        <div className="bg-primary-600 p-2 rounded-lg text-white shadow-md">
          <Database size={24} />
        </div>
        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-primary-900">
          DataInsight AI
        </h1>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive
                  ? 'bg-primary-50 text-primary-700 font-semibold shadow-sm border border-primary-100'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`
            }
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>
      
      <div className="p-6 text-xs text-gray-400 text-center border-t border-gray-100">
        &copy; 2026 DataInsight AI
      </div>
    </div>
  );
};

export default Sidebar;
