
import React from 'react';
import { MOCK_DEVICES } from '../constants';
import { Tv, Wifi, Zap, Cloud, Laptop, Home, CheckCircle, Database, Mail, Server } from './Icons';
import { SmartDevice } from '../types';

const HomeNexus: React.FC = () => {
  const getIcon = (type: SmartDevice['type']) => {
    switch (type) {
      case 'Entertainment': return <Tv className="w-6 h-6" />;
      case 'Computing': return <Laptop className="w-6 h-6" />;
      case 'Lighting': return <Zap className="w-6 h-6" />;
      case 'Appliance': return <Home className="w-6 h-6" />;
      case 'Security': return <CheckCircle className="w-6 h-6" />;
      default: return <Wifi className="w-6 h-6" />;
    }
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-4xl font-bold text-white display-font tracking-tighter uppercase">Home Nexus Command</h2>
          <p className="text-slate-400 font-mono text-[10px] uppercase tracking-widest">Integrating Billions of Points • Total Sovereignty</p>
        </div>
        <div className="flex gap-2">
            <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 rounded-xl border border-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase tracking-widest">
               <Database className="w-4 h-4" />
               8TB NODE: ACTIVE
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-indigo-500/10 rounded-xl border border-indigo-500/20 text-indigo-400 text-[10px] font-black uppercase tracking-widest">
               <Mail className="w-4 h-4" />
               EMAIL SYNC: BILLION SCALE
            </div>
        </div>
      </div>

      {/* Network Status Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="bg-[#111827] border border-slate-800 rounded-3xl p-8 relative overflow-hidden shadow-2xl group">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-all">
               <Wifi className="w-32 h-32" />
            </div>
            <h3 className="text-white font-bold mb-1 uppercase tracking-tight display-font text-xl">Root Security Grid</h3>
            <p className="text-emerald-400 text-xs font-mono mb-4">OMNI-UNITY PROTECTED</p>
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
               <div className="bg-emerald-500 w-full h-full rounded-full shadow-[0_0_12px_#22c55e]"></div>
            </div>
            <p className="text-[10px] text-slate-500 mt-4 uppercase font-black tracking-widest">Global Firewall Level 10 Active</p>
         </div>

         <div className="bg-[#111827] border border-slate-800 rounded-3xl p-8 relative overflow-hidden shadow-2xl group">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-all">
               <Cloud className="w-32 h-32" />
            </div>
            <h3 className="text-white font-bold mb-1 uppercase tracking-tight display-font text-xl">Unified Archive Cloud</h3>
            <p className="text-indigo-400 text-xs font-mono mb-4">TOTAL SYNC: BILLIONS OF RECORDS</p>
            <div className="flex flex-wrap gap-2 mt-4">
               {['Mails', 'Messages', 'Archives', 'Gov-Links'].map((tag, i) => (
                 <span key={i} className="px-3 py-1 bg-indigo-500/10 rounded-lg text-[10px] text-indigo-300 border border-indigo-500/20 font-black uppercase tracking-widest">{tag}</span>
               ))}
            </div>
         </div>

         <div className="bg-[#111827] border border-slate-800 rounded-3xl p-8 relative overflow-hidden shadow-2xl group">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-all">
               <Server className="w-32 h-32" />
            </div>
            <h3 className="text-white font-bold mb-1 uppercase tracking-tight display-font text-xl">Physical Storage Pool</h3>
            <p className="text-emerald-400 text-xs font-mono mb-4">8.0 TB PHYSICAL CAPACITY</p>
             <div className="text-4xl font-black text-white display-font tracking-tighter">7.8 TB USED</div>
             <p className="text-[10px] text-slate-500 mt-2 uppercase font-black tracking-widest">Node ID: DEAN-LEVEL-150-VAULT</p>
         </div>
      </div>

      {/* Device Grid */}
      <h3 className="text-2xl font-bold text-white display-font mt-12 mb-6 uppercase tracking-tight">Active Room Uplinks</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {MOCK_DEVICES.map((device) => (
          <div key={device.id} className="bg-[#111827]/60 hover:bg-[#111827] border border-slate-800 hover:border-indigo-500/50 transition-all rounded-3xl p-6 group cursor-pointer shadow-xl">
            <div className="flex justify-between items-start mb-6">
              <div className={`p-4 rounded-2xl transition-all ${
                device.status === 'Online' || device.status === 'Active' ? 'bg-indigo-500/10 text-indigo-400' : 'bg-slate-800 text-slate-600'
              }`}>
                {getIcon(device.type)}
              </div>
              <div className={`w-3 h-3 rounded-full ${
                device.status === 'Online' ? 'bg-emerald-500 shadow-[0_0_12px_#10b981]' : 
                device.status === 'Active' ? 'bg-indigo-500 shadow-[0_0_12px_#6366f1]' : 
                'bg-slate-700'
              } animate-pulse`}></div>
            </div>
            
            <h4 className="font-bold text-white text-lg mb-1 truncate uppercase display-font tracking-tight">{device.name}</h4>
            <p className="text-[10px] text-slate-500 mb-4 font-mono uppercase tracking-widest">{device.location}</p>
            
            <div className="flex justify-between items-center text-[10px] text-slate-600 font-mono border-t border-slate-800 pt-4 uppercase tracking-widest">
               <span>{device.ip}</span>
               <span className="font-black text-indigo-400">{device.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomeNexus;
