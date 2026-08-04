import { useRef, useState } from 'react';
import { useData } from '../context/DataContext';
import { Navigate } from 'react-router-dom';
import { Lightbulb, Target, TrendingUp, AlertTriangle, FileText, Info, Loader2 } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const AIInsights = () => {
  const { activeDataset } = useData();
  const reportRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);

  if (!activeDataset) {
    return <Navigate to="/upload" replace />;
  }

  const { ai_insights, filename, quality_score } = activeDataset;

  if (!ai_insights) {
    return (
      <div className="p-8 text-center text-gray-500 mt-20">
        No insights available. Please upload a valid dataset.
      </div>
    );
  }

  const handleExportPDF = async () => {
    if (!reportRef.current) return;
    setIsExporting(true);
    
    try {
      const element = reportRef.current;
      const canvas = await html2canvas(element, { scale: 2, useCORS: true });
      const imgData = canvas.toDataURL('image/png');
      
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`DataInsight_Report_${filename}.pdf`);
    } catch (err) {
      console.error("Failed to export PDF", err);
      alert("Failed to export PDF. Please try again.");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="flex justify-between items-end mb-8">
        <div className="flex items-center gap-4">
          <div className="bg-primary-100 text-primary-600 p-3 rounded-xl">
            <Lightbulb size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">AI Insights & Analysis</h1>
            <p className="text-gray-500 mt-1 text-lg">Automated discoveries from your dataset.</p>
          </div>
        </div>
        <button 
          onClick={handleExportPDF}
          disabled={isExporting}
          className="bg-gray-900 hover:bg-gray-800 text-white px-5 py-2.5 rounded-xl font-medium transition-colors inline-flex items-center gap-2 shadow-sm"
        >
          {isExporting ? <Loader2 className="animate-spin" size={20} /> : <FileText size={20} />}
          {isExporting ? 'Generating PDF...' : 'Export PDF Report'}
        </button>
      </div>

      <div ref={reportRef} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        <div className="border-b border-gray-100 pb-6 mb-8 text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2">Executive Summary</h2>
          <p className="text-gray-500">Generated for <span className="font-semibold text-primary-700">{filename}</span></p>
          <div className="mt-4 inline-flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-full border border-gray-200">
             <span className="text-sm font-medium text-gray-600">Current Quality Score:</span>
             <span className={`font-bold ${quality_score > 80 ? 'text-green-600' : 'text-yellow-600'}`}>{quality_score}/100</span>
          </div>
        </div>

        <div className="mb-10">
          <div className="flex items-center gap-2 mb-6">
            <Target size={24} className="text-primary-500" />
            <h3 className="text-xl font-bold text-gray-900">Key Findings</h3>
          </div>
          <div className="bg-primary-50/50 p-6 rounded-2xl border border-primary-100">
            <ul className="space-y-4">
              {ai_insights.findings.map((insight: string, idx: number) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="bg-primary-100 text-primary-700 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="text-gray-800 leading-relaxed font-medium">{insight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-6">
            <AlertTriangle size={24} className="text-amber-500" />
            <h3 className="text-xl font-bold text-gray-900">Explainable Recommendations</h3>
          </div>
          
          {ai_insights.recommendations.length > 0 ? (
            <div className="grid gap-4">
              {ai_insights.recommendations.map((rec: any, idx: number) => (
                <div key={idx} className="bg-white border border-gray-200 p-5 rounded-2xl shadow-sm hover:border-amber-200 transition-colors">
                  <div className="flex gap-3 mb-3">
                    <div className="bg-amber-100 text-amber-600 rounded-full p-1.5 flex-shrink-0 h-fit">
                      <TrendingUp size={18} />
                    </div>
                    <h4 className="text-gray-900 font-bold text-lg">{rec.text}</h4>
                  </div>
                  <div className="ml-10 bg-gray-50 border-l-2 border-gray-300 p-3 rounded-r-lg text-sm text-gray-600 flex gap-2">
                    <Info size={16} className="text-gray-400 flex-shrink-0 mt-0.5" />
                    <p><span className="font-semibold text-gray-700">Why this matters:</span> {rec.reason}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 italic text-center p-6 bg-gray-50 rounded-xl">Your dataset is in excellent shape! No major actions required.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIInsights;
