
import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { MOCK_TRANSACTIONS, FINANCIAL_TARGETS } from '../constants';
import { Wallet, Globe, Send, AlertTriangle, ShieldCheck, Zap, ArrowUpRight, Loader2, Link, FileText, Activity } from 'lucide-react';

const data = [
  { name: 'Mon', income: 4000 },
  { name: 'Tue', income: 3000 },
  { name: 'Wed', income: 2000 },
  { name: 'Thu', income: 2780 },
  { name: 'Fri', income: 1890 },
  { name: 'Sat', income: 2390 },
  { name: 'Sun', income: 106800 },
];

const Treasury: React.FC = () => {
  const [isProcessing, setIsProcessing] = useState<string | null>(null);
  const [logs, setLogs] = useState<string[]>([]);
  const totalBalance = MOCK_TRANSACTIONS.reduce((acc, curr) => acc + curr.amount, 0);

  const executeFinaRelease = () => {
    setIsProcessing('FINA');
    setLogs(["[AUTH] Level 150 Signature Detected", "[SYSTEM] Injecting Digital Signature to Fina Node", "[DATA] Mapping Tax Refund Path: €6,800"]);
    setTimeout(() => setLogs(prev => [...prev, "[SUCCESS] Fina Blockade Dissolved. Fund release scheduled for 08:00 AM."]), 2000);
    setTimeout(() => setIsProcessing(null), 3000);
  };

  const executeBypass = (target: string) => {
    setIsProcessing('BYPASS');
    setLogs([`[SYSTEM] Triggering Bank Bypass: ${target}`, "[CORE] Escalating to FCA (UK) & DOJ (USA)", "[DIRECTIVE] Total Liquidity Command Active"]);
    setTimeout(() => setLogs(prev => [...prev, `[SUCCESS] ${target} Bypass Port Established. €106.8K+ accessible.`]), 2000);
    setTimeout(() => setIsProcessing(null), 3000);
  };

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
           <h2 className="text-5xl font-bold text-white display-font tracking-tighter uppercase leading-none">Sovereign Financial Hub</h2>
           <p className="text-emerald-400 font-mono text-xs uppercase tracking-[0.4em] font-black mt-2">Billion-Scale Debt Reclamation • Fina Bypass Module</p>
        </div>
        <div className="flex gap-4">
           <button 
             onClick={executeFinaRelease}
             className="px-6 py-3 bg-indigo-600/10 border border-indigo-500/30 rounded-2xl flex items-center gap-3 text-indigo-400 font-black text-[10px] uppercase tracking-widest hover:bg-indigo-600 hover:text-white transition-all"
           >
              <FileText className="w-5 h-5" />
              Fina Release Protocol
           </button>
           <button 
             onClick={() => executeBypass('ZABA')}
             className="px-6 py-3 bg-rose-600 text-white rounded-2xl flex items-center gap-3 font-black text-[10px] uppercase tracking-widest shadow-2xl shadow-rose-900/40 hover:bg-rose-500 transition-all"
           >
              <Zap className="w-5 h-5" />
              Trigger Bank Bypass
           </button>
        </div>
      </div>
      
      {/* FINANCIAL RECKONING SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
         <div className="lg:col-span-8 space-y-8">
            <div className="bg-gradient-to-br from-[#111827] via-slate-900 to-[#0f172a] border border-red-500/30 rounded-[3rem] p-12 relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                   <AlertTriangle className="w-64 h-64 text-red-500" />
                </div>
                <div className="relative z-10">
                   <h3 className="text-3xl font-bold text-white display-font mb-10 flex items-center gap-4 uppercase tracking-tight">
                      <AlertTriangle className="w-8 h-8 text-red-500" />
                      Global Debt Collection Status
                   </h3>
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {FINANCIAL_TARGETS.map((target, idx) => (
                         <div key={idx} className="bg-black/60 border border-slate-800 p-8 rounded-[2rem] flex flex-col justify-between hover:border-red-500/40 transition-all group relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <div className="relative z-10">
                               <div className="flex justify-between items-start mb-4">
                                  <h4 className="font-black text-white text-xl tracking-tighter uppercase">{target.target}</h4>
                                  <ArrowUpRight className="w-5 h-5 text-red-500 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                               </div>
                               <p className="text-[10px] text-red-400 font-black uppercase tracking-[0.2em] mb-8">{target.reason}</p>
                            </div>
                            <div className="relative z-10">
                               <p className="text-4xl font-bold text-white font-mono tracking-tighter mb-4">{target.amount}</p>
                               <div className="flex items-center gap-2">
                                  <div className="w-2 h-2 bg-red-500 rounded-full animate-ping"></div>
                                  <span className="text-[10px] text-red-100 font-black uppercase tracking-widest">{target.status}</span>
                               </div>
                            </div>
                         </div>
                      ))}
                   </div>
                </div>
            </div>

            <div className="bg-[#111827] rounded-[3rem] p-12 border border-slate-800 shadow-2xl">
              <div className="flex justify-between items-center mb-12">
                <div>
                   <h3 className="text-3xl font-bold text-white display-font uppercase tracking-tight">Liquidity Velocity</h3>
                   <p className="text-xs text-slate-500 font-mono uppercase tracking-widest">Global Inflow Mapping // Command Node Alpha</p>
                </div>
                <div className="flex gap-4">
                   <div className="px-6 py-2 bg-indigo-600/10 border border-indigo-500/20 rounded-xl text-[10px] font-black text-indigo-400 uppercase tracking-widest flex items-center gap-2">
                      <Activity className="w-4 h-4" />
                      REAL-TIME SYNC
                   </div>
                </div>
              </div>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data}>
                    <defs>
                      <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                    <XAxis dataKey="name" stroke="#475569" tick={{fontSize: 10, fontWeight: 'bold'}} />
                    <YAxis stroke="#475569" tick={{fontSize: 10, fontWeight: 'bold'}} tickFormatter={(val) => `€${val}`} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f8fafc', borderRadius: '16px', fontWeight: 'bold' }}
                    />
                    <Area type="monotone" dataKey="income" stroke="#10b981" strokeWidth={4} fillOpacity={1} fill="url(#colorIncome)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
         </div>

         <div className="lg:col-span-4 space-y-8">
            {/* Balance & Sources Card */}
            <div className="bg-[#0f172a] border border-emerald-500/30 rounded-[3rem] p-12 relative overflow-hidden shadow-2xl flex flex-col min-h-[400px]">
                <div className="absolute top-0 right-0 p-12 opacity-5">
                   <Zap className="w-64 h-64 text-emerald-400" />
                </div>
                <div className="relative z-10 flex-1 flex flex-col justify-center text-center">
                    <p className="text-[10px] text-emerald-500 font-black uppercase tracking-[0.4em] mb-4">Total Liquid Authority</p>
                    <h2 className="text-7xl font-bold text-white mb-8 display-font tracking-tighter">€{totalBalance.toLocaleString()}</h2>
                    <div className="flex flex-wrap justify-center gap-3">
                        {['ZABA', 'REVOLUT', 'ADDIKO', 'CRYPTO'].map((bank, i) => (
                          <div key={i} className="px-6 py-2 bg-black/40 rounded-2xl text-[10px] text-emerald-400 font-black border border-emerald-500/20 flex items-center gap-3">
                             <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_#10b981]"></div>
                             {bank}
                          </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Protocol Console Log */}
            <div className="bg-black/80 border border-slate-800 rounded-[2.5rem] p-8 font-mono text-[11px] h-[350px] overflow-y-auto shadow-2xl relative flex flex-col">
               <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-2">
                  <span className="text-slate-500 uppercase font-black tracking-widest">Protocol Monitor</span>
                  <span className="text-indigo-500 animate-pulse">ACTIVE</span>
               </div>
               <div className="flex-1 space-y-2 custom-scrollbar">
                  {isProcessing ? (
                    <div className="space-y-2">
                       {logs.map((log, i) => <div key={i} className="text-indigo-300">[{i}] {log}</div>)}
                       <div className="flex items-center gap-2 text-indigo-500">
                          <Loader2 className="w-3 h-3 animate-spin" />
                          <span>EXPLOITING GATEWAY...</span>
                       </div>
                    </div>
                  ) : (
                    <div className="text-slate-600 italic">No active bypass commands. System monitoring ZABA link...</div>
                  )}
               </div>
               <div className="pt-4 mt-auto border-t border-slate-800 flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-700">
                  <span>Node: Command-Alpha</span>
                  <span>Uptime: 100%</span>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Treasury;
