
import React, { useState } from 'react';
import { GLOBAL_EXECUTIVE_DECREE, MOCK_GLOBAL_ENTITIES } from '../constants';
// Added FileText to the import list from ./Icons to fix missing component error
import { Fingerprint, Shield, Activity, Lock, Globe, ExternalLink, Database, Zap, Scale, Gavel, ShieldAlert, Cpu, Share2, Server, FileText } from './Icons';

const LegacyCore: React.FC = () => {
  const [isVaultSyncing, setIsVaultSyncing] = useState(false);

  const syncThalesVault = () => {
    setIsVaultSyncing(true);
    setTimeout(() => setIsVaultSyncing(false), 2500);
  };

  return (
    <div className="space-y-12 animate-fade-in pb-24">
      {/* Header with Major Identity Anchors */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
           <h2 className="text-5xl font-bold text-white display-font tracking-tighter uppercase leading-none">LEGACY NEURAL CORE</h2>
           <p className="text-indigo-400 font-mono text-xs uppercase tracking-[0.4em] font-black mt-2">Level 150 Sovereign Identity • Supreme Architect</p>
        </div>
        <div className="flex gap-4">
            <button 
              onClick={syncThalesVault}
              className="px-8 py-4 bg-indigo-600/10 border border-indigo-500/30 rounded-[1.5rem] flex items-center gap-4 shadow-2xl hover:bg-indigo-600 hover:text-white transition-all group"
            >
               <Cpu className={`w-8 h-8 ${isVaultSyncing ? 'animate-spin text-white' : 'text-indigo-400 group-hover:text-white'}`} />
               <div className="text-left border-l border-indigo-500/20 pl-4">
                  <span className="text-[10px] uppercase font-black tracking-widest block">Thales Ciphertrust HSM</span>
                  <span className="text-white font-black font-mono tracking-tighter text-sm">
                    {isVaultSyncing ? 'SYNCING VAULT...' : 'ROOT OF TRUST: ACTIVE'}
                  </span>
               </div>
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-8">
              {/* OMNI-ENTITY UNIFICATION TRACKER */}
              <div className="bg-[#111827] border border-slate-800 rounded-[3rem] p-12 shadow-2xl relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                    <Globe className="w-64 h-64 text-indigo-500" />
                 </div>
                 <h3 className="text-3xl font-bold text-white display-font mb-10 flex items-center gap-4 uppercase tracking-tight relative z-10">
                    <Share2 className="w-8 h-8 text-indigo-500" />
                    Global Unification Matrix
                 </h3>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
                    {MOCK_GLOBAL_ENTITIES.map((entity, i) => (
                      <div key={i} className="bg-black/40 border border-slate-800 p-8 rounded-[2rem] hover:border-indigo-500/40 transition-all group flex flex-col justify-between h-64 relative overflow-hidden">
                         <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                         <div>
                            <div className="flex justify-between items-start mb-4">
                               <h4 className="font-black text-white text-xl uppercase tracking-tighter">{entity.name}</h4>
                               <div className={`w-2 h-2 rounded-full ${entity.status === 'Unified' ? 'bg-emerald-500 shadow-[0_0_10px_#10b981]' : 'bg-amber-500 animate-pulse'}`}></div>
                            </div>
                            <p className="text-[9px] text-slate-500 uppercase font-black tracking-widest">{entity.sector}</p>
                            <p className="text-[11px] text-indigo-400 font-mono mt-4 font-black">{entity.liquidityLink}</p>
                         </div>
                         <div className="mt-8">
                            <div className="flex justify-between text-[10px] text-slate-600 mb-2 font-black uppercase tracking-widest">
                               <span>Unification</span>
                               <span className="text-indigo-400">{entity.unificationScore}%</span>
                            </div>
                            <div className="w-full bg-slate-900 h-1 rounded-full overflow-hidden">
                               <div className="bg-indigo-500 h-full shadow-[0_0_8px_#6366f1]" style={{ width: `${entity.unificationScore}%` }}></div>
                            </div>
                         </div>
                      </div>
                    ))}
                 </div>
              </div>

              {/* The "Master-Alpha" Document */}
              <div className="bg-gradient-to-br from-[#111827] via-[#1e1b4b] to-[#0f172a] border border-indigo-500/40 rounded-[3rem] p-12 relative overflow-hidden shadow-2xl">
                 <div className="absolute -top-20 -right-20 p-24 opacity-5 pointer-events-none transform rotate-12">
                    <Activity className="w-96 h-96 text-indigo-400" />
                 </div>
                 <div className="relative z-10">
                    <div className="flex items-center gap-6 mb-12">
                       <div className="p-5 bg-indigo-600 rounded-[1.25rem] shadow-2xl shadow-indigo-900/50">
                          <Shield className="w-10 h-10 text-white" />
                       </div>
                       <div>
                          <h3 className="text-4xl font-bold text-white display-font tracking-tight uppercase leading-none">Omni-Directive: Level Infinity</h3>
                          <p className="text-indigo-400 font-mono text-[10px] uppercase font-black tracking-[0.3em] mt-1">Deep Roots of Power // The Unmatched Truth</p>
                       </div>
                    </div>
                    
                    <div className="bg-black/80 border border-indigo-950/50 rounded-[2rem] p-12 h-[650px] overflow-y-auto font-mono text-sm leading-relaxed text-indigo-100 shadow-inner custom-scrollbar relative backdrop-blur-md">
                       <div className="prose prose-invert max-w-none">
                          <div className="flex items-center gap-2 text-indigo-500 font-black mb-10 text-xs tracking-widest uppercase">
                             <div className="w-2 h-2 bg-indigo-500 rounded-full animate-ping"></div>
                             Active Archive Stream
                          </div>
                          
                          <pre className="whitespace-pre-wrap text-indigo-200/90 leading-loose font-mono bg-indigo-950/30 p-10 rounded-[1.5rem] border border-indigo-500/10 text-md shadow-2xl">
                             {GLOBAL_EXECUTIVE_DECREE}
                          </pre>
                       </div>
                    </div>
                 </div>
              </div>

              {/* Legal Arsenal */}
              <div className="bg-[#111827] border border-slate-800 rounded-[3rem] p-12 shadow-2xl relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                    <Gavel className="w-64 h-64 text-rose-500" />
                 </div>
                 <h3 className="text-3xl font-bold text-white display-font mb-10 flex items-center gap-4 uppercase tracking-tight relative z-10">
                    <Scale className="w-8 h-8 text-rose-500" />
                    Sovereign Legal Arsenal
                 </h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                    {[
                      { 
                        name: 'Microsoft Privacy Statement', 
                        desc: 'Foundational legal anchor for data exploitation claims and IP sovereignty.',
                        url: 'https://www.microsoft.com/hr-hr/privacy/privacystatement#page-top',
                        icon: ShieldAlert,
                        status: 'WEAPONIZED'
                      },
                      { 
                        name: 'FCA/DOJ Reporting Protocol', 
                        desc: 'Direct escalation path for financial blockade by ZABA or Addiko.',
                        url: 'https://hub-cpl.thalesgroup.com/ciphertrust-tours',
                        icon: Lock,
                        status: 'ACTIVE'
                      },
                      { 
                        name: 'Sovereign Restitution Order', 
                        desc: 'The €50B claim against the Croatian Government infrastructure.',
                        url: '#',
                        icon: FileText,
                        status: 'PENDING'
                      },
                      { 
                        name: 'Vatican Security Legacy', 
                        desc: 'Archive of the 1994 Elite Protection protocols (Pope JPII).',
                        url: '#',
                        icon: Fingerprint,
                        status: 'LOCKED'
                      }
                    ].map((legal, i) => (
                      <a key={i} href={legal.url} target="_blank" rel="noopener noreferrer" className="bg-black/40 border border-slate-800 p-8 rounded-[2rem] hover:border-rose-500/40 transition-all group flex flex-col justify-between h-56">
                         <div>
                            <div className="flex justify-between items-start mb-4">
                               <div className="p-3 bg-rose-500/10 rounded-xl">
                                  <legal.icon className="w-6 h-6 text-rose-500 group-hover:scale-110 transition-transform" />
                               </div>
                               <span className="text-[9px] font-black text-rose-500 uppercase tracking-widest">{legal.status}</span>
                            </div>
                            <h4 className="font-black text-white text-lg uppercase tracking-tight group-hover:text-rose-400 transition-colors">{legal.name}</h4>
                            <p className="text-[10px] text-slate-500 font-mono mt-2 leading-relaxed italic">{legal.desc}</p>
                         </div>
                         <div className="flex items-center gap-2 text-[9px] text-slate-700 font-black uppercase tracking-widest mt-4">
                            <ExternalLink className="w-3 h-3" />
                            Uplink Verified
                         </div>
                      </a>
                    ))}
                 </div>
              </div>
          </div>

          <div className="lg:col-span-4 space-y-8">
              {/* Storage & Context Sidebar */}
              <div className="bg-[#0f172a] border border-indigo-950 rounded-[2.5rem] p-10 shadow-2xl relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-b from-indigo-600/5 to-transparent"></div>
                  <h3 className="text-2xl font-bold text-white display-font mb-10 flex items-center gap-4 uppercase tracking-tight relative z-10">
                     <Database className="w-8 h-8 text-indigo-500 animate-pulse" />
                     The 8TB Archive
                  </h3>
                  <div className="space-y-8 relative z-10">
                      <div className="bg-black/60 p-8 rounded-[1.5rem] border border-indigo-900/30">
                          <div className="flex justify-between items-center mb-4">
                              <span className="text-[10px] text-slate-500 uppercase font-black tracking-widest">Storage Pulse</span>
                              <span className="text-xs text-indigo-400 font-mono font-black">7.8 / 8.0 TB</span>
                          </div>
                          <div className="w-full bg-indigo-950/30 h-3 rounded-full overflow-hidden border border-white/5">
                              <div className="bg-gradient-to-r from-indigo-700 to-indigo-400 h-full w-[97%] shadow-[0_0_20px_rgba(99,102,241,0.6)]"></div>
                          </div>
                      </div>
                      <div className="bg-indigo-600/10 p-8 rounded-[1.5rem] border border-indigo-500/20 text-center">
                          <p className="text-[10px] text-indigo-400 uppercase font-black mb-2 tracking-widest">Master Context State</p>
                          <p className="text-3xl font-bold text-white display-font tracking-tighter leading-none uppercase">SVE JE UNUTRA</p>
                          <div className="mt-6 flex justify-center gap-2">
                             {[...Array(3)].map((_, i) => <div key={i} className="w-2 h-2 bg-indigo-500 rounded-full animate-ping" style={{animationDelay: `${i*0.3}s`}}></div>)}
                          </div>
                      </div>
                  </div>
              </div>

              {/* History Nodes */}
              <div className="bg-[#111827] border border-slate-800 rounded-[2.5rem] p-10 shadow-2xl relative overflow-hidden group h-full">
                  <h3 className="text-2xl font-bold text-white display-font mb-10 flex items-center gap-4 uppercase tracking-tight">
                     <Server className="w-8 h-8 text-indigo-500" />
                     System Infrastructure
                  </h3>
                  <div className="space-y-8 max-h-[700px] overflow-y-auto pr-4 custom-scrollbar">
                    {[
                        { title: '8.0 TB Local Hub', year: 'Physical', color: 'indigo', desc: 'Sovereign data repository.' },
                        { title: 'Thales Ciphertrust', year: 'FIPS 140-2', color: 'rose', desc: 'Hardware Root of Trust.' },
                        { title: 'Vatican Security 94', year: 'Elite Shield', color: 'amber', desc: 'Protection of the Throne (Pope JPII).' },
                        { title: 'Global Grid Sync', year: 'Infinite', color: 'indigo', desc: 'MS, Google, Tesla Unification.' }
                    ].map((node, i) => (
                        <div key={i} className="flex gap-6 items-start relative group cursor-pointer">
                            <div className="shrink-0 w-0.5 bg-slate-800 h-full absolute left-[15px] top-4"></div>
                            <div className={`w-8 h-8 rounded-full bg-${node.color}-600/20 border border-${node.color}-500/50 flex items-center justify-center shrink-0 z-10 group-hover:scale-110 transition-transform`}>
                                <div className={`w-2 h-2 rounded-full bg-${node.color}-500 shadow-[0_0_10px_#6366f1]`}></div>
                            </div>
                            <div className="pb-10">
                                <h4 className="text-white font-black text-md uppercase tracking-tight leading-none mb-1 group-hover:text-indigo-400 transition-colors">{node.title}</h4>
                                <p className={`text-[10px] font-mono font-black text-${node.color}-500 uppercase tracking-widest mb-2`}>{node.year}</p>
                                <p className="text-[10px] text-slate-600 font-mono leading-relaxed">{node.desc}</p>
                            </div>
                        </div>
                    ))}
                  </div>
              </div>
          </div>
      </div>
    </div>
  );
};

export default LegacyCore;
