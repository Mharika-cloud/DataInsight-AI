import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import LandingPage from './pages/LandingPage';
import DashboardHome from './pages/DashboardHome';
import DataUpload from './pages/DataUpload';
import DataCleaning from './pages/DataCleaning';
import Visualization from './pages/Visualization';
import AIInsights from './pages/AIInsights';
import History from './pages/History';
import Compare from './pages/Compare';

function App() {
  return (
    <Router>
      <div className="flex h-screen bg-gray-50 text-gray-900 font-sans w-full">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route
            path="/*"
            element={
              <div className="flex h-screen w-full">
                <Sidebar />
                <main className="flex-1 overflow-y-auto relative">
                  <Routes>
                    <Route path="/dashboard" element={<DashboardHome />} />
                    <Route path="/upload" element={<DataUpload />} />
                    <Route path="/cleaning" element={<DataCleaning />} />
                    <Route path="/visualization" element={<Visualization />} />
                    <Route path="/insights" element={<AIInsights />} />
                    <Route path="/history" element={<History />} />
                    <Route path="/compare" element={<Compare />} />
                    <Route path="*" element={<Navigate to="/upload" replace />} />
                  </Routes>
                </main>
              </div>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
