import React from 'react';
import { SheetData } from '../types';
import { FileSpreadsheet, Download, Copy, Check, ExternalLink } from 'lucide-react';

interface DataPreviewProps {
  data: SheetData;
  onDownload: () => void;
  onCopy: () => void;
  onCreateSheet: () => void;
  copied: boolean;
}

const DataPreview: React.FC<DataPreviewProps> = ({ data, onDownload, onCopy, onCreateSheet, copied }) => {
  if (!data.rows || data.rows.length === 0) return null;

  return (
    <div className="w-full bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="p-6 border-b border-slate-100 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-green-100 rounded-lg text-green-700">
            <FileSpreadsheet className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">{data.title || "Generated Data"}</h2>
            <p className="text-sm text-slate-500">{data.rows.length} rows found</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
            <button
            onClick={onCopy}
            className="flex items-center gap-2 px-4 py-2 text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg text-sm font-medium transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
            {copied ? "Copied" : "Copy Data"}
          </button>
          <button
            onClick={onDownload}
            className="flex items-center gap-2 px-4 py-2 text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg text-sm font-medium transition-colors"
          >
            <Download className="w-4 h-4" />
            CSV
          </button>
           <button
            onClick={onCreateSheet}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium transition-colors shadow-sm"
          >
            <ExternalLink className="w-4 h-4" />
            Open in Google Sheets
          </button>
        </div>
      </div>

      <div className="overflow-x-auto custom-scrollbar">
        <table className="w-full text-left text-sm text-slate-600">
          <thead className="bg-slate-50 text-xs uppercase font-semibold text-slate-500 border-b border-slate-200">
            <tr>
              {data.headers.map((header, i) => (
                <th key={i} className="px-6 py-4 whitespace-nowrap">{header}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.rows.map((row, rowIndex) => (
              <tr key={rowIndex} className="hover:bg-slate-50 transition-colors">
                {row.map((cell, cellIndex) => (
                  <td key={cellIndex} className="px-6 py-4 whitespace-nowrap max-w-xs truncate" title={cell}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="bg-slate-50 px-6 py-3 border-t border-slate-200 text-xs text-slate-500 flex justify-between items-center">
         <span>Previewing {data.rows.length} items</span>
         <span className="flex items-center gap-1 text-green-600 font-medium">
            <Check className="w-3 h-3" /> Ready for Drive
         </span>
      </div>
    </div>
  );
};

export default DataPreview;