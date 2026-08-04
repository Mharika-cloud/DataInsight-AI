
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Database, Sparkles, LineChart, ShieldCheck, ArrowRight } from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 font-sans overflow-hidden w-full">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="bg-primary-600 p-2 rounded-xl text-white shadow-lg">
            <Database size={24} />
          </div>
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-primary-900 tracking-tight">
            DataInsight AI
          </h1>
        </div>
        <div className="flex gap-6 items-center">
          <button 
            onClick={() => navigate('/upload')}
            className="bg-gray-900 hover:bg-gray-800 text-white px-6 py-2.5 rounded-full font-medium transition-all shadow-md hover:shadow-lg"
          >
            Launch Platform
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-10 pt-20 pb-32 flex flex-col lg:flex-row items-center gap-16">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1"
        >
          <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 px-4 py-2 rounded-full font-medium text-sm mb-6 shadow-sm border border-primary-200">
            <Sparkles size={16} />
            <span>Enterprise Edition 2.0 Now Available</span>
          </div>
          <h1 className="text-6xl md:text-7xl font-extrabold text-gray-900 leading-tight mb-8 tracking-tight">
            Transform Raw Data into <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-primary-800">Intelligent Insights</span>
          </h1>
          <p className="text-xl text-gray-500 mb-10 leading-relaxed max-w-2xl">
            Upload any messy dataset. Our AI instantly profiles, cleans, and visualizes it—generating actionable business recommendations in seconds.
          </p>
          <div className="flex gap-4">
            <button 
              onClick={() => navigate('/upload')}
              className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 flex items-center gap-3"
            >
              Get Started Free <ArrowRight size={20} />
            </button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="flex-1 relative"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-primary-100 to-transparent rounded-3xl transform rotate-3 scale-105 -z-10"></div>
          <div className="bg-white p-8 rounded-3xl shadow-2xl border border-gray-100 relative">
            <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-100">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center text-primary-600">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Data Quality Score</h3>
                  <p className="text-sm text-gray-500">Real-time assessment</p>
                </div>
              </div>
              <div className="text-4xl font-extrabold text-primary-600">98/100</div>
            </div>
            
            <div className="space-y-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400">
                    <LineChart size={20} />
                  </div>
                  <div className="flex-1">
                    <div className="h-2.5 bg-gray-200 rounded-full w-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.random() * 40 + 60}%` }}
                        transition={{ duration: 1.5, delay: 0.5 + (i * 0.2) }}
                        className="h-full bg-primary-500"
                      />
                    </div>
                  </div>
                  <div className="w-12 text-right font-medium text-gray-600">
                    OK
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default LandingPage;
