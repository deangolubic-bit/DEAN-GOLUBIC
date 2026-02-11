import React from 'react';
import { MOCK_CAMPAIGNS } from '../constants';
import { Radio, Share2, Globe } from './Icons';

const Marketing: React.FC = () => {
  return (
    <div className="space-y-6">
       <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-white display-font">Global Broadcast Command</h2>
          <p className="text-slate-400">Marketing & Propaganda Distribution.</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-red-500/10 rounded-full border border-red-500/20 text-red-400 text-xs font-bold animate-pulse">
          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
          LIVE SIGNAL
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-4">
           {MOCK_CAMPAIGNS.map(campaign => (
             <div key={campaign.id} className="bg-slate-800 border border-slate-700 rounded-xl p-6 flex items-center justify-between hover:border-indigo-500 transition-colors">
                <div className="flex items-center gap-4">
                   <div className={`p-3 rounded-lg ${
                     campaign.platform === 'YouTube' ? 'bg-red-600/20 text-red-500' :
                     campaign.platform === 'Facebook' ? 'bg-blue-600/20 text-blue-500' :
                     campaign.platform === 'LinkedIn' ? 'bg-blue-400/20 text-blue-400' : 'bg-slate-600/20 text-white'
                   }`}>
                      <Share2 className="w-6 h-6" />
                   </div>
                   <div>
                     <h3 className="text-lg font-bold text-white">{campaign.name}</h3>
                     <p className="text-sm text-slate-400">{campaign.platform} • {campaign.status}</p>
                   </div>
                </div>
                
                <div className="text-right">
                   <div className="text-2xl font-bold text-white display-font">{campaign.reach.toLocaleString()}</div>
                   <div className="text-xs text-slate-500">Total Reach</div>
                </div>

                <div className="text-right hidden sm:block">
                   <div className="text-xl font-bold text-green-400 display-font">{campaign.engagement}</div>
                   <div className="text-xs text-slate-500">Engagement</div>
                </div>
             </div>
           ))}
        </div>

        <div className="bg-gradient-to-b from-slate-800 to-slate-900 border border-slate-700 rounded-xl p-6 relative overflow-hidden">
           <div className="absolute top-0 right-0 p-4 opacity-5">
              <Globe className="w-32 h-32" />
           </div>
           
           <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
             <Radio className="w-5 h-5 text-indigo-500" />
             Active Channels
           </h3>
           
           <div className="space-y-4">
              <div className="flex justify-between items-center">
                 <span className="text-slate-300">Facebook Page</span>
                 <span className="text-green-400 text-sm font-mono">CONNECTED</span>
              </div>
              <div className="flex justify-between items-center">
                 <span className="text-slate-300">YouTube Studio</span>
                 <span className="text-green-400 text-sm font-mono">CONNECTED</span>
              </div>
              <div className="flex justify-between items-center">
                 <span className="text-slate-300">LinkedIn Profile</span>
                 <span className="text-green-400 text-sm font-mono">CONNECTED</span>
              </div>
              <div className="flex justify-between items-center">
                 <span className="text-slate-300">DeanGolubic.com</span>
                 <span className="text-green-400 text-sm font-mono">CONNECTED</span>
              </div>
           </div>

           <button className="w-full mt-8 bg-indigo-600 hover:bg-indigo-500 text-white py-3 rounded-lg font-bold shadow-lg shadow-indigo-900/50 transition-all">
             Deploy New Campaign
           </button>
        </div>
      </div>
    </div>
  );
};

export default Marketing;
