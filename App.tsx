import React, { useState, useCallback } from 'react';
import { parseData } from './services/geminiService';
import { convertToCSV, convertToTSV, downloadCSV, copyToClipboard } from './utils/csvHelper';
import { SheetData, ProcessingState, SAMPLE_DATA } from './types';
import DataPreview from './components/ProductTable';
import { downloadProjectZip } from './utils/projectZipper';
import { Sparkles, FileText, Table, AlertCircle, Loader2, ArrowRight, Trash2, Download } from 'lucide-react';

const App: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [data, setData] = useState<SheetData | null>(null);
  const [processingState, setProcessingState] = useState<ProcessingState>({ status: 'idle' });
  const [copied, setCopied] = useState(false);

  const handleProcess = async () => {
    if (!inputText.trim()) return;

    setProcessingState({ status: 'processing', message: 'Gemini is structuring your data...' });
    setData(null);
    
    try {
      const result = await parseData(inputText);
      setData(result);
      setProcessingState({ status: 'complete' });
    } catch (error) {
      setProcessingState({ 
        status: 'error', 
        message: 'Failed to process data. Please ensure your input text is readable and try again.' 
      });
    }
  };

  const handleClear = useCallback(() => {
    setInputText('');
    setData(null);
    setProcessingState({ status: 'idle' });
    setCopied(false);
  }, []);

  const handleDownload = useCallback(() => {
    if (!data) return;
    const csv = convertToCSV(data);
    downloadCSV(csv, `${data.title.replace(/\s+/g, '_').toLowerCase()}.csv`);
  }, [data]);

  const handleCopy = useCallback(async () => {
     if (!data) return;
     const tsv = convertToTSV(data);
     
     const success = await copyToClipboard(tsv);
     if (success) {
         setCopied(true);
         setTimeout(() => setCopied(false), 2000);
     }
  }, [data]);

  const handleCreateSheet = useCallback(async () => {
    if (!data) return;
    // Copy data first
    const tsv = convertToTSV(data);
    await copyToClipboard(tsv);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);

    // Open new sheet
    window.open('https://sheets.new', '_blank');
  }, [data]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center text-white">
              <Table size={20} strokeWidth={2.5} />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-800">SheetGenie</h1>
          </div>
          <div className="flex items-center gap-4">
             <button 
                onClick={downloadProjectZip}
                className="hidden md:flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800 transition-colors"
                title="Download Project Source"
             >
                <Download className="w-4 h-4" />
                <span>Source Code</span>
             </button>
             <div className="text-xs md:text-sm text-slate-500 font-medium hidden sm:block">
                AI-Powered Sheet Creator
             </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8 md:py-12 space-y-12">
        
        {/* Hero Section */}
        <section className="text-center space-y-4 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Turn any list into a <span className="text-green-600">Google Sheet</span>
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Paste messy product lists, technical tables, or notes. Gemini will structure it, and we'll help you send it straight to your Drive.
          </p>
        </section>

        {/* Input Section */}
        <section className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden md:flex">
          
          <div className="flex-1 p-6 md:p-8 space-y-4">
             <div className="flex justify-between items-center mb-2">
                <label htmlFor="input" className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                   <FileText className="w-4 h-4" />
                   Input Data
                </label>
                <button 
                  onClick={() => setInputText(SAMPLE_DATA)}
                  className="text-xs text-green-600 hover:text-green-700 font-medium hover:underline transition-all"
                >
                  Load Solar Inverter Example
                </button>
             </div>
             <textarea
                id="input"
                className="w-full h-64 p-4 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all resize-none text-sm font-mono leading-relaxed"
                placeholder="Paste your raw text, list, or table here..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
             />
             <div className="flex justify-end pt-2 gap-3">
                {(inputText || data) && (
                    <button
                        onClick={handleClear}
                        className="flex items-center gap-2 px-4 py-3 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-xl font-medium transition-colors"
                        title="Clear input and results"
                    >
                        <Trash2 className="w-5 h-5" />
                        Clear
                    </button>
                )}
                <button
                    onClick={handleProcess}
                    disabled={!inputText.trim() || processingState.status === 'processing'}
                    className={`
                        flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white shadow-lg shadow-green-600/20 transition-all transform active:scale-95
                        ${!inputText.trim() || processingState.status === 'processing' 
                            ? 'bg-slate-300 cursor-not-allowed text-slate-500' 
                            : 'bg-green-600 hover:bg-green-700 hover:shadow-xl hover:-translate-y-0.5'
                        }
                    `}
                >
                    {processingState.status === 'processing' ? (
                        <>
                           <Loader2 className="w-5 h-5 animate-spin" />
                           Processing...
                        </>
                    ) : (
                        <>
                           <Sparkles className="w-5 h-5" />
                           Process with AI
                        </>
                    )}
                </button>
             </div>
             {processingState.status === 'error' && (
                 <div className="p-3 bg-red-50 text-red-600 rounded-lg text-sm flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
                    <AlertCircle className="w-4 h-4" />
                    {processingState.message}
                 </div>
             )}
          </div>

          <div className="md:w-1/3 bg-slate-50 p-6 md:p-8 border-t md:border-t-0 md:border-l border-slate-200 flex flex-col justify-center space-y-6">
              <div className="space-y-4">
                  <h3 className="font-semibold text-slate-800">How to use</h3>
                  <div className="space-y-4">
                      <div className="flex gap-3">
                          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm shrink-0">1</div>
                          <p className="text-sm text-slate-600">Paste any text. We support tables, lists, and messy notes.</p>
                      </div>
                      <div className="flex gap-3">
                          <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold text-sm shrink-0">2</div>
                          <p className="text-sm text-slate-600">Gemini automatically identifies headers and formats rows.</p>
                      </div>
                      <div className="flex gap-3">
                          <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold text-sm shrink-0">3</div>
                          <p className="text-sm text-slate-600">Click <strong>Open in Google Sheets</strong>. We'll copy the data so you can just paste (Ctrl+V) it in!</p>
                      </div>
                  </div>
              </div>
          </div>
        </section>

        {/* Output Section */}
        {data && (
           <DataPreview 
             data={data} 
             onDownload={handleDownload} 
             onCopy={handleCopy}
             onCreateSheet={handleCreateSheet}
             copied={copied}
           />
        )}
      </main>
      
      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-auto py-8">
        <div className="max-w-6xl mx-auto px-4 flex flex-col items-center gap-4">
          <p className="text-slate-400 text-sm">© {new Date().getFullYear()} SheetGenie. Powered by Google Gemini.</p>
           <button 
             onClick={downloadProjectZip}
             className="text-slate-400 hover:text-slate-600 text-xs flex items-center gap-1 transition-colors"
          >
             <Download className="w-3 h-3" /> Download Source Code
          </button>
        </div>
      </footer>
    </div>
  );
};

export default App;