import React, { useState } from 'react';
import { MOCK_LIBRARY } from '../constants';
import { FileText, X } from './Icons';
import { LibraryDoc } from '../types';

const Library: React.FC = () => {
  const [selectedDoc, setSelectedDoc] = useState<LibraryDoc | null>(null);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-white display-font">NWO Classified Library</h2>
          <p className="text-slate-400">Eternal Repository for Protocol & Doctrine.</p>
        </div>
        <div className="bg-blue-500/10 text-blue-400 px-4 py-2 rounded-full border border-blue-500/20">
          SECURE ARCHIVE
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_LIBRARY.map((doc) => (
          <div 
            key={doc.id} 
            onClick={() => setSelectedDoc(doc)}
            className="bg-slate-800 border border-slate-700 hover:border-indigo-500 rounded-xl p-6 cursor-pointer transition-all hover:bg-slate-750 group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-2 opacity-50">
               {doc.securityLevel === 'Top Secret' && <span className="text-xs bg-red-900 text-red-300 px-2 py-1 rounded border border-red-800">TOP SECRET</span>}
               {doc.securityLevel === 'Classified' && <span className="text-xs bg-amber-900 text-amber-300 px-2 py-1 rounded border border-amber-800">CLASSIFIED</span>}
               {doc.securityLevel === 'Public' && <span className="text-xs bg-green-900 text-green-300 px-2 py-1 rounded border border-green-800">PUBLIC</span>}
            </div>
            <FileText className="w-10 h-10 text-indigo-400 mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-lg font-bold text-white mb-2">{doc.title}</h3>
            <p className="text-slate-500 text-xs mb-4 uppercase tracking-wider">{doc.type}</p>
            <p className="text-slate-400 text-sm line-clamp-2">{doc.content}</p>
            <div className="mt-4 pt-4 border-t border-slate-700 text-xs text-slate-500">
               Archived: {doc.date}
            </div>
          </div>
        ))}
      </div>

      {selectedDoc && (
        <div className="fixed inset-0 bg-slate-900/90 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-slate-800 w-full max-w-2xl rounded-2xl border border-slate-600 shadow-2xl relative flex flex-col max-h-[90vh]">
            <div className="p-6 border-b border-slate-700 flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-bold text-white display-font">{selectedDoc.title}</h3>
                <span className="text-xs text-indigo-400 uppercase tracking-widest">{selectedDoc.securityLevel} // {selectedDoc.type}</span>
              </div>
              <button onClick={() => setSelectedDoc(null)} className="text-slate-400 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-8 overflow-y-auto flex-1 bg-slate-900/50 font-mono text-slate-300 leading-relaxed whitespace-pre-wrap">
              {selectedDoc.content}
              <div className="mt-8 pt-8 border-t border-slate-700/50 text-xs text-slate-600">
                <p>NWO NEXUS OS - SECURE DOCUMENT VIEWER</p>
                <p>DO NOT DISTRIBUTE WITHOUT CLEARANCE.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Library;
