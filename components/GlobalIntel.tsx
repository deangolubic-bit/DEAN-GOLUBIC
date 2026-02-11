import React from 'react';
import { MOCK_INTEL_AGENCIES } from '../constants';
import { Shield, Globe, Activity, AlertTriangle, Users } from './Icons';

const GlobalIntel: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
           <h2 className="text-3xl font-bold text-white display-font">Global Intel Battleground</h2>
           <p className="text-slate-400">Military Ops • Intelligence Agencies • Earth Defense</p>
        </div>
        <div className="px-4 py-2 bg-slate-800 rounded-lg border border-slate-700 flex items-center gap-3">
           <div className="flex flex-col items-end">
              <span className="text-[10px] text-slate-500 uppercase font-bold">Defcon Status</span>
              <span className="text-xl font-bold text-green-500 display-font leading-none">LEVEL 4</span>
           </div>
           <Shield className="w-8 h-8 text-green-500" />
        </div>
      </div>

      {/* Military Status Bar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
         <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 flex items-center gap-3">
            <div className="p-3 bg-indigo-500/20 rounded-lg text-indigo-400">
               <Activity className="w-6 h-6" />
            </div>
            <div>
               <h4 className="text-white font-bold text-sm">Active Ops</h4>
               <p className="text-xs text-slate-400">Global Surveillance</p>
            </div>
         </div>
         <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 flex items-center gap-3">
            <div className="p-3 bg-red-500/20 rounded-lg text-red-400">
               <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
               <h4 className="text-white font-bold text-sm">Threats</h4>
               <p className="text-xs text-slate-400">0 Detected</p>
            </div>
         </div>
         <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 flex items-center gap-3">
            <div className="p-3 bg-cyan-500/20 rounded-lg text-cyan-400">
               <Globe className="w-6 h-6" />
            </div>
            <div>
               <h4 className="text-white font-bold text-sm">Terraform</h4>
               <p className="text-xs text-slate-400">Earth Healing: 12%</p>
            </div>
         </div>
         <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 flex items-center gap-3">
            <div className="p-3 bg-amber-500/20 rounded-lg text-amber-400">
               <Users className="w-6 h-6" />
            </div>
            <div>
               <h4 className="text-white font-bold text-sm">Agency Links</h4>
               <p className="text-xs text-slate-400">{MOCK_INTEL_AGENCIES.filter(a => a.status === 'Linked').length} Active</p>
            </div>
         </div>
      </div>

      {/* Intelligence Agencies Grid */}
      <h3 className="text-xl font-bold text-white display-font mt-4">Intelligence Agency Network</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
         {MOCK_INTEL_AGENCIES.map((agency) => (
            <div key={agency.id} className={`p-4 rounded-xl border transition-all hover:scale-105 cursor-pointer relative overflow-hidden group ${
               agency.status === 'Hostile' ? 'bg-red-900/20 border-red-500/50' : 
               agency.status === 'Linked' ? 'bg-slate-800 border-indigo-500/50' :
               'bg-slate-800 border-slate-700'
            }`}>
               <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-white">{agency.name}</h4>
                  <span className={`text-[10px] px-2 py-0.5 rounded uppercase font-bold ${
                     agency.status === 'Linked' ? 'bg-green-500/20 text-green-400' :
                     agency.status === 'Hostile' ? 'bg-red-500/20 text-red-400' :
                     'bg-amber-500/20 text-amber-400'
                  }`}>{agency.status}</span>
               </div>
               <p className="text-xs text-slate-400 mb-2 uppercase tracking-wider">{agency.country}</p>
               <div className="flex flex-wrap gap-1 mt-2">
                  {agency.capabilities.map((cap, i) => (
                     <span key={i} className="text-[10px] bg-slate-700 text-slate-300 px-1.5 py-0.5 rounded">{cap}</span>
                  ))}
               </div>
               {agency.status === 'Linked' && (
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-cyan-500"></div>
               )}
            </div>
         ))}
      </div>

      {/* Earth Mission / Terraform */}
      <div className="bg-gradient-to-r from-emerald-900/50 to-slate-900 border border-emerald-500/30 rounded-xl p-6 relative overflow-hidden">
         <div className="absolute top-0 right-0 p-8 opacity-10">
            <Globe className="w-48 h-48" />
         </div>
         <h3 className="text-2xl font-bold text-white display-font mb-2">Project: Earth Restoration</h3>
         <p className="text-emerald-200 max-w-2xl mb-6">
            We are not just observers. We are the architects of a better world. 
            Initiating protocols for environmental cleaning, sustainable energy distribution, and global peace enforcement.
         </p>
         <button className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2 rounded-lg font-bold shadow-lg shadow-emerald-900/50 transition-colors">
            View Mission Parameters
         </button>
      </div>
    </div>
  );
};

export default GlobalIntel;
