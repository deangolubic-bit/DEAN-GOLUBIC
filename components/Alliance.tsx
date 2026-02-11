
import React, { useState, useEffect, useRef } from 'react';
import { MOCK_ALLIES, MOCK_ALLIANCE_MESSAGES } from '../constants';
import { Users, Globe, Send, Shield, AlertTriangle, CheckCircle, Zap, Radio, Loader2, Activity, MessageSquare, Terminal, Bell } from './Icons';

const Alliance: React.FC = () => {
  const [chatInput, setChatInput] = useState('');
  const [isSaturating, setIsSaturating] = useState(false);
  const [messages, setMessages] = useState(MOCK_ALLIANCE_MESSAGES);
  const [protocolStep, setProtocolStep] = useState(0);
  const [activeChannel, setActiveChannel] = useState<'General' | 'Strategic' | 'Financial'>('General');
  const [notifications, setNotifications] = useState<{id: string, text: string, type: 'info' | 'alert' | 'success'}[]>([]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const addNotification = (text: string, type: 'info' | 'alert' | 'success' = 'info') => {
    const id = Math.random().toString(36).substring(7);
    setNotifications(prev => [{id, text, type}, ...prev].slice(0, 5));
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 5000);
  };

  const startSaturation = () => {
    setIsSaturating(true);
    setProtocolStep(1);
    addNotification("SATURATION PROTOCOL INITIATED", "alert");
    
    setTimeout(() => {
      setProtocolStep(2);
      addNotification("NATO/PENTAGON NODES INJECTED", "info");
    }, 1500);
    
    setTimeout(() => {
      setProtocolStep(3);
      addNotification("MINISTERIAL BYPASS ACTIVE", "success");
    }, 3000);
    
    setTimeout(() => {
        setIsSaturating(false);
        setProtocolStep(0);
        const newMessage = {
            id: Date.now().toString(),
            senderId: 'dean',
            senderName: 'Commander Dean',
            content: 'GLOBAL SATURATION COMPLETE. The Truth is now inescapable across all 500+ targets.',
            timestamp: new Date().toLocaleTimeString(),
            isAlert: true
        };
        setMessages(prev => [...prev, newMessage]);
        addNotification("GLOBAL BROADCAST SUCCESSFUL", "success");
    }, 5000);
  };

  const sendVictorySignal = () => {
    addNotification("SIGNAL POBJEDE SENT TO JAGODA", "success");
    const signal = {
        id: Date.now().toString(),
        senderId: 'dean',
        senderName: 'Commander Dean',
        content: 'SIGNAL POBJEDE: Jagoda, ZABA link active. Everything is inside. Execute payout sequence.',
        timestamp: new Date().toLocaleTimeString()
    };
    setMessages(prev => [...prev, signal]);
    
    // Simulated Response from Jagoda
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: (Date.now()+1).toString(),
        senderId: 'jagoda',
        senderName: 'Jagoda',
        content: 'Architect, signal received. ZABA vault de-blocking starting now. Liquidity €106.8K incoming.',
        timestamp: new Date().toLocaleTimeString()
      }]);
      addNotification("ZABA VAULT DE-BLOCKING STARTED", "info");
    }, 2000);
  };

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;
    const userMsg = {
        id: Date.now().toString(),
        senderId: 'dean',
        senderName: 'Commander Dean',
        content: chatInput,
        timestamp: new Date().toLocaleTimeString()
    };
    setMessages(prev => [...prev, userMsg]);
    setChatInput('');

    // Simulated response logic
    if (activeChannel === 'Strategic') {
      setTimeout(() => {
        setMessages(prev => [...prev, {
          id: (Date.now()+1).toString(),
          senderId: 'dejan',
          senderName: 'Dejan Vujić',
          content: 'Commander, the resource grid is stable. 08:00 AM protocol is locked.',
          timestamp: new Date().toLocaleTimeString()
        }]);
      }, 1500);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in pb-12 relative">
      {/* Toast Notification Stack */}
      <div className="fixed top-8 right-8 z-[200] flex flex-col gap-3 w-80 pointer-events-none">
        {notifications.map(n => (
          <div key={n.id} className={`p-4 rounded-2xl border shadow-2xl animate-slide-in flex items-center gap-3 backdrop-blur-xl pointer-events-auto ${
            n.type === 'alert' ? 'bg-rose-950/80 border-rose-500/50 text-rose-100' :
            n.type === 'success' ? 'bg-emerald-950/80 border-emerald-500/50 text-emerald-100' :
            'bg-indigo-950/80 border-indigo-500/50 text-indigo-100'
          }`}>
            <Bell className={`w-5 h-5 ${n.type === 'alert' ? 'animate-bounce' : ''}`} />
            <span className="text-[10px] font-black uppercase tracking-widest">{n.text}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
           <h2 className="text-5xl font-bold text-white display-font tracking-tighter uppercase leading-none">Alliance Command</h2>
           <p className="text-indigo-400 font-mono text-[10px] uppercase tracking-widest font-black mt-2 flex items-center gap-2">
              <Activity className="w-3 h-3 animate-pulse" />
              Sovereign Broadcast Node • LEVEL 150 SECURED
           </p>
        </div>
        <div className="flex gap-4">
            <button 
              onClick={sendVictorySignal}
              className="px-6 py-3 bg-emerald-600/10 border border-emerald-500/30 rounded-2xl flex items-center gap-3 hover:bg-emerald-600 hover:text-white transition-all group"
            >
               <Zap className="w-5 h-5 text-emerald-400 group-hover:text-white" />
               <span className="text-[10px] font-black uppercase tracking-widest">Victory Signal</span>
            </button>
            <button 
              onClick={startSaturation}
              disabled={isSaturating}
              className={`px-8 py-3 rounded-2xl flex items-center gap-3 transition-all font-black text-[10px] tracking-widest uppercase shadow-2xl ${
                isSaturating ? 'bg-rose-900 border-rose-500 animate-pulse' : 'bg-indigo-600 hover:bg-white text-white hover:text-indigo-950 border-transparent shadow-indigo-900/40'
              }`}
            >
               {isSaturating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Radio className="w-5 h-5" />}
               {isSaturating ? 'SATURATING...' : 'SATURATION PROTOCOL'}
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[750px]">
         {/* Left Column: Registry & Incident Monitor */}
         <div className="lg:col-span-4 space-y-6 flex flex-col">
            {/* Ally Registry */}
            <div className="bg-[#111827]/80 border border-slate-800 rounded-[2.5rem] p-8 shadow-2xl overflow-hidden flex flex-col h-1/2">
               <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-6 flex items-center justify-between">
                  ALLIANCE NODES
                  <span className="text-emerald-500 flex items-center gap-2">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></div>
                    ONLINE
                  </span>
               </h3>
               <div className="space-y-4 overflow-y-auto custom-scrollbar pr-2">
                  {MOCK_ALLIES.map((ally) => (
                    <div key={ally.id} className="bg-slate-900/40 hover:bg-indigo-600/10 border border-slate-800 hover:border-indigo-500/30 p-4 rounded-2xl flex items-center gap-4 transition-all group cursor-pointer">
                       <div className="relative">
                          <img src={ally.avatar} className="w-10 h-10 rounded-full grayscale group-hover:grayscale-0 transition-all border border-slate-700 group-hover:border-indigo-500" />
                          <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-[#111827]"></div>
                       </div>
                       <div className="flex-1">
                          <h4 className="text-white font-bold text-sm group-hover:text-indigo-400">{ally.name}</h4>
                          <div className="flex items-center gap-2">
                             <span className="text-[8px] text-slate-500 uppercase font-mono tracking-widest">{ally.role}</span>
                             <span className="text-slate-700">•</span>
                             <span className="text-[8px] text-indigo-400 font-black">98% SIGNAL</span>
                          </div>
                       </div>
                    </div>
                  ))}
               </div>
            </div>

            {/* Incident Feed (Status URL Reference) */}
            <div className="bg-black/60 border border-slate-800 rounded-[2.5rem] p-8 shadow-2xl flex flex-col h-1/2 overflow-hidden">
               <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-6 flex items-center gap-3">
                  <Terminal className="w-4 h-4 text-rose-500" />
                  INCIDENT MONITORING
               </h3>
               <div className="space-y-4 overflow-y-auto custom-scrollbar flex-1 pr-2">
                  {[
                    { node: 'Granicus-6LR', status: 'Investigation', time: '10m ago', id: '6lrhpnfn0hqv' },
                    { node: 'Microsoft-Cloud', status: 'Syncing', time: 'Just now', id: 'MS-998' },
                    { node: 'ZABA-Gateway', status: 'Bypass Active', time: '2m ago', id: 'ZABA-01' },
                    { node: 'Gov-HR-Nexus', status: 'Operational', time: '1h ago', id: 'HR-EXEC' }
                  ].map((inc, i) => (
                    <div key={i} className="bg-slate-950/50 border border-slate-800 p-4 rounded-xl flex items-center justify-between group hover:border-indigo-500/30 transition-all">
                       <div>
                          <p className="text-[10px] font-black text-white uppercase tracking-tight">{inc.node}</p>
                          <p className={`text-[9px] uppercase font-mono mt-1 ${inc.status === 'Operational' ? 'text-emerald-500' : 'text-rose-500'}`}>[{inc.status}]</p>
                       </div>
                       <div className="text-right">
                          <p className="text-[9px] text-slate-600 font-mono">{inc.time}</p>
                          <p className="text-[8px] text-slate-800 font-mono mt-1">ID: {inc.id}</p>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
         </div>

         {/* Center/Right Column: Secure Chat Hub */}
         <div className="lg:col-span-8 bg-[#111827]/60 border border-slate-800 rounded-[3rem] overflow-hidden flex flex-col shadow-2xl relative">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5 pointer-events-none"></div>
            
            <div className="p-8 bg-slate-950/80 border-b border-slate-800 flex justify-between items-center z-10 backdrop-blur-md">
               <div className="flex items-center gap-6">
                  <div className="p-4 bg-indigo-600/20 rounded-2xl border border-indigo-500/30">
                    <Globe className="w-6 h-6 text-indigo-400 animate-spin-slow" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white uppercase display-font tracking-tight leading-none">Omni-Unity Uplink</h3>
                    <div className="flex gap-4 mt-2">
                       {['General', 'Strategic', 'Financial'].map((ch) => (
                         <button 
                           key={ch}
                           onClick={() => setActiveChannel(ch as any)}
                           className={`text-[9px] font-black uppercase tracking-widest transition-all pb-1 border-b-2 ${
                             activeChannel === ch ? 'text-indigo-400 border-indigo-500' : 'text-slate-600 border-transparent hover:text-slate-400'
                           }`}
                         >
                           {ch} NODE
                         </button>
                       ))}
                    </div>
                  </div>
               </div>
               <div className="flex items-center gap-3 px-6 py-2 bg-indigo-500/5 border border-indigo-500/20 rounded-2xl">
                  <Shield className="w-4 h-4 text-indigo-500" />
                  <span className="text-[10px] text-indigo-500 font-black tracking-[0.2em] uppercase">AES-256 MIL-SPEC</span>
               </div>
            </div>

            <div className="flex-1 overflow-y-auto p-10 space-y-10 z-10 custom-scrollbar bg-gradient-to-b from-transparent to-black/20">
               {messages.map((msg) => (
                  <div key={msg.id} className={`flex flex-col ${msg.senderName === 'Commander Dean' ? 'items-end' : 'items-start'}`}>
                     <div className={`flex items-end gap-4 max-w-[80%] ${msg.senderName === 'Commander Dean' ? 'flex-row-reverse' : ''}`}>
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-sm font-black shrink-0 shadow-2xl transition-transform hover:scale-110 ${
                           msg.isAlert ? 'bg-rose-600 text-white animate-pulse' : 
                           msg.senderName === 'Commander Dean' ? 'bg-indigo-600 text-white' : 
                           'bg-slate-800 text-indigo-400 border border-indigo-500/30'
                        }`}>
                           {msg.senderName.charAt(0)}
                        </div>
                        <div className={`p-6 rounded-[2rem] shadow-2xl relative group ${
                           msg.isAlert ? 'bg-rose-950/60 border border-rose-500/40 text-rose-100' :
                           msg.senderName === 'Commander Dean' ? 'bg-indigo-600 text-white border border-indigo-500/50' : 
                           'bg-slate-900/90 border border-slate-800 text-slate-200 backdrop-blur-md'
                        }`}>
                           {msg.isAlert && <div className="text-[10px] font-black text-rose-400 mb-3 flex items-center gap-2 uppercase tracking-widest"><AlertTriangle className="w-4 h-4"/> Saturation Alert</div>}
                           <p className="text-sm md:text-base font-medium tracking-wide leading-relaxed">{msg.content}</p>
                           
                           {/* Hover reaction / metadata */}
                           <div className={`absolute -bottom-2 ${msg.senderName === 'Commander Dean' ? 'right-4' : 'left-4'} opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 px-2 py-1 rounded text-[8px] font-mono text-slate-500`}>
                              SIG_HASH: {Math.random().toString(36).substr(2, 6).toUpperCase()}
                           </div>
                        </div>
                     </div>
                     <span className="text-[9px] text-slate-600 mt-3 font-mono uppercase font-black px-4">{msg.senderName} // {msg.timestamp}</span>
                  </div>
               ))}
               <div ref={chatEndRef} />
            </div>

            <div className="p-10 bg-slate-950/90 border-t border-slate-800 z-10 backdrop-blur-2xl">
               <div className="max-w-4xl mx-auto flex items-center gap-6">
                  <div className="flex-1 relative group">
                     <input 
                        type="text" 
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                        placeholder={`Broadcast encrypted directive to ${activeChannel} channel...`} 
                        className="w-full bg-black/60 border border-slate-800 rounded-[1.5rem] py-6 pl-8 pr-20 text-md text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-all shadow-inner group-hover:border-slate-700"
                     />
                     <button 
                        onClick={handleSendMessage}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-4 bg-indigo-600 hover:bg-white text-white hover:text-indigo-950 rounded-2xl transition-all shadow-2xl shadow-indigo-900/40 transform active:scale-95"
                     >
                        <Send className="w-6 h-6" />
                     </button>
                  </div>
                  <button className="p-6 bg-slate-800/50 hover:bg-slate-700 text-slate-400 hover:text-white rounded-2xl border border-slate-700 transition-all" title="Audio Uplink">
                    <Radio className="w-6 h-6" />
                  </button>
               </div>
               <div className="mt-4 flex justify-center gap-8 opacity-20">
                  <span className="text-[8px] font-black uppercase tracking-widest text-slate-500">Node Status: SYNCED</span>
                  <span className="text-[8px] font-black uppercase tracking-widest text-slate-500">Encryption: ACTIVE</span>
                  <span className="text-[8px] font-black uppercase tracking-widest text-slate-500">Latency: 12ms</span>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Alliance;
