import { useState, useRef } from 'react';
import { Upload, FileText, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { uploadDataset } from '../services/api';

const DataUpload = () => {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [progressState, setProgressState] = useState('');
  const [error, setError] = useState('');
  
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { setActiveDataset } = useData();

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (selectedFile: File) => {
    setError('');
    if (selectedFile.type !== 'text/csv' && !selectedFile.name.endsWith('.csv')) {
      setError('Please upload a valid CSV file.');
      return;
    }
    setFile(selectedFile);
  };

  const onButtonClick = () => {
    inputRef.current?.click();
  };

  const handleUpload = async () => {
    if (!file) return;
    setIsUploading(true);
    setError('');
    setProgressState('Uploading file to secure server...');
    
    // Simulate real-time progress steps for UX
    const steps = [
       { time: 800, text: 'Profiling dataset structure...' },
       { time: 1800, text: 'Analyzing data quality and distributions...' },
       { time: 2800, text: 'Generating AI Insights...' }
    ];
    
    const timeouts = steps.map(step => 
       setTimeout(() => setProgressState(step.text), step.time)
    );
    
    try {
      const data = await uploadDataset(file);
      timeouts.forEach(clearTimeout);
      setProgressState('Complete! Redirecting...');
      setTimeout(() => {
         setActiveDataset(data);
         navigate('/dashboard');
      }, 600);
    } catch (err: any) {
      timeouts.forEach(clearTimeout);
      setError(err.response?.data?.detail || 'Failed to upload dataset. Please try again.');
      setIsUploading(false);
    }
  };

  return (
    <div className="p-8 h-full flex flex-col items-center justify-center bg-gray-50">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-4 tracking-tight">Start Your Data Journey</h1>
          <p className="text-lg text-gray-500">Upload your raw dataset and let AI do the heavy lifting.</p>
        </div>

        <div 
          className={`relative border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300 ${
            dragActive ? 'border-primary-500 bg-primary-50' : 'border-gray-300 bg-white hover:border-primary-400 hover:bg-gray-50'
          } ${isUploading ? 'opacity-80 scale-[0.98]' : ''}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            ref={inputRef}
            type="file"
            accept=".csv"
            onChange={handleChange}
            className="hidden"
          />
          
          <div className="flex flex-col items-center justify-center space-y-4 relative z-10">
            {isUploading ? (
               <div className="bg-primary-100 p-4 rounded-full text-primary-600 mb-2">
                 <Loader2 className="animate-spin" size={40} />
               </div>
            ) : (
               <div className="bg-primary-100 p-4 rounded-full text-primary-600 mb-2">
                 <Upload size={40} />
               </div>
            )}
            
            {file ? (
              <div className="flex flex-col items-center gap-3 mt-4">
                <div className="flex items-center gap-2 text-primary-700 font-medium text-lg bg-white px-6 py-3 rounded-xl border border-primary-100 shadow-sm">
                  <FileText size={24} />
                  <span>{file.name}</span>
                  <span className="text-gray-400 text-sm ml-2">({(file.size / 1024 / 1024).toFixed(2)} MB)</span>
                </div>
                
                {isUploading && (
                   <div className="mt-4 flex flex-col items-center animate-pulse">
                     <p className="text-primary-600 font-medium">{progressState}</p>
                     <div className="w-64 h-2 bg-gray-200 rounded-full mt-3 overflow-hidden">
                        <div className="h-full bg-primary-500 animate-[progress_3s_ease-in-out_infinite]" style={{ width: '100%', transformOrigin: 'left', animationName: 'progress' }}></div>
                     </div>
                   </div>
                )}
              </div>
            ) : (
              <div>
                <p className="text-xl font-medium text-gray-700 mb-1">Drag & drop your CSV here</p>
                <p className="text-gray-400">or click to browse from your computer</p>
              </div>
            )}
            
            {!isUploading && (
               <button
                 onClick={file ? handleUpload : onButtonClick}
                 className={`mt-8 px-10 py-4 rounded-xl font-semibold text-lg transition-all ${
                   file 
                     ? 'bg-primary-600 hover:bg-primary-700 text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5' 
                     : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                 } flex items-center justify-center`}
               >
                 {file ? 'Process Dataset' : 'Select File'}
               </button>
            )}
          </div>
        </div>
        
        {error && (
          <div className="mt-6 p-4 bg-red-50 text-red-600 rounded-xl border border-red-100 text-center font-medium">
            {error}
          </div>
        )}
      </div>
      
      <style>{`
        @keyframes progress {
          0% { transform: scaleX(0); }
          50% { transform: scaleX(0.7); }
          100% { transform: scaleX(1); }
        }
      `}</style>
    </div>
  );
};

export default DataUpload;
