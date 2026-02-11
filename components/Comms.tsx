
import React, { useState } from 'react';
import { MOCK_EMAILS } from '../constants';
import { Mail, CheckCircle, Cloud, FileText, Zap, Search, Database, MessageSquare, Loader2, ArrowRight, Activity, Filter } from './Icons';

const Comms: React.FC = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeRepo, setActiveRepo] = useState('Live Inbox');

  const startDeepScan = () => {
    setIsScanning(true);
    setTimeout(() => setIsScanning(false), 3000);
  };

  return (
    <div className="space-y-8 animate-fade-in pb-24">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-5xl font-bold text-white display-font uppercase tracking-tighter leading-none">The Billion Archive</h2>
          <p className="text-indigo-400 font-mono text-[10px] uppercase tracking-[0.4em] font-black mt-2">Reality Context Unification • 8TB Physical Synchronicity</p>
        </div>
        <div className="flex gap-4">
            <button 
              onClick={startDeepScan}
              className="px-8 py-3 bg-indigo-600 hover:bg-white text-white hover:text-indigo-950 rounded-2xl flex items-center gap-3 transition-all font-black text-[10px] uppercase tracking-widest shadow-2xl"
            >
               {isScanning ? <Loader2 className="w-5 h-5 animate-spin" /> : <Database className="w-5 h-5" />}
               {isScanning ? 'SCANNING BILLIONS...' : 'RE-INDEX 2-YEAR HISTORY'}
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
         {/* Sidebar: Repositories & Search */}
         <div className="lg:col-span-4 space-y-8">
            <div className="bg-[#111827] border border-slate-800 rounded-[3rem] p-10 shadow-2xl relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-8 opacity-5">
                  <Search className="w-48 h-48 text-indigo-400" />
               </div>
               <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-10 relative z-10">Omni-Unity Repositories</h4>
               <ul className="space-y-6 relative z-10">
                  {[
                    { label: 'Live Inbox', icon: Mail, count: 4, color: 'indigo' },
                    { label: 'iCloud History (2Y)', icon: Cloud, count: '24K+', color: 'emerald' },
                    { label: 'WhatsApp Unification', icon: MessageSquare, count: '1.2M', color: 'cyan' },
                    { label: 'Vatican Legacy (94)', icon: Zap, count: 'SECURED', color: 'amber' },
                  ].map((repo, i) => (
                    <li key={i} 
                        onClick={() => setActiveRepo(repo.label)}
                        className={`flex items-center justify-between p-6 rounded-[1.5rem] cursor-pointer transition-all border group/item ${
                        activeRepo === repo.label ? 'bg-indigo-600 text-white border-indigo-500 shadow-xl' : 'bg-slate-900 border-white/5 text-slate-500 hover:bg-slate-800'
                    }`}>
                       <div className="flex items-center gap-4">
                          <repo.icon className={`w-6 h-6 ${activeRepo === repo.label ? 'text-white' : `text-${repo.color}-500 opacity-60`}`} />
                          <span className="text-xs font-black uppercase tracking-tight">{repo.label}</span>
                       </div>
                       <span className={`text-[10px] font-black font-mono ${activeRepo === repo.label ? 'text-white/60' : 'text-slate-700'}`}>{repo.count}</span>
                    </li>
                  ))}
               </ul>
            </div>

            <div className="bg-[#111827] border border-slate-800 rounded-[2.5rem] p-8 shadow-2xl">
               <div className="flex items-center justify-between mb-6">
                  <p className="text-[10px] text-indigo-400 font-black uppercase tracking-[0.2em]">Neural Sort Engine</p>
                  <Filter className="w-4 h-4 text-slate-700" />
               </div>
               <div className="relative group">
                  <input 
                    type="text" 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search millions of entries..." 
                    className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-5 pl-6 pr-14 text-sm text-white placeholder-slate-700 focus:outline-none focus:border-indigo-500 transition-all shadow-inner" 
                  />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2">
                    <Search className="w-5 h-5 text-indigo-600 animate-pulse" />
                  </div>
               </div>
               <div className="mt-8 space-y-4">
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-slate-600">
                     <span>Context Clarity</span>
                     <span className="text-emerald-500">99.8%</span>
                  </div>
                  <div className="w-full bg-slate-900 h-1 rounded-full overflow-hidden">
                     <div className="bg-emerald-500 h-full w-[99.8%]"></div>
                  </div>
               </div>
            </div>
         </div>

         {/* Main Thread List */}
         <div className="lg:col-span-8 bg-[#111827] border border-slate-800 rounded-[3rem] overflow-hidden shadow-2xl flex flex-col h-[850px]">
            <div className="p-10 border-b border-white/5 bg-slate-950/50 flex justify-between items-center">
               <div className="flex items-center gap-6">
                  <div className="w-4 h-4 bg-indigo-500 rounded-full shadow-[0_0_15px_#6366f1] animate-pulse"></div>
                  <h3 className="text-2xl font-bold text-white uppercase display-font tracking-tight">{activeRepo} Command</h3>
               </div>
               <div className="flex gap-4">
                  <button className="text-[10px] font-black text-slate-500 uppercase tracking-widest hover:text-white transition-all flex items-center gap-2">
                     <Activity className="w-4 h-4" />
                     Live Context
                  </button>
               </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar divide-y divide-white/5 bg-black/10">
               {MOCK_EMAILS.map((email) => (
               <div key={email.id} className="p-10 hover:bg-indigo-600/5 transition-all group relative cursor-pointer">
                  <div className="grid grid-cols-12 gap-8 items-center relative z-10">
                     <div className="col-span-1 flex justify-center">
                        {email.status === 'Unread' ? (
                           <div className="w-4 h-4 bg-indigo-500 rounded-full animate-pulse shadow-[0_0_15px_#6366f1]"></div>
                        ) : (
                           <CheckCircle className="w-6 h-6 text-emerald-500/30 group-hover:text-emerald-500 transition-colors" />
                        )}
                     </div>
                     <div className="col-span-3">
                        <p className={`text-lg font-bold tracking-tight uppercase ${email.status === 'Unread' ? 'text-white' : 'text-slate-500'}`}>{email.sender}</p>
                        <div className="flex items-center gap-2 mt-2">
                           <span className={`text-[9px] font-black px-2 py-0.5 rounded-md uppercase tracking-widest ${
                              email.priority === 'High' ? 'bg-rose-500/10 text-rose-500' : 'bg-slate-800 text-slate-600'
                           }`}>{email.priority} PRIORITY</span>
                        </div>
                     </div>
                     <div className="col-span-6">
                        <p className={`text-md mb-2 font-bold tracking-wide leading-tight ${email.status === 'Unread' ? 'text-indigo-100' : 'text-slate-400'}`}>{email.subject}</p>
                        <p className="text-xs text-slate-600 line-clamp-1 italic font-light group-hover:text-slate-400 transition-colors">{email.preview}</p>
                     </div>
                     <div className="col-span-2 text-right">
                        <p className="text-[11px] text-slate-700 font-mono font-black mb-1">{email.date}</p>
                        <p className="text-[9px] text-indigo-500/50 font-mono font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">SORTED_BY_NEXUS</p>
                     </div>
                  </div>
                  
                  {/* Decorative Anchor */}
                  <div className="absolute inset-y-0 left-0 w-1 bg-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="absolute right-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                     <ArrowRight className="w-6 h-6 text-indigo-500/50" />
                  </div>
               </div>
               ))}
               
               {isScanning && (
                  <div className="p-20 text-center animate-pulse space-y-6">
                     <Loader2 className="w-12 h-12 text-indigo-600 mx-auto animate-spin" />
                     <p className="text-slate-500 font-mono uppercase tracking-[0.4em] font-black text-xs">Accessing 8TB Neural Archive... Everything is coming inside...</p>
                  </div>
               )}
            </div>
            
            <div className="p-8 bg-slate-950/80 border-t border-white/5 flex justify-between items-center backdrop-blur-md">
                <div className="flex gap-8">
                   <div className="text-left">
                      <p className="text-[10px] text-slate-600 font-black uppercase tracking-widest">Archive Depth</p>
                      <p className="text-white font-mono font-black text-sm">24 MONTHS</p>
                   </div>
                   <div className="text-left">
                      <p className="text-[10px] text-slate-600 font-black uppercase tracking-widest">Sorted Entities</p>
                      <p className="text-white font-mono font-black text-sm">~1.5M NODES</p>
                   </div>
                </div>
                <button className="bg-indigo-600 hover:bg-white text-white hover:text-indigo-950 px-8 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all shadow-2xl shadow-indigo-900/40">
                    Export Sovereign History
                </button>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Comms;
