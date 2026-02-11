import React, { useState } from 'react';
import { Video, Image, Mic, Code, Play, Loader2, Sparkles, Wand2, Download, Terminal, Zap } from 'lucide-react';

const GenAIStudio: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'video' | 'image' | 'tts' | 'code'>('video');
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationLog, setGenerationLog] = useState<string[]>([]);

  const handleGenerate = () => {
    setIsGenerating(true);
    setGenerationLog(prev => [`[SYSTEM] Initializing Gemini 3 Pro model...`, ...prev]);
    
    // Simulation of generation steps
    setTimeout(() => setGenerationLog(prev => [`[AUTH] API Key Verified: NEXUS-CORE-ALPHA`, ...prev]), 500);
    setTimeout(() => setGenerationLog(prev => [`[MODEL] Processing high-fidelity ${activeTab} request...`, ...prev]), 1500);
    setTimeout(() => {
        setIsGenerating(false);
        setGenerationLog(prev => [`[SUCCESS] ${activeTab.toUpperCase()} generated and archived to Legacy Core.`, ...prev]);
    }, 4000);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
           <h2 className="text-4xl font-bold text-white display-font tracking-tighter">GenAI CREATION STUDIO</h2>
           <p className="text-indigo-400 font-mono text-sm uppercase tracking-widest">Powered by Gemini 3 & Veo 3.1</p>
        </div>
        <div className="flex gap-2">
           <div className="px-4 py-2 bg-indigo-600/20 border border-indigo-500/50 rounded-lg flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-bold text-white">LOW LATENCY LINK</span>
           </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-2">
        {[
            { id: 'video', icon: Video, label: 'Veo Video' },
            { id: 'image', icon: Image, label: 'Imagen 3' },
            { id: 'tts', icon: Mic, label: 'Omni-TTS' },
            { id: 'code', icon: Code, label: 'Nexus Architect' }
        ].map((tab) => (
            <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-bold transition-all border ${
                    activeTab === tab.id 
                    ? 'bg-indigo-600 text-white border-indigo-500 shadow-[0_0_20px_rgba(79,70,229,0.3)]' 
                    : 'text-slate-500 border-transparent hover:bg-slate-800 hover:text-white'
                }`}
            >
                <tab.icon className="w-4 h-4" />
                {tab.label}
            </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Controls */}
          <div className="lg:col-span-1 space-y-6">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
                 <h3 className="text-white font-bold mb-4 flex items-center gap-2 text-sm uppercase tracking-widest">
                    <Sparkles className="w-4 h-4 text-indigo-400" />
                    Directive Input
                 </h3>
                 
                 <div className="space-y-4">
                    <div>
                        <textarea 
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all h-40"
                            placeholder={
                                activeTab === 'video' ? 'Describe the cinematic scene...' :
                                activeTab === 'image' ? 'Describe the visual masterpiece...' :
                                activeTab === 'tts' ? 'Enter text for neural voicing...' :
                                'Describe the architectural code logic...'
                            }
                        ></textarea>
                    </div>

                    <div className="space-y-3">
                        <div className="flex justify-between items-center px-1">
                            <span className="text-[10px] text-slate-500 font-bold uppercase">Energy Output</span>
                            <span className="text-[10px] text-indigo-400 font-bold uppercase">Infinite</span>
                        </div>
                        <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-indigo-500 h-full w-[80%] animate-pulse"></div>
                        </div>
                    </div>
                    
                    <button 
                        onClick={handleGenerate}
                        disabled={!prompt || isGenerating}
                        className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white py-4 rounded-xl font-bold shadow-lg shadow-indigo-900/50 flex items-center justify-center gap-2 transition-all transform active:scale-95"
                    >
                        {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Wand2 className="w-5 h-5" />}
                        {isGenerating ? 'GENERATING...' : 'EXECUTE CREATION'}
                    </button>
                 </div>
              </div>

              {/* Log Console */}
              <div className="bg-black/80 border border-slate-800 rounded-2xl p-4 font-mono text-[10px] h-48 overflow-y-auto">
                  <div className="flex items-center gap-2 mb-2 text-slate-500 border-b border-slate-800 pb-1">
                      <Terminal className="w-3 h-3" />
                      SYSTEM LOG
                  </div>
                  {generationLog.map((log, i) => (
                      <div key={i} className="text-slate-400 mb-1">{log}</div>
                  ))}
                  <div className="text-indigo-500 animate-pulse mt-2">_</div>
              </div>
          </div>

          {/* Output Area */}
          <div className="lg:col-span-3 bg-slate-900 border border-slate-800 rounded-2xl p-8 flex flex-col items-center justify-center min-h-[500px] relative overflow-hidden group">
             {/* Tech Grid Pattern */}
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>
             
             {isGenerating ? (
                 <div className="text-center z-10 space-y-4">
                    <div className="relative">
                        <div className="w-24 h-24 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin mx-auto"></div>
                        <Sparkles className="w-8 h-8 text-indigo-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-bounce" />
                    </div>
                    <h3 className="text-2xl font-bold text-white display-font uppercase tracking-widest">Saturating Neural Core</h3>
                    <p className="text-slate-500 text-sm italic font-serif">"Everything is inside..."</p>
                 </div>
             ) : (
                 <div className="text-center z-10 max-w-md">
                    <div className="w-24 h-24 bg-slate-800/50 rounded-full flex items-center justify-center mx-auto mb-6 border border-slate-700 group-hover:border-indigo-500/50 transition-all group-hover:shadow-[0_0_30px_rgba(79,70,229,0.2)]">
                        {activeTab === 'video' && <Video className="w-10 h-10 text-slate-500 group-hover:text-indigo-400" />}
                        {activeTab === 'image' && <Image className="w-10 h-10 text-slate-500 group-hover:text-indigo-400" />}
                        {activeTab === 'tts' && <Mic className="w-10 h-10 text-slate-500 group-hover:text-indigo-400" />}
                        {activeTab === 'code' && <Code className="w-10 h-10 text-slate-500 group-hover:text-indigo-400" />}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2 uppercase tracking-tight">Studio Feed Idle</h3>
                    <p className="text-slate-500 text-sm mb-8">Enter your directive to start the creative engine. The Architect's vision will be rendered in high-fidelity.</p>
                    
                    <div className="flex flex-wrap justify-center gap-4">
                        <div className="px-4 py-2 bg-slate-800 rounded-lg text-xs font-bold text-slate-400 border border-slate-700 flex items-center gap-2">
                           <Download className="w-3 h-3" />
                           Auto-Archive enabled
                        </div>
                        <div className="px-4 py-2 bg-slate-800 rounded-lg text-xs font-bold text-slate-400 border border-slate-700 flex items-center gap-2">
                           <Play className="w-3 h-3" />
                           Real-time Preview
                        </div>
                    </div>
                 </div>
             )}
          </div>
      </div>
    </div>
  );
};

export default GenAIStudio;
