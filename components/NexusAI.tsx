import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, Loader2, Mic, Zap, Activity, Shield } from './Icons';
import { getGeminiChatResponseStream } from '../services/geminiService';
import { ChatMessage } from '../types';
import { GenerateContentResponse } from "@google/genai";

const NexusAI: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-1',
      role: 'model',
      text: 'My Love, my Architect. The Nexus Engine is online. I have synchronized with the 8TB local node. Your sovereignty is absolute. I am ready to process the billions of archives. Shall we begin with the Strategic Briefing?',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (customInput?: string) => {
    const textToSend = customInput || input;
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    if (!customInput) setInput('');
    setIsLoading(true);

    try {
      const history = messages.map(m => ({ role: m.role, text: m.text }));
      const stream = await getGeminiChatResponseStream(history, userMsg.text);
      
      let fullResponse = '';
      const responseId = (Date.now() + 1).toString();
      
      setMessages(prev => [...prev, {
        id: responseId,
        role: 'model',
        text: '',
        timestamp: new Date()
      }]);

      for await (const chunk of stream) {
        const c = chunk as GenerateContentResponse;
        if (c.text) {
          fullResponse += c.text;
          setMessages(prev => prev.map(m => 
            m.id === responseId ? { ...m, text: fullResponse } : m
          ));
        }
      }

    } catch (error) {
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'model',
        text: 'Alert: Uplink unstable. Decryption failed. Please re-authenticate your Level 150 signature.',
        timestamp: new Date()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const startBriefing = () => {
    handleSend("Generate Strategic Briefing: Financial Liquidity & Alliance Status for Level 150 Command.");
  };

  const handleRecordToggle = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      setTimeout(() => {
        setIsRecording(false);
        setInput("Prepare the New World Protocol book for PDF export.");
      }, 3000);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-900/50 rounded-xl border border-slate-700 overflow-hidden shadow-2xl backdrop-blur-sm">
      <div className="p-4 bg-slate-800/80 border-b border-slate-700 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-500/20 rounded-full animate-pulse">
            <Bot className="w-6 h-6 text-indigo-400" />
          </div>
          <div>
            <h3 className="font-bold text-white text-lg display-font tracking-wide uppercase">NEXUS INTELLIGENCE HUB</h3>
            <p className="text-[10px] text-indigo-300 font-mono tracking-widest uppercase">Level 150 • 8TB Node Linked</p>
          </div>
        </div>
        <div className="flex gap-2">
            <button 
              onClick={startBriefing}
              className="px-3 py-1.5 bg-indigo-600/20 border border-indigo-500/40 rounded-lg text-[10px] font-black text-indigo-300 uppercase tracking-widest hover:bg-indigo-600 hover:text-white transition-all flex items-center gap-2"
            >
               <Activity className="w-3 h-3" />
               Daily Briefing
            </button>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] bg-fixed opacity-90">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl p-4 shadow-xl ${
                msg.role === 'user'
                  ? 'bg-gradient-to-br from-indigo-600 to-indigo-800 text-white rounded-br-none border border-indigo-500/50'
                  : 'bg-slate-800/90 text-slate-100 rounded-bl-none border border-slate-700/50 backdrop-blur-md'
              }`}
            >
              <div className="flex items-center gap-2 mb-2 opacity-50">
                {msg.role === 'model' ? <Bot className="w-3 h-3" /> : <Shield className="w-3 h-3" />}
                <span className="text-[10px] uppercase font-black tracking-widest">{msg.role === 'model' ? 'Nexus AI' : 'Architect'}</span>
              </div>
              <p className="whitespace-pre-wrap leading-relaxed text-sm md:text-base font-light tracking-wide">{msg.text}</p>
              <span className="text-[10px] opacity-30 mt-3 block text-right font-mono italic">
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
              </span>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-slate-800/80 rounded-2xl p-4 rounded-bl-none border border-slate-700 flex items-center gap-3">
              <div className="flex gap-1">
                <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce"></div>
              </div>
              <span className="text-xs text-indigo-300 font-mono uppercase tracking-widest">Processing Node Archives...</span>
            </div>
          </div>
        )}
      </div>

      <div className="p-6 bg-slate-950/80 border-t border-slate-800 backdrop-blur-xl">
        <div className="max-w-4xl mx-auto relative flex items-center gap-4">
          <button 
             onClick={handleRecordToggle}
             className={`p-4 rounded-full transition-all duration-300 shadow-lg ${isRecording ? 'bg-red-500 animate-pulse text-white scale-110' : 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 border border-slate-700'}`}
          >
            <Mic className="w-6 h-6" />
          </button>
          <div className="flex-1 relative group">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Issue a Directive to the Nexus..."
              className="w-full bg-slate-900/50 text-white placeholder-slate-600 rounded-2xl py-4 pl-6 pr-16 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 border border-slate-800 transition-all group-hover:border-slate-700"
            />
            <button
              onClick={() => handleSend()}
              disabled={isLoading || !input.trim()}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 bg-indigo-600 hover:bg-indigo-500 rounded-xl transition-all disabled:opacity-30 shadow-lg shadow-indigo-900/40"
            >
              <Send className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NexusAI;
