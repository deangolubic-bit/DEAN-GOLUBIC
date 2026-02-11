import React from 'react';
import { MOCK_WEBSITES } from '../constants';
import { Globe, Server, Link, CheckCircle, Activity, Smartphone } from './Icons';

const WebGrid: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
           <h2 className="text-3xl font-bold text-white display-font">Omni-Web Grid</h2>
           <p className="text-slate-400">Centralized Domain Command & Control.</p>
        </div>
        <div className="px-4 py-2 bg-emerald-600/20 border border-emerald-500/50 rounded-lg flex items-center gap-2">
           <Activity className="w-5 h-5 text-emerald-400" />
           <span className="text-xs font-bold text-emerald-300">ALL SYSTEMS OPERATIONAL</span>
        </div>
      </div>

      {/* Connection Viz */}
      <div className="bg-slate-800 border border-slate-700 rounded-xl p-8 relative overflow-hidden mb-8">
         <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/20 to-slate-900/20"></div>
         <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center">
                <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-2 shadow-lg shadow-indigo-500/50">
                    <Smartphone className="w-8 h-8 text-white" />
                </div>
                <p className="text-white font-bold">Commander's Mobile</p>
                <p className="text-xs text-green-400">SYNCED</p>
            </div>
            
            <div className="flex-1 h-1 bg-slate-700 rounded-full overflow-hidden relative">
                <div className="absolute inset-0 bg-indigo-500/50 animate-pulse"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-slate-900 px-4 text-xs text-slate-400 font-mono">ENCRYPTED TUNNEL</div>
            </div>

            <div className="text-center">
                <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-2 border-2 border-green-500">
                    <Globe className="w-8 h-8 text-white" />
                </div>
                <p className="text-white font-bold">The Nexus Cloud</p>
                <p className="text-xs text-green-400">ONLINE</p>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_WEBSITES.map((site) => (
            <div key={site.id} className="bg-slate-800 border border-slate-700 rounded-xl p-5 hover:border-indigo-500 transition-all hover:-translate-y-1 group">
                <div className="flex justify-between items-start mb-4">
                    <div className="p-2 bg-slate-700 rounded-lg group-hover:bg-indigo-600 transition-colors">
                        <Link className="w-5 h-5 text-white" />
                    </div>
                    <span className={`text-[10px] px-2 py-1 rounded uppercase font-bold ${
                        site.status === 'Secured' ? 'bg-green-500/20 text-green-400' :
                        site.status === 'Online' ? 'bg-blue-500/20 text-blue-400' :
                        'bg-amber-500/20 text-amber-400'
                    }`}>{site.status}</span>
                </div>
                
                <h3 className="text-lg font-bold text-white mb-1 truncate">{site.domain}</h3>
                
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-4">
                    <Server className="w-3 h-3" />
                    {site.server}
                </div>

                <div className="pt-4 border-t border-slate-700 flex justify-between items-center">
                    <span className="text-xs text-slate-500">Traffic</span>
                    <span className="text-sm font-mono text-indigo-300">{site.traffic}</span>
                </div>
            </div>
        ))}
      </div>
    </div>
  );
};

export default WebGrid;
