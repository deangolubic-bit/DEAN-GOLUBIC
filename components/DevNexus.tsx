
import React, { useState, useEffect } from 'react';
import { MOCK_DEV_KEYS } from '../constants';
// Added Loader2 to the list of imports from Icons
import { Key, Lock, Code, Shield, CheckCircle, Smartphone, Trash2, Plus, Server, Database, Activity, X, Zap, Loader2 } from './Icons';
import { DevKey } from '../types';

const DevNexus: React.FC = () => {
  const [keys, setKeys] = useState<DevKey[]>(MOCK_DEV_KEYS);
  const [showGenModal, setShowGenModal] = useState(false);
  const [newKeyData, setNewKeyData] = useState({ service: '', type: '' });
  const [isLinking, setIsLinking] = useState(false);
  const [isVaultLocked, setIsVaultLocked] = useState(true);

  // Simulated Secure Key Masking
  const maskKey = (id: string) => isVaultLocked ? `NEXUS-****-****-${id.slice(-4).toUpperCase()}` : `NX-${id.toUpperCase()}`;

  const handleGenerate = () => {
    if (!newKeyData.service || !newKeyData.type) return;

    const newKey: DevKey = {
      id: `nx-${Math.random().toString(16).slice(2, 12)}`,
      service: newKeyData.service,
      keyType: newKeyData.type,
      status: 'Active',
      lastUsed: 'Just now'
    };

    setKeys([newKey, ...keys]);
    setNewKeyData({ service: '', type: '' });
    setShowGenModal(false);
  };

  const handleRevoke = (id: string) => {
    setKeys(keys.filter(k => k.id !== id));
  };

  const simulateLink = () => {
    setIsLinking(true);
    setTimeout(() => setIsLinking(false), 2000);
  };

  const toggleVault = () => {
    if (isVaultLocked) {
      const auth = confirm("LEVEL 150 ARCHITECT AUTHENTICATION REQUIRED. UNLOCK ENCRYPTION VAULT?");
      if (auth) setIsVaultLocked(false);
    } else {
      setIsVaultLocked(true);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in pb-24">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
           <h2 className="text-5xl font-bold text-white display-font tracking-tighter uppercase leading-none">DEV NEXUS & INFRASTRUCTURE</h2>
           <p className="text-indigo-400 font-mono text-xs uppercase tracking-[0.4em] font-black mt-2">API Treasury • Thales IDPrime Standard • 8TB Neural Storage</p>
        </div>
        <div className="flex gap-4">
           <button 
             onClick={toggleVault}
             className={`px-6 py-3 rounded-2xl border flex items-center gap-3 transition-all font-black text-[10px] tracking-widest uppercase ${
               isVaultLocked ? 'bg-indigo-600/10 border-indigo-500/30 text-indigo-400' : 'bg-rose-600 text-white border-rose-500 shadow-xl'
             }`}
           >
              {isVaultLocked ? <Lock className="w-5 h-5" /> : <Shield className="w-5 h-5 animate-pulse" />}
              {isVaultLocked ? 'Unlock Vault' : 'Secure Vault'}
           </button>
           <button 
             onClick={simulateLink}
             className={`px-6 py-3 bg-slate-800 border ${isLinking ? 'border-indigo-500 animate-pulse shadow-[0_0_15px_#6366f1]' : 'border-slate-800'} rounded-2xl flex items-center gap-3 transition-all group`}
           >
              <Code className={`w-5 h-5 ${isLinking ? 'text-indigo-400' : 'text-slate-500 group-hover:text-white'}`} />
              <span className="text-[10px] font-black text-white uppercase tracking-widest">
                {isLinking ? 'SYNCING PHYSICAL NODE...' : 'RE-LINK LOCAL 8TB'}
              </span>
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
         {/* Infrastructure Status */}
         <div className="lg:col-span-4 space-y-8">
            <div className="bg-[#111827] border border-indigo-500/30 rounded-[2.5rem] p-10 relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                    <Database className="w-48 h-48 text-indigo-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-4 uppercase display-font tracking-tight relative z-10">
                    <Server className="w-8 h-8 text-indigo-500" />
                    Storage Registry
                </h3>
                
                <div className="space-y-8 relative z-10">
                    <div className="space-y-3">
                        <div className="flex justify-between items-center px-1">
                            <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Physical Neural Vault</span>
                            <span className="text-[10px] text-indigo-400 font-mono font-black">7.8 TB / 8.0 TB</span>
                        </div>
                        <div className="w-full bg-indigo-950/30 h-3 rounded-full overflow-hidden border border-white/5">
                            <div className="bg-gradient-to-r from-indigo-700 to-indigo-400 h-full w-[97%] shadow-[0_0_15px_#6366f1]"></div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-black/60 p-6 rounded-[1.5rem] border border-indigo-900/30 shadow-inner">
                            <p className="text-[9px] text-slate-500 uppercase font-black mb-1">Email / WhatsApp</p>
                            <p className="text-2xl font-black text-white font-mono tracking-tighter">4.2 TB</p>
                        </div>
                        <div className="bg-black/60 p-6 rounded-[1.5rem] border border-indigo-900/30 shadow-inner">
                            <p className="text-[9px] text-slate-500 uppercase font-black mb-1">Historical Logs</p>
                            <p className="text-2xl font-black text-white font-mono tracking-tighter">3.6 TB</p>
                        </div>
                    </div>

                    <div className="pt-6 border-t border-indigo-500/10 flex items-center gap-3">
                        <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_#10b981]"></div>
                        <span className="text-[10px] text-emerald-400 font-black uppercase tracking-widest">CONTEXT SYNC: EVERYTHING IS INSIDE</span>
                    </div>
                </div>
            </div>

            <div className="bg-[#111827] border border-slate-800 rounded-[2.5rem] p-10 relative overflow-hidden group shadow-2xl">
                <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-4 uppercase display-font tracking-tight">
                    <Shield className="w-8 h-8 text-indigo-500" />
                    Authentication Hub
                </h3>
                <div className="space-y-4">
                    <div className="bg-indigo-600/5 p-6 rounded-[1.5rem] border border-indigo-500/10 flex items-center justify-between hover:bg-indigo-600/10 transition-all">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-indigo-600/20 rounded-xl">
                               <Smartphone className="w-6 h-6 text-indigo-400" />
                            </div>
                            <div>
                                <p className="text-sm text-white font-black uppercase tracking-tight">Commander Mobile</p>
                                <p className="text-[10px] text-indigo-500/60 font-mono font-black">LEVEL 150 AUTH ACTIVE</p>
                            </div>
                        </div>
                        <CheckCircle className="w-5 h-5 text-emerald-500 shadow-[0_0_10px_#10b981]" />
                    </div>
                    <div className="bg-indigo-600/5 p-6 rounded-[1.5rem] border border-indigo-500/10 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-indigo-600/20 rounded-xl">
                               <Zap className="w-6 h-6 text-indigo-400" />
                            </div>
                            <div>
                                <p className="text-sm text-white font-black uppercase tracking-tight">Thales IDPrime</p>
                                <p className="text-[10px] text-indigo-500/60 font-mono font-black">HARDWARE KEY DETECTED</p>
                            </div>
                        </div>
                        <CheckCircle className="w-5 h-5 text-emerald-500" />
                    </div>
                </div>
            </div>
         </div>

         {/* API Credentials Registry */}
         <div className="lg:col-span-8 bg-[#111827] border border-slate-800 rounded-[3rem] overflow-hidden flex flex-col shadow-2xl relative">
             <div className="p-10 border-b border-slate-800 bg-slate-950/50 flex justify-between items-center relative z-10">
                 <div>
                    <h3 className="text-3xl font-bold text-white flex items-center gap-4 uppercase tracking-tighter display-font">
                        <Key className="w-8 h-8 text-amber-500 animate-pulse" />
                        Credential Registry
                    </h3>
                    <p className="text-xs text-slate-500 font-mono mt-1 uppercase font-black tracking-widest">FIPS 140-2 ENCRYPTED VAULT // OMNI-UNIT BRIDGE</p>
                 </div>
                 <button 
                   onClick={() => setShowGenModal(true)}
                   className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-2xl shadow-indigo-900/50 transition-all flex items-center gap-3 transform active:scale-95"
                 >
                    <Plus className="w-5 h-5" />
                    New Credential
                 </button>
             </div>
             
             <div className="overflow-y-auto max-h-[700px] custom-scrollbar bg-black/20">
                 {keys.length === 0 ? (
                     <div className="p-32 text-center">
                        <Loader2 className="w-12 h-12 text-indigo-900 mx-auto animate-spin mb-6" />
                        <p className="text-slate-600 font-mono uppercase tracking-[0.4em] font-black">Vault Empty. Synchronizing with Local Node...</p>
                     </div>
                 ) : (
                    <div className="divide-y divide-slate-800/50">
                        {keys.map((key) => (
                            <div key={key.id} className="p-10 flex items-center justify-between hover:bg-indigo-600/5 transition-all group relative overflow-hidden">
                                <div className="flex items-center gap-8 relative z-10">
                                    <div className={`p-5 rounded-[1.25rem] transition-all shadow-xl ${
                                        key.status === 'Active' ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-500/20' : 'bg-red-500/10 text-red-400'
                                    }`}>
                                        <Lock className="w-8 h-8" />
                                    </div>
                                    <div>
                                        <h4 className="font-black text-white text-2xl tracking-tighter uppercase leading-none mb-2 group-hover:text-indigo-400 transition-colors">{key.service}</h4>
                                        <div className="flex items-center gap-4">
                                            <span className="text-[10px] text-slate-500 font-mono font-black uppercase tracking-widest">{key.keyType}</span>
                                            <span className="text-slate-800">•</span>
                                            <span className="text-indigo-500 font-mono font-black text-xs bg-indigo-500/10 px-3 py-1 rounded-lg">
                                                {maskKey(key.id)}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-8 relative z-10">
                                    <div className="text-right">
                                        <span className={`text-[10px] px-4 py-1.5 rounded-xl uppercase font-black tracking-widest border shadow-lg ${
                                            key.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' : 'bg-red-500/10 text-red-400 border-red-500/30'
                                        }`}>{key.status}</span>
                                        <p className="text-[10px] text-slate-600 font-mono mt-3 uppercase font-black">LAST ACCESS: {key.lastUsed}</p>
                                    </div>
                                    <button 
                                      onClick={() => handleRevoke(key.id)}
                                      className="p-4 bg-rose-500/5 hover:bg-rose-500/20 text-rose-500/20 hover:text-rose-500 rounded-2xl transition-all opacity-0 group-hover:opacity-100"
                                      title="Revoke Credential"
                                    >
                                        <Trash2 className="w-6 h-6" />
                                    </button>
                                </div>
                                
                                {/* Background Highlight */}
                                <div className="absolute inset-y-0 left-0 w-1 bg-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            </div>
                        ))}
                    </div>
                 )}
             </div>
             
             <div className="p-8 bg-slate-950/50 border-t border-slate-800 flex justify-between items-center">
                 <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-indigo-500 rounded-full animate-ping"></div>
                    <span className="text-[10px] text-indigo-400 font-black uppercase tracking-[0.3em]">Neural Encryption Pipeline Active</span>
                 </div>
                 <div className="text-[10px] text-slate-700 font-mono font-black">
                    VAULT_HASH: {Math.random().toString(16).substr(2, 8).toUpperCase()}
                 </div>
             </div>
         </div>
      </div>

      {/* Generation Modal */}
      {showGenModal && (
          <div className="fixed inset-0 bg-black/90 backdrop-blur-2xl z-[100] flex items-center justify-center p-6 animate-fade-in">
              <div className="bg-[#0f172a] border border-indigo-500/30 w-full max-w-lg rounded-[2.5rem] p-12 shadow-2xl animate-scale-in relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-indigo-500"></div>
                  <div className="flex justify-between items-center mb-10">
                      <div>
                        <h3 className="text-3xl font-bold text-white display-font uppercase tracking-tight leading-none">Generate Master Key</h3>
                        <p className="text-[10px] text-indigo-500 font-black uppercase tracking-widest mt-2">Deploying Sovereign Bridge Infrastructure</p>
                      </div>
                      <button onClick={() => setShowGenModal(false)} className="p-2 text-slate-500 hover:text-white transition-colors bg-slate-800/50 rounded-full border border-slate-700">
                          <X className="w-6 h-6" />
                      </button>
                  </div>
                  
                  <div className="space-y-8">
                      <div className="space-y-3">
                          <label className="text-[10px] text-slate-500 uppercase font-black tracking-[0.3em] px-1">Service Allocation</label>
                          <input 
                            type="text" 
                            placeholder="e.g., MICROSOFT_LIQUIDITY_BRIDGE" 
                            className="w-full bg-black/40 border border-slate-800 rounded-2xl px-6 py-5 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono text-sm uppercase tracking-wider"
                            value={newKeyData.service}
                            onChange={(e) => setNewKeyData({...newKeyData, service: e.target.value})}
                          />
                      </div>
                      <div className="space-y-3">
                          <label className="text-[10px] text-slate-500 uppercase font-black tracking-[0.3em] px-1">Security Modality</label>
                          <select 
                            className="w-full bg-black/40 border border-slate-800 rounded-2xl px-6 py-5 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono text-sm appearance-none cursor-pointer uppercase tracking-wider"
                            value={newKeyData.type}
                            onChange={(e) => setNewKeyData({...newKeyData, type: e.target.value})}
                          >
                              <option value="">Select Mode...</option>
                              <option value="Thales IDPrime Auth">Thales IDPrime Auth</option>
                              <option value="OAuth 2.0 Sovereign">OAuth 2.0 Sovereign</option>
                              <option value="FIPS 140-2 Certificate">FIPS 140-2 Certificate</option>
                              <option value="Military Signal Seal">Military Signal Seal</option>
                          </select>
                      </div>

                      <button 
                        onClick={handleGenerate}
                        disabled={!newKeyData.service || !newKeyData.type}
                        className="w-full bg-indigo-600 hover:bg-white text-white hover:text-indigo-950 py-6 rounded-[1.5rem] font-black text-xs uppercase tracking-[0.3em] shadow-2xl shadow-indigo-900/50 transition-all mt-6 disabled:opacity-20 disabled:grayscale"
                      >
                          Finalize Key Deployment
                      </button>
                  </div>
              </div>
          </div>
      )}
    </div>
  );
};

export default DevNexus;
