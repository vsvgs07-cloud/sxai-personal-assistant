
import React, { useState, useEffect } from 'react';
import ChatInterface from './components/ChatInterface.tsx';
import VoiceCallOverlay from './components/VoiceCallOverlay.tsx';
import { ViewMode, Message, Role } from './types.ts';
import { 
  Phone, 
  MessageSquare, 
  Settings, 
  X, 
  ShieldCheck, 
  Zap, 
  Rocket, 
  CheckCircle2, 
  Trophy, 
  Share2, 
  Copy, 
  ExternalLink,
  ChevronRight,
  RefreshCcw,
  Sparkles
} from 'lucide-react';

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('chat');
  const [showSystemOverlay, setShowSystemOverlay] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isAppLoading, setIsAppLoading] = useState(true);
  
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-1',
      role: Role.ASSISTANT,
      text: 'সালাম বস! আপনার পার্সোনাল এআই সহকারী এখন প্রস্তুত। আমি কি আপনার কোনো কাজে সাহায্য করতে পারি?',
      timestamp: new Date(),
    }
  ]);

  useEffect(() => {
    // Check if installed
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || (window.navigator as any).standalone;
    setIsInstalled(!!isStandalone);
    
    // Splash screen timer - ensure it doesn't get stuck
    const timer = setTimeout(() => {
        setIsAppLoading(false);
    }, 1500);
    
    return () => clearTimeout(timer);
  }, []);

  const addMessage = (role: Role, text: string, audioUrl?: string) => {
    if (navigator.vibrate) navigator.vibrate(10);
    setMessages(prev => [...prev, { id: Math.random().toString(36).substring(7), role, text, audioUrl, timestamp: new Date() }]);
  };

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    if (navigator.vibrate) navigator.vibrate(50);
    setTimeout(() => setCopied(false), 2000);
  };

  if (isAppLoading) {
    return (
      <div className="h-screen bg-slate-950 flex flex-col items-center justify-center p-6">
        <div className="relative">
          <div className="w-20 h-20 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center animate-pulse shadow-2xl shadow-indigo-600/40">
            <span className="text-2xl font-black italic bg-gradient-to-br from-white to-indigo-300 bg-clip-text text-transparent">SX</span>
          </div>
        </div>
        <div className="mt-8 text-center">
          <h2 className="text-sm font-black italic tracking-widest text-indigo-400 mb-2 uppercase">System Loading</h2>
          <div className="flex gap-1 justify-center">
             <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce"></div>
             <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce [animation-delay:0.2s]"></div>
             <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce [animation-delay:0.4s]"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-slate-950 text-slate-100 overflow-hidden font-sans select-none">
      <header className="flex items-center justify-between px-6 py-4 pt-12 bg-slate-900/95 border-b border-white/5 backdrop-blur-3xl z-30 pt-safe">
        <div className="flex items-center gap-4" onClick={() => setShowSystemOverlay(true)}>
          <div className="relative w-10 h-10 rounded-xl bg-slate-950 flex items-center justify-center border border-white/10 overflow-hidden">
            <span className="text-sm font-black italic bg-gradient-to-br from-indigo-300 to-purple-400 bg-clip-text text-transparent">SX</span>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h1 className="text-sm font-black italic tracking-tight">SXAI PRO</h1>
              {isInstalled && <ShieldCheck size={12} className="text-green-400" />}
            </div>
            <div className="text-[8px] text-slate-500 font-bold uppercase tracking-widest flex items-center gap-1">
               Status: <span className="text-green-500">Online</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
           <button onClick={() => window.location.reload()} className="p-2.5 bg-slate-800 rounded-xl text-slate-400 border border-white/5 active:scale-90 transition-transform">
              <RefreshCcw size={16} />
           </button>
           <button onClick={() => setShowSystemOverlay(true)} className="p-2.5 bg-indigo-600 rounded-xl text-white border border-indigo-400 shadow-lg shadow-indigo-600/20 active:scale-90 transition-transform">
              <Settings size={16} />
           </button>
        </div>
      </header>

      <main className="flex-1 relative overflow-hidden">
        {viewMode === 'chat' ? (
          <ChatInterface messages={messages} onSendMessage={addMessage} />
        ) : (
          <VoiceCallOverlay onEndCall={() => setViewMode('chat')} />
        )}

        {showSystemOverlay && (
          <div className="absolute inset-0 bg-slate-950/98 backdrop-blur-3xl z-50 flex flex-col p-6 animate-in slide-in-from-bottom duration-300 overflow-y-auto pt-16">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-600/20 rounded-xl flex items-center justify-center border border-indigo-500/30 text-indigo-400"><Rocket size={20} /></div>
                <h2 className="text-lg font-black uppercase tracking-wider italic text-white">কন্ট্রোল সেন্টার</h2>
              </div>
              <button onClick={() => setShowSystemOverlay(false)} className="p-2 bg-white/5 rounded-xl"><X size={24} /></button>
            </div>

            <div className="space-y-4 pb-20">
              <div className="p-6 bg-gradient-to-br from-indigo-600 to-purple-700 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-4 opacity-20"><Trophy size={80} /></div>
                 <h3 className="text-lg font-black text-white mb-2 italic flex items-center gap-2">বস, মিশন সাকসেস! <Sparkles size={18} className="text-yellow-400" /></h3>
                 <p className="text-[12px] text-white/90 font-medium leading-relaxed">
                   আপনার SXAI অ্যাপটি এখন লাইভ। এটিকে চিরস্থায়ী করতে নিচের ধাপগুলো অনুসরণ করুন।
                 </p>
              </div>

              <div className="bg-slate-900 border border-white/5 rounded-[2.5rem] p-6 shadow-2xl">
                 <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-6">কিভাবে অ্যাপটি ফোনে নামাবেন:</h3>
                 <div className="space-y-6">
                    <div className="flex gap-4 items-start group">
                      <div className="w-6 h-6 rounded-lg bg-indigo-600 flex items-center justify-center text-[10px] font-black flex-shrink-0">১</div>
                      <div>
                        <p className="text-[13px] text-white font-bold">৩-ডট (⋮) মেনুতে ক্লিক করুন</p>
                        <p className="text-[11px] text-slate-500">ব্রাউজারের একদম উপরে ডান দিকে এই আইকনটি পাবেন।</p>
                      </div>
                    </div>
                    <div className="flex gap-4 items-start group">
                      <div className="w-6 h-6 rounded-lg bg-indigo-600 flex items-center justify-center text-[10px] font-black flex-shrink-0">২</div>
                      <div>
                        <p className="text-[13px] text-white font-bold">Install / Add to Home Screen</p>
                        <p className="text-[11px] text-slate-500">এই লিখাটিতে ক্লিক করে 'Add' দিন। ব্যাস, কাজ শেষ!</p>
                      </div>
                    </div>
                 </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button onClick={copyLink} className="flex flex-col items-center justify-center p-6 bg-slate-900 border border-white/5 rounded-3xl gap-2 active:scale-95 transition-all">
                  <div className="text-indigo-400">{copied ? <CheckCircle2 size={24} /> : <Copy size={24} />}</div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-300">{copied ? 'কপি হয়েছে' : 'লিংক কপি'}</span>
                </button>
                <button onClick={() => window.open('https://app.netlify.com/', '_blank')} className="flex flex-col items-center justify-center p-6 bg-slate-900 border border-white/5 rounded-3xl gap-2 active:scale-95 transition-all">
                  <div className="text-indigo-400"><ExternalLink size={24} /></div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-300">Netlify Log</span>
                </button>
              </div>

              <button onClick={() => setShowSystemOverlay(false)} className="w-full py-5 bg-white text-slate-950 rounded-2xl font-black uppercase tracking-widest text-[12px] shadow-xl active:scale-95 transition-all flex items-center justify-center gap-2">
                চ্যাটে ফিরে যান <ChevronRight size={16} />
              </button>
              
              <div className="text-center pt-4">
                 <p className="text-[9px] text-slate-600 font-black tracking-[0.4em] uppercase">SXAI BOSS EDITION v6.5 PRO</p>
              </div>
            </div>
          </div>
        )}
      </main>

      <div className="flex items-center justify-around py-5 bg-slate-900/90 border-t border-white/5 pb-safe backdrop-blur-xl z-40">
         <button onClick={() => setViewMode('chat')} className={`flex flex-col items-center gap-1.5 transition-all duration-300 ${viewMode === 'chat' ? 'text-indigo-400 scale-110' : 'text-slate-600'}`}>
            <MessageSquare size={22} fill={viewMode === 'chat' ? 'currentColor' : 'none'} />
            <span className="text-[8px] font-black uppercase tracking-widest">চ্যাট</span>
         </button>
         <button onClick={() => setViewMode('call')} className={`flex flex-col items-center gap-1.5 transition-all duration-300 ${viewMode === 'call' ? 'text-green-400 scale-110' : 'text-slate-600'}`}>
            <Phone size={22} fill={viewMode === 'call' ? 'currentColor' : 'none'} />
            <span className="text-[8px] font-black uppercase tracking-widest">কল</span>
         </button>
         <button onClick={() => setShowSystemOverlay(true)} className="flex flex-col items-center gap-1.5 text-slate-600 transition-all active:scale-110">
            <Settings size={22} />
            <span className="text-[8px] font-black uppercase tracking-widest">সেটিংস</span>
         </button>
      </div>
    </div>
  );
}
