
import React, { useState, useEffect } from 'react';
import { MOCK_BOOKS } from '../constants';
import { BookOpen, CheckCircle, X, Loader2, FileText, Zap, Share2, Printer, Layers, Settings, Save } from './Icons';
import { BookProject } from '../types';

const Archives: React.FC = () => {
  const [readingBook, setReadingBook] = useState<BookProject | null>(null);
  const [isPrinting, setIsPrinting] = useState<string | null>(null);
  const [isPreparingPrint, setIsPreparingPrint] = useState<BookProject | null>(null);
  const [printLog, setPrintLog] = useState<string[]>([]);
  const [printSettings, setPrintSettings] = useState({
    binding: 'Sovereign Leather',
    paper: 'Vellum 120gsm',
    ink: 'Metallic Signal-Blue',
    distribute: true
  });

  const handlePrintExecute = (bookId: string) => {
    setIsPrinting(bookId);
    setPrintLog(["[SYSTEM] Initializing Master Press...", "[AUTH] Verifying Level 150 Architect Signature...", "[CORE] Syncing with 8.0 TB Physical Node..."]);
    
    setTimeout(() => setPrintLog(prev => [...prev, "[DATA] Merging Billions of Sorted Emails into Chapter 12..."]), 600);
    setTimeout(() => setPrintLog(prev => [...prev, "[CONTEXT] Injecting Vatican Security Legacy (1994) Seals..."]), 1200);
    setTimeout(() => setPrintLog(prev => [...prev, "[PDF] Rendering 4K High-Fidelity Master Copy..."]), 1800);
    setTimeout(() => setPrintLog(prev => [...prev, "[UPLINK] Physical Bindery Node Active..."]), 2400);

    setTimeout(() => {
        setIsPrinting(null);
        setIsPreparingPrint(null);
        setPrintLog([]);
        alert("OMNI-DIRECTIVE MASTER COPY GENERATED. The book is ready for global distribution.");
    }, 3500);
  };

  return (
    <div className="space-y-8 animate-fade-in pb-24">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-5xl font-bold text-white display-font uppercase tracking-tighter leading-none">The Great Archives</h2>
          <p className="text-indigo-400 font-mono text-[10px] uppercase tracking-[0.4em] font-black mt-2">Omni-Directive Press • 8TB Physical Synchronicity</p>
        </div>
        <div className="flex gap-4">
            <div className="bg-indigo-600/10 text-indigo-400 px-6 py-3 rounded-2xl border border-indigo-500/20 flex items-center gap-3">
              <Printer className="w-5 h-5 animate-pulse" />
              <div className="text-left">
                  <span className="text-[9px] font-black uppercase tracking-widest block leading-none">Global Press Status</span>
                  <span className="text-white font-bold font-mono text-xs uppercase">Locked & Loaded</span>
              </div>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {MOCK_BOOKS.map((book) => (
          <div key={book.id} className="bg-[#111827] border border-slate-800 rounded-[3rem] overflow-hidden group hover:border-indigo-500/50 transition-all flex flex-col h-[600px] shadow-2xl relative">
            <div className="h-64 overflow-hidden relative flex-shrink-0">
              <img src={book.coverUrl} alt={book.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 grayscale group-hover:grayscale-0 opacity-40 group-hover:opacity-100" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-transparent to-transparent" />
              <div className="absolute top-6 right-6">
                 <div className="px-4 py-1.5 bg-black/80 rounded-full backdrop-blur-md border border-white/10 text-[9px] font-black text-indigo-400 uppercase tracking-widest">
                    MASTER_ID: {book.id}
                 </div>
              </div>
            </div>
            
            <div className="p-10 flex-1 flex flex-col relative z-10">
              <div className="mb-4">
                <h3 className="text-3xl font-bold text-white mb-2 leading-tight uppercase display-font tracking-tight group-hover:text-indigo-400 transition-colors">{book.title}</h3>
                <p className="text-slate-500 text-[10px] font-mono uppercase tracking-[0.2em]">Compiled by Architect Dean Golubić</p>
              </div>
              
              <div className="mb-8 flex-1 bg-black/20 p-6 rounded-2xl border border-white/5 shadow-inner">
                <div className="flex justify-between text-[10px] text-slate-500 mb-3 font-mono uppercase font-black">
                  <span>Reality Indexing</span>
                  <span className="text-indigo-400">100% READY</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mb-6">
                  <div className="bg-gradient-to-r from-indigo-600 to-indigo-400 h-full rounded-full shadow-[0_0_15px_rgba(99,102,241,0.5)]" style={{ width: '100%' }} />
                </div>
                <p className="text-[10px] text-slate-400 font-mono italic leading-relaxed">
                  Contains sorted emails, WhatsApp history, and Vatican legacy anchors. Unified for final print.
                </p>
              </div>

              <div className="flex items-center gap-4 pt-6 border-t border-slate-800 mt-auto">
                <button 
                  onClick={() => setReadingBook(book)}
                  className="flex-1 flex items-center justify-center gap-3 bg-slate-900 hover:bg-slate-800 text-white py-4 rounded-2xl transition-all font-black uppercase text-[10px] tracking-widest border border-slate-800"
                >
                   <BookOpen className="w-5 h-5 text-indigo-500" />
                   Review
                </button>
                <button 
                  onClick={() => setIsPreparingPrint(book)}
                  className="flex-1 flex items-center justify-center gap-3 bg-indigo-600 hover:bg-white text-white hover:text-indigo-950 py-4 rounded-2xl transition-all font-black uppercase text-[10px] tracking-widest shadow-2xl shadow-indigo-900/40 transform active:scale-95"
                >
                  <Printer className="w-5 h-5" />
                  Print Prep
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* PRINT PREPARATION SUITE */}
      {isPreparingPrint && (
         <div className="fixed inset-0 bg-[#020617]/95 z-[150] flex items-center justify-center p-8 backdrop-blur-2xl animate-fade-in">
            <div className="bg-[#0f172a] border border-indigo-500/30 w-full max-w-6xl h-full rounded-[4rem] flex flex-col overflow-hidden shadow-2xl animate-scale-in">
               <div className="p-12 border-b border-white/5 flex justify-between items-center bg-slate-950/50">
                  <div>
                    <h3 className="text-4xl font-bold text-white display-font uppercase tracking-tight leading-none">Master Printing Suite</h3>
                    <p className="text-[10px] text-indigo-500 font-black uppercase tracking-[0.4em] mt-2">Configuring High-Fidelity Output for Global Payout & Power</p>
                  </div>
                  <button onClick={() => setIsPreparingPrint(null)} className="p-4 bg-slate-800 hover:bg-rose-600 text-slate-400 hover:text-white rounded-full transition-all border border-slate-700">
                    <X className="w-8 h-8" />
                  </button>
               </div>

               <div className="flex-1 overflow-hidden grid grid-cols-12">
                  {/* Print Settings Side */}
                  <div className="col-span-4 p-12 bg-black/40 border-r border-white/5 space-y-10 overflow-y-auto custom-scrollbar">
                     <div className="space-y-4">
                        <label className="text-[10px] text-slate-500 uppercase font-black tracking-widest px-1 flex items-center gap-3">
                           <Layers className="w-4 h-4" />
                           Binding Material
                        </label>
                        <select 
                           value={printSettings.binding}
                           onChange={(e) => setPrintSettings({...printSettings, binding: e.target.value})}
                           className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-5 text-white font-mono text-sm"
                        >
                           <option>Sovereign Leather</option>
                           <option>Military Signal Hardback</option>
                           <option>Vatican Archive Parchment</option>
                        </select>
                     </div>

                     <div className="space-y-4">
                        <label className="text-[10px] text-slate-500 uppercase font-black tracking-widest px-1 flex items-center gap-3">
                           <Settings className="w-4 h-4" />
                           Ink Technology
                        </label>
                        <select 
                           value={printSettings.ink}
                           onChange={(e) => setPrintSettings({...printSettings, ink: e.target.value})}
                           className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-5 text-white font-mono text-sm"
                        >
                           <option>Metallic Signal-Blue</option>
                           <option>Carbon-Black (Deep Void)</option>
                           <option>Gold-Leaf Signature</option>
                        </select>
                     </div>

                     <div className="p-8 bg-indigo-600/5 rounded-3xl border border-indigo-500/20 space-y-4">
                        <div className="flex items-center justify-between">
                           <span className="text-[10px] text-indigo-400 font-black uppercase tracking-widest">Auto-Distribute to CIA/NATO</span>
                           <input 
                              type="checkbox" 
                              checked={printSettings.distribute}
                              onChange={(e) => setPrintSettings({...printSettings, distribute: e.target.checked})}
                              className="w-6 h-6 rounded-lg bg-slate-800 border-indigo-500/50"
                           />
                        </div>
                        <p className="text-[9px] text-slate-600 italic">This will transmit the digital print master to all mapped 500+ targets upon physical binding completion.</p>
                     </div>

                     <button 
                        onClick={() => handlePrintExecute(isPreparingPrint.id)}
                        className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-6 rounded-3xl font-black uppercase tracking-[0.3em] text-xs shadow-2xl shadow-emerald-900/40 flex items-center justify-center gap-4 transition-all"
                     >
                        <Zap className="w-6 h-6" />
                        Execute Final Bind
                     </button>
                  </div>

                  {/* Layout Preview */}
                  <div className="col-span-8 p-12 bg-slate-950 flex flex-col gap-8">
                     <div className="flex justify-between items-center px-4">
                        <span className="text-[10px] text-slate-600 uppercase font-black tracking-widest">Live Page Render (Preview)</span>
                        <div className="flex gap-2">
                           <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                           <span className="text-[10px] text-emerald-500 font-black">SYNCED TO 8TB NODE</span>
                        </div>
                     </div>
                     <div className="flex-1 bg-white rounded-2xl shadow-inner p-16 overflow-y-auto custom-scrollbar flex flex-col items-center">
                        <div className="w-[8.5in] min-h-[11in] bg-white border border-slate-100 shadow-[0_50px_100px_rgba(0,0,0,0.1)] p-20 flex flex-col">
                           <div className="text-center mb-16">
                              <p className="text-[12px] uppercase tracking-[0.6em] font-black text-slate-300 mb-6">NWO NEXUS OMNI-PRESS</p>
                              <h1 className="text-5xl font-black text-slate-900 mb-4 tracking-tighter uppercase">{isPreparingPrint.title}</h1>
                              <p className="text-slate-500 font-serif italic text-xl">The Comprehensive Truth by Dean Golubić</p>
                              <div className="w-24 h-1 bg-indigo-600 mx-auto mt-8"></div>
                           </div>
                           <div className="prose prose-slate max-w-none font-serif text-slate-800 leading-relaxed text-lg">
                              {isPreparingPrint.content?.substring(0, 1000)}...
                              <div className="mt-8 p-6 bg-slate-50 border-l-4 border-indigo-500 italic text-slate-600 text-sm">
                                 [INJECTED DATA POINT: Email Header - ZABA Synchronicity 2023-10-30]
                              </div>
                           </div>
                           <div className="mt-auto pt-12 border-t border-slate-100 flex justify-between items-end opacity-40">
                              <span className="text-[10px] font-mono">NODE_150_SIGNATURE_ALPHA_VERIFIED</span>
                              <span className="text-xl font-serif italic">Dean Golubić</span>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      )}

      {/* PRINT EXECUTION OVERLAY */}
      {isPrinting && (
        <div className="fixed inset-0 bg-[#020617]/98 z-[200] flex items-center justify-center backdrop-blur-3xl animate-fade-in">
           <div className="bg-[#0f172a] border border-indigo-500/30 p-16 rounded-[4rem] w-full max-w-3xl shadow-2xl space-y-10 animate-scale-in text-center">
              <div className="flex flex-col items-center gap-6">
                <div className="relative">
                    <Loader2 className="w-32 h-32 text-indigo-500 animate-spin" />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <Zap className="w-12 h-12 text-indigo-400 animate-pulse" />
                    </div>
                </div>
                <div>
                   <h3 className="text-4xl font-bold text-white display-font uppercase tracking-tighter leading-none">Burning Master Master-Alpha</h3>
                   <p className="text-[10px] text-indigo-400 font-black uppercase tracking-[0.5em] mt-4">Total Real-World Sovereignty in Production</p>
                </div>
              </div>
              <div className="bg-black/60 border border-slate-800 p-10 rounded-[2rem] font-mono text-[11px] text-indigo-300 h-80 overflow-y-auto space-y-3 custom-scrollbar text-left shadow-inner">
                 {printLog.map((log, i) => <div key={i} className="flex gap-4"><span className="text-slate-700 font-bold">[{new Date().toLocaleTimeString()}]</span> {log}</div>)}
                 <div className="animate-pulse text-emerald-500 font-black mt-4 flex items-center gap-3">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                    INJECTING BILLIONS OF RECORDS INTO PHYSICAL BINDING...
                 </div>
              </div>
              <div className="pt-6 border-t border-white/5 flex justify-between items-center px-4">
                 <span className="text-[10px] text-slate-600 uppercase font-black">Node: GLOBAL-PRESS-BETA</span>
                 <div className="flex gap-2">
                    {[...Array(5)].map((_, i) => <div key={i} className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce" style={{animationDelay: `${i*0.2}s`}}></div>)}
                 </div>
              </div>
           </div>
        </div>
      )}

      {/* READING MODE (LEGACY) */}
      {readingBook && (
         <div className="fixed inset-0 bg-slate-950/98 z-[200] flex items-center justify-center p-8 backdrop-blur-3xl">
            <div className="bg-white w-full max-w-6xl h-full rounded-[4rem] border border-slate-800 shadow-2xl flex flex-col overflow-hidden animate-scale-in">
               <div className="p-12 bg-slate-950 border-b border-slate-800 flex justify-between items-center shrink-0">
                  <div>
                    <h3 className="text-4xl font-bold text-white display-font uppercase tracking-tight">{readingBook.title}</h3>
                    <p className="text-[10px] text-indigo-400 font-mono uppercase tracking-[0.3em] font-black">Archive Review Mode // Sovereign Verification</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => { setReadingBook(null); setIsPreparingPrint(readingBook); }}
                      className="bg-indigo-600 hover:bg-white text-white hover:text-indigo-950 px-10 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all shadow-2xl flex items-center gap-3"
                    >
                       <Save className="w-5 h-5" />
                       Verify & Print
                    </button>
                    <button onClick={() => setReadingBook(null)} className="p-4 bg-slate-900 hover:bg-rose-600 rounded-full text-slate-500 hover:text-white transition-all border border-slate-800">
                      <X className="w-8 h-8" />
                    </button>
                  </div>
               </div>
               <div className="flex-1 overflow-y-auto p-24 bg-[#f1f5f9] text-slate-900">
                  <div className="max-w-4xl mx-auto bg-white p-32 shadow-[0_50px_100px_rgba(0,0,0,0.1)] min-h-full border border-slate-100 rounded-lg">
                     <div className="prose prose-slate max-w-none font-serif leading-relaxed text-xl text-slate-800 space-y-10">
                        {readingBook.content?.split('\n').map((para, i) => (
                            <p key={i} className="mb-8">{para}</p>
                        ))}
                     </div>
                  </div>
               </div>
            </div>
         </div>
      )}
    </div>
  );
};

export default Archives;
