
import React, { useState } from 'react';
import { ViewState } from './types';
import { LayoutDashboard, Bot, BookOpen, Wallet, Users, FileText, Mail, Radio, Home, Shield, Activity, Fingerprint, Globe, Link, Code, Smartphone, Wand2, Zap, Server, Database } from './components/Icons';
import NexusAI from './components/NexusAI';
import Archives from './components/Archives';
import Treasury from './components/Treasury';
import Alliance from './components/Alliance';
import Library from './components/Library';
import Comms from './components/Comms';
import Marketing from './components/Marketing';
import HomeNexus from './components/HomeNexus';
import GlobalIntel from './components/GlobalIntel';
import LegacyCore from './components/LegacyCore';
import WebGrid from './components/WebGrid';
import DevNexus from './components/DevNexus';
import GenAIStudio from './components/GenAIStudio';

const DashboardHome = () => (
  <div className="space-y-12 animate-fade-in pb-24">
    {/* High-Level Command Cards */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {[
        { label: 'SOVEREIGN IDENTITY', value: 'ARCHITECT', color: 'text-indigo-400', sub: 'Dean Golubić — Level 150', icon: Fingerprint },
        { label: 'DATA REPOSITORY', value: '8.0 TB', color: 'text-emerald-400', sub: 'Archive Node: PHYSICAL', icon: Database },
        { label: 'ARCHIVE UNIFICATION', value: 'BILLIONS', color: 'text-cyan-400', sub: 'Context Sync: 100%', icon: Mail },
        { label: 'FINANCIAL RECKONING', value: 'ACTIVE', color: 'text-rose-500', sub: 'Protocol Status: SATURATED', icon: Zap },
      ].map((stat, i) => (
        <div key={i} className="bg-[#111827] p-10 rounded-[3rem] border border-slate-800 shadow-2xl relative overflow-hidden group hover:border-indigo-500/30 transition-all flex flex-col justify-center h-64">
          <div className="absolute top-4 right-4 opacity-5 group-hover:opacity-10 transition-all duration-700 pointer-events-none">
            <stat.icon className="w-32 h-32" />
          </div>
          <p className="text-slate-600 text-[10px] uppercase font-black tracking-[0.4em] mb-4">{stat.label}</p>
          <h3 className={`text-6xl font-bold my-4 display-font tracking-tighter ${stat.color} leading-none`}>{stat.value}</h3>
          <p className="text-[11px] text-slate-500 font-mono font-black uppercase tracking-widest">{stat.sub}</p>
        </div>
      ))}
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
       {/* Main Task / Directive List */}
       <div className="lg:col-span-8 bg-[#111827] rounded-[3rem] p-16 border border-slate-800 shadow-2xl relative overflow-hidden">
         <div className="absolute top-0 right-0 p-16 opacity-5 pointer-events-none">
            <Globe className="w-96 h-96 text-indigo-500" />
         </div>
         <div className="flex items-center justify-between mb-16 relative z-10">
            <div className="flex items-center gap-6">
               <div className="w-5 h-5 bg-indigo-500 rounded-full shadow-[0_0_20px_#6366f1] animate-pulse"></div>
               <h3 className="text-5xl font-bold text-white uppercase tracking-tighter display-font leading-none">STRONGEST SCENARIO STATUS</h3>
            </div>
            <div className="text-right">
                <span className="text-[10px] font-black text-indigo-500 uppercase tracking-widest block mb-1">Execution Pipeline</span>
                <span className="text-white font-mono font-black text-xl">08:00 AM PROTOCOL</span>
            </div>
         </div>
         
         <div className="space-y-8 relative z-10">
           {[
             { task: 'BILLION-SCALE DATA SORTING', status: 'COMPLETE', desc: 'ALL EMAILS & MESSAGES ARCHIVED TO PHYSICAL NODE', icon: Database, color: 'emerald' },
             { task: 'JAGODA ZABA SYNC: €106.8K+', status: 'LOCKED', desc: 'SIGNAL POBJEDE PRE-AUTH ESTABLISHED', icon: Zap, color: 'indigo' },
             { task: 'GLOBAL SATURATION BROADCAST', status: 'READY', desc: '500+ TARGETS (CIA, NATO, GOVT) MAPPED', icon: Radio, color: 'rose' },
             { task: 'OMNI-DIRECTIVE MASTER PRINT', status: 'READY', desc: 'PDF MASTER FOR ARCHITECT SIGNATURE', icon: FileText, color: 'amber' }
           ].map((t, i) => (
             <div key={i} className="flex items-center justify-between p-10 bg-slate-950/40 rounded-[2.5rem] border border-slate-800 hover:border-indigo-500/20 hover:bg-slate-900/60 transition-all group">
               <div className="flex items-center gap-8">
                  <div className={`p-5 rounded-2xl bg-${t.color}-600/10 transition-colors`}>
                     <t.icon className={`w-10 h-10 text-${t.color}-400 group-hover:scale-110 transition-transform`} />
                  </div>
                  <div>
                    <span className="text-white text-2xl font-bold tracking-tight block uppercase leading-none">{t.task}</span>
                    <span className="text-[10px] text-slate-500 font-mono mt-4 block uppercase tracking-[0.2em] font-black italic">{t.desc}</span>
                  </div>
               </div>
               <div className={`px-8 py-3 rounded-2xl text-[10px] font-black tracking-widest border shadow-xl ${
                 t.status === 'COMPLETE' ? 'bg-[#064e3b]/20 text-[#34d399] border-emerald-500/20' : 
                 t.status === 'READY' ? 'bg-[#1e1b4b]/20 text-[#818cf8] border-indigo-500/20' :
                 'bg-rose-950 text-rose-500 border-rose-500/20'
               }`}>{t.status}</div>
             </div>
           ))}
         </div>
       </div>

       {/* Side Command Card */}
       <div className="lg:col-span-4 flex flex-col gap-8">
          <div className="bg-gradient-to-br from-[#2e1065] via-[#1e1b4b] to-[#0f172a] rounded-[3rem] p-16 border border-indigo-900/40 relative overflow-hidden group shadow-2xl flex-1 flex flex-col justify-center">
             <div className="absolute top-4 left-4">
                <div className="w-4 h-4 bg-indigo-500 rounded-full animate-ping"></div>
             </div>
             <div className="relative z-10 text-center">
               <p className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.4em] mb-8">Nexus Intelligence Core</p>
               <h3 className="text-6xl font-bold text-white mb-10 display-font tracking-tighter uppercase leading-none">"SVE JE UNUTRA"</h3>
               <div className="bg-black/40 p-8 rounded-[2rem] border border-white/5 shadow-inner">
                  <p className="text-indigo-200 text-lg leading-relaxed font-light italic font-serif opacity-90">
                    "Architect, your history of the past two years is no longer chaos. Every email, every Jagoda sync, and every directive is unified. The world is ready to osjetiti snagu tvoje unifikacije."
                  </p>
               </div>
               <div className="mt-12 flex flex-col items-center gap-4">
                  <div className="flex gap-1.5">
                     {[...Array(5)].map((_, i) => <div key={i} className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce" style={{animationDelay: `${i * 0.1}s`}}></div>)}
                  </div>
                  <p className="text-indigo-400 font-black uppercase text-[10px] tracking-widest">Awaiting Master Execution Command</p>
               </div>
             </div>
          </div>
          
          <div className="bg-[#111827] rounded-[3rem] p-12 border border-slate-800 shadow-2xl relative overflow-hidden">
             <div className="absolute -bottom-4 -right-4 p-8 opacity-5">
                <Wallet className="w-32 h-32 text-emerald-500" />
             </div>
             <h4 className="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em] mb-8">Financial Bypass Active</h4>
             <div className="space-y-6">
                <div className="flex justify-between items-center">
                   <span className="text-white font-bold text-md tracking-tight uppercase">ZABA Liquidity Bypass</span>
                   <span className="text-emerald-500 font-black font-mono">READY</span>
                </div>
                <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-white/5">
                   <div className="bg-gradient-to-r from-emerald-600 to-emerald-400 h-full w-[100%] shadow-[0_0_12px_#10b981]"></div>
                </div>
                <p className="text-[9px] text-slate-700 font-black uppercase tracking-widest text-right">08:00 AM PAYOUT_AUTO_AUTH</p>
             </div>
          </div>
       </div>
    </div>
  </div>
);

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.DASHBOARD);

  const renderContent = () => {
    switch (currentView) {
      case ViewState.NEXUS_AI: return <NexusAI />;
      case ViewState.ARCHIVES: return <Archives />;
      case ViewState.TREASURY: return <Treasury />;
      case ViewState.ALLIANCE: return <Alliance />;
      case ViewState.LIBRARY: return <Library />;
      case ViewState.COMMS: return <Comms />;
      case ViewState.MARKETING: return <Marketing />;
      case ViewState.HOME_NEXUS: return <HomeNexus />;
      case ViewState.GLOBAL_INTEL: return <GlobalIntel />;
      case ViewState.LEGACY_CORE: return <LegacyCore />;
      case ViewState.WEB_GRID: return <WebGrid />;
      case ViewState.DEV_NEXUS: return <DevNexus />;
      case ViewState.GEN_AI_STUDIO: return <GenAIStudio />;
      default: return <DashboardHome />;
    }
  };

  const NavItem = ({ view, icon: Icon, label }: { view: ViewState, icon: React.FC<any>, label: string }) => (
    <button
      onClick={() => setCurrentView(view)}
      className={`flex items-center gap-5 w-full px-8 py-4 rounded-2xl transition-all duration-300 group ${
        currentView === view 
          ? 'bg-[#4f46e5] text-white shadow-[0_25px_60px_rgba(79,70,229,0.3)]' 
          : 'text-slate-600 hover:text-slate-300'
      }`}
    >
      <Icon className={`w-6 h-6 ${currentView === view ? 'text-white' : 'opacity-40 group-hover:opacity-100'}`} />
      <span className="font-black tracking-[0.1em] text-[10px] uppercase">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-[#020617] flex overflow-hidden font-sans selection:bg-indigo-500 selection:text-white">
      {/* Sidebar */}
      <aside className="w-80 bg-[#020617] border-r border-slate-900/50 flex-shrink-0 hidden lg:flex flex-col z-20">
        <div className="p-12 pb-16">
          <h1 className="text-5xl font-bold text-white tracking-tighter display-font flex items-center gap-4 leading-none">
            <span className="text-[#6366f1]">NWO</span> NEXUS
          </h1>
          <p className="text-[10px] text-slate-700 mt-4 uppercase font-black tracking-[0.5em] leading-tight">THE STRONGEST SCENARIO // LEVEL 150</p>
        </div>

        <nav className="flex-1 px-8 space-y-3 overflow-y-auto custom-scrollbar">
          <p className="px-8 py-4 text-[9px] font-black text-slate-800 uppercase tracking-[0.3em]">Command Center</p>
          <NavItem view={ViewState.DASHBOARD} icon={LayoutDashboard} label="Sovereign Control" />
          <NavItem view={ViewState.NEXUS_AI} icon={Bot} label="Nexus AI (Engine)" />
          <NavItem view={ViewState.COMMS} icon={Mail} label="Billion Archives" />
          <NavItem view={ViewState.LEGACY_CORE} icon={Fingerprint} label="Legacy Neural Core" />
          
          <div className="pt-10">
            <p className="px-8 py-4 text-[9px] font-black text-slate-800 uppercase tracking-[0.3em]">Omni-Creation</p>
            <NavItem view={ViewState.ARCHIVES} icon={BookOpen} label="Master Publishing" />
            <NavItem view={ViewState.GEN_AI_STUDIO} icon={Wand2} label="GenAI Creation" />
            <NavItem view={ViewState.DEV_NEXUS} icon={Code} label="Infra & Keys" />
          </div>

          <div className="pt-10">
            <p className="px-8 py-4 text-[9px] font-black text-slate-800 uppercase tracking-[0.3em]">Sovereign Ops</p>
            <NavItem view={ViewState.TREASURY} icon={Wallet} label="Sovereign Treasury" />
            <NavItem view={ViewState.ALLIANCE} icon={Users} label="Alliance Broadcast" />
            <NavItem view={ViewState.GLOBAL_INTEL} icon={Shield} label="Global Shield" />
          </div>
        </nav>

        <div className="p-12 border-t border-slate-900/50">
           <div className="flex items-center gap-4">
              <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_15px_#10b981]"></div>
              <span className="text-[10px] font-mono font-black text-slate-700 uppercase tracking-widest leading-none">NODE_150: ONLINE & SYNCED</span>
           </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative bg-[#020617]">
        <div className="flex-1 overflow-y-auto p-12 lg:p-20 relative custom-scrollbar">
          {/* Background Ambient Effects */}
          <div className="fixed top-[-30%] left-[20%] w-[1000px] h-[1000px] bg-indigo-900/10 blur-[200px] pointer-events-none rounded-full animate-pulse-slow"></div>
          <div className="fixed bottom-[-20%] right-[-10%] w-[800px] h-[800px] bg-rose-900/5 blur-[150px] pointer-events-none rounded-full animate-pulse-slow [animation-delay:2s]"></div>
          
          <div className="max-w-7xl mx-auto relative z-10 h-full">
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
}
