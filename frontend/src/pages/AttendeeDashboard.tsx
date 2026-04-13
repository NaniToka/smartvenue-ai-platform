import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MapPin, 
  AlertTriangle, 
  MessageSquare, 
  Navigation, 
  Utensils, 
  Bath, 
  ShoppingBag,
  Send,
  X,
  Zap,
  Sparkles,
  Info
} from 'lucide-react';
import { venueService } from '../services/venueService';

const AttendeeDashboard = () => {
  const [data, setData] = useState<any>(null);
  const [rec, setRec] = useState<any>(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<any[]>([
    { role: 'ai', text: 'Hello! I am your SmartVenue assistant. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const state = await venueService.getVenueState('v1');
        const recommendation = await venueService.getRecommendation('v1');
        setData(state);
        setRec(recommendation);
      } catch (err) {
        console.error('Fetch error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
    const interval = setInterval(fetchData, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { role: 'user', text: input };
    setMessages([...messages, userMsg]);
    setInput('');

    const context = {
      venueName: data?.venue?.name || 'National Sports Arena',
      userZone: 'Section B12',
      gates: data?.gates || [],
      facilities: data?.facilities || []
    };

    const aiRes = await venueService.askAI(input, context);
    setMessages(prev => [...prev, { role: 'ai', text: aiRes.response }]);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: "easeOut" } }
  };

  if (loading) return (
    <div className="flex items-center justify-center h-screen bg-slate-950">
      <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }} className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full" />
    </div>
  );

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="min-h-screen bg-[#020617] text-slate-100 font-sans selection:bg-blue-500/30 overflow-x-hidden"
    >
      {/* Premium Header */}
      <header className="sticky top-0 z-50 glass border-b border-white/5 backdrop-blur-3xl px-6 py-4 md:px-12 md:py-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center font-black text-white shadow-lg shadow-blue-500/20 italic">SV</div>
            <div>
              <h1 className="text-xl md:text-2xl font-black tracking-tighter uppercase italic">National Arena</h1>
              <div className="flex items-center gap-2 text-[10px] md:text-xs text-blue-400 font-bold uppercase tracking-widest">
                <MapPin className="w-3 h-3" /> Section B12 • Row 4
              </div>
            </div>
          </div>
          <div className="flex gap-4 items-center">
            <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/5 text-[10px] font-bold uppercase tracking-widest">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              Live Stream Active
            </div>
            <button className="p-3 bg-white/5 rounded-full hover:bg-white/10 transition-colors border border-white/5">
              <Sparkles className="w-5 h-5 text-blue-400" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 md:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Panel: Recommendations & Alerts (SPAN 5) */}
          <div className="lg:col-span-5 space-y-8">
            <motion.section variants={itemVariants}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-6 bg-blue-600 rounded-full"></div>
                <h2 className="text-xs font-black uppercase tracking-[0.3em] text-slate-500">Intelligent Pulse</h2>
              </div>
              
              <div className="space-y-4">
                {(data?.alerts || []).map((alert: any) => (
                  <div key={alert.id} className="p-5 bg-blue-600/10 border border-blue-500/20 rounded-2xl flex gap-4 items-start relative overflow-hidden group shadow-lg">
                    <div className="absolute top-0 left-0 w-1 h-full bg-blue-600" />
                    <AlertTriangle className="w-6 h-6 text-blue-400 shrink-0" />
                    <p className="text-sm font-medium leading-relaxed text-blue-100">{alert.message}</p>
                  </div>
                ))}
              </div>
            </motion.section>

            <motion.section variants={itemVariants}>
              <div className="p-10 rounded-[2.5rem] bg-gradient-to-br from-blue-600 via-indigo-700 to-violet-800 shadow-3xl relative overflow-hidden group">
                 <div className="absolute -right-20 -top-20 w-64 h-64 bg-white/10 rounded-full blur-[100px] group-hover:bg-white/20 transition-all duration-1000 animate-pulse" />
                 <div className="relative z-10">
                    <div className="flex justify-between items-start mb-10">
                      <div>
                        <div className="text-[10px] font-black text-blue-200 uppercase tracking-[0.3em] mb-2 flex items-center gap-2">
                           <Zap className="w-3 h-3" /> AI RECOMMENDED EXIT
                        </div>
                        <h3 className="text-5xl font-black text-white tracking-tighter uppercase italic leading-none">{rec?.recommendedGate?.name || 'Gate 3'}</h3>
                      </div>
                      <div className="px-5 py-2.5 bg-black/30 rounded-full text-xs font-black backdrop-blur-xl border border-white/10 text-blue-100 uppercase italic">
                        {rec?.recommendedGate?.waitTime || '3'}M WAIT
                      </div>
                    </div>
                    <div className="glass p-6 rounded-2xl mb-10 border-white/10 shadow-inner">
                       <p className="text-blue-50 text-sm leading-relaxed font-medium italic opacity-90">
                         "{rec?.explanation || "Based on predictive venue modeling, this route offers the lowest resistance to your coordinates."}"
                       </p>
                    </div>
                    <button className="w-full py-5 bg-white text-blue-900 rounded-[1.5rem] font-black text-sm uppercase tracking-widest flex items-center justify-center gap-3 shadow-2xl hover:bg-slate-100 transition-all active:scale-95 group">
                      <Navigation className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /> Navigation Active
                    </button>
                 </div>
              </div>
            </motion.section>

            {/* Stylized Venue Map Section */}
            <motion.section variants={itemVariants} className="p-10 rounded-[2.5rem] glass border-white/5 hidden md:block aspect-video relative overflow-hidden">
               <div className="absolute inset-0 opacity-10 flex items-center justify-center">
                  <svg className="w-full h-full p-8" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="200" cy="150" r="140" stroke="white" strokeWidth="2" strokeDasharray="8 8"/>
                    <circle cx="200" cy="150" r="100" stroke="white" strokeWidth="1" strokeDasharray="4 4"/>
                    <path d="M200 10V40M200 260V290M10 150H40M360 150H390" stroke="white" strokeWidth="2"/>
                    <rect x="180" y="40" width="40" height="20" rx="4" fill="currentColor" className="text-blue-500 animate-pulse"/>
                  </svg>
               </div>
               <div className="relative z-10 h-full flex flex-col justify-end">
                  <div className="flex items-center gap-3">
                     <div className="w-2 h-2 bg-blue-500 rounded-full shadow-glow"></div>
                     <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 italic">Sector B Deployment Mesh</span>
                  </div>
               </div>
            </motion.section>
          </div>

          {/* Right Panel: Telemetry & Services (SPAN 7) */}
          <div className="lg:col-span-7 space-y-10">
            <motion.section variants={itemVariants}>
              <div className="flex justify-between items-end mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-1 h-6 bg-emerald-600 rounded-full"></div>
                  <h2 className="text-xs font-black uppercase tracking-[0.3em] text-slate-500">Live Telemetry</h2>
                </div>
                <button className="text-[10px] text-blue-400 font-bold uppercase tracking-widest hover:underline">Full Mesh Data</button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(data?.gates || []).map((gate: any) => (
                  <div key={gate.id} className="p-6 rounded-2xl glass border-white/5 hover:border-blue-500/20 transition-all group cursor-pointer relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                       <Zap className="w-12 h-12" />
                    </div>
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex items-center gap-3">
                        <div className={`w-2.5 h-2.5 rounded-full shadow-lg ${gate.congestionScore > 0.7 ? 'bg-red-500 shadow-red-500/50' : 'bg-green-500 shadow-green-500/50'}`}></div>
                        <span className="font-black text-lg uppercase italic tracking-tighter group-hover:text-blue-400 transition-colors">{gate.name}</span>
                      </div>
                      <span className="text-[10px] bg-white/5 px-2 py-1 rounded-md text-slate-500 font-black uppercase">{gate.status}</span>
                    </div>
                    <div className="flex items-end justify-between">
                       <div>
                          <div className="text-[9px] text-slate-600 font-black uppercase tracking-widest mb-1">Mesh Delay</div>
                          <div className="text-3xl font-black italic">{gate.waitTime}<span className="text-sm ml-0.5 text-slate-600 non-italic">m</span></div>
                       </div>
                       <div className="h-1.5 w-24 bg-slate-900 rounded-full overflow-hidden border border-white/5">
                          <motion.div initial={{ width: 0 }} animate={{ width: `${gate.congestionScore * 100}%` }} transition={{ duration: 1.2 }} className={`h-full ${gate.congestionScore > 0.7 ? 'bg-red-500' : 'bg-blue-600'}`} />
                       </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>

            <motion.section variants={itemVariants}>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-1 h-6 bg-indigo-600 rounded-full"></div>
                <h2 className="text-xs font-black uppercase tracking-[0.3em] text-slate-500">Facility Nodes</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {(data?.facilities || []).map((fac: any) => (
                  <div key={fac.id} className="p-6 rounded-2.5rem glass border-white/5 group hover:-translate-y-1 transition-all">
                     <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all text-blue-400 shadow-xl border border-white/5">
                        {fac.type === 'FOOD' ? <Utensils className="w-6 h-6" /> : fac.type === 'WASHROOM' ? <Bath className="w-6 h-6" /> : <ShoppingBag className="w-6 h-6" />}
                     </div>
                     <div className="mb-6">
                        <h4 className="text-xs font-black uppercase tracking-tighter italic text-slate-300 mb-1">{fac.name}</h4>
                        <div className="flex items-center gap-2">
                           <span className="text-2xl font-black italic">{fac.waitTime}m</span>
                           <span className="text-[9px] text-slate-600 font-bold uppercase tracking-widest">Wait</span>
                        </div>
                     </div>
                     <div className="h-1 bg-slate-900 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} animate={{ width: `${fac.congestionScore * 100}%` }} className={`h-full ${fac.congestionScore > 0.7 ? 'bg-red-500' : 'bg-green-500'}`} />
                     </div>
                  </div>
                ))}
              </div>
            </motion.section>
          </div>
        </div>
      </main>

      {/* Floating Chat Engine */}
      <motion.button 
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setChatOpen(true)}
        className="fixed bottom-10 right-10 w-20 h-20 bg-blue-600 rounded-full shadow-[0_20px_50px_rgba(37,99,235,0.4)] flex items-center justify-center z-[60] text-white border-2 border-white/20 hover:bg-blue-500 transition-colors"
      >
        <MessageSquare className="w-8 h-8" />
        <span className="absolute -top-1 -right-1 flex h-6 w-6">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-6 w-6 bg-red-500 items-center justify-center text-[10px] font-black">1</span>
        </span>
      </motion.button>

      <AnimatePresence>
        {chatOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setChatOpen(false)} className="fixed inset-0 bg-slate-950/90 backdrop-blur-2xl z-[70]" />
            <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ type: "spring", damping: 25, stiffness: 200 }} className="fixed bottom-0 left-0 right-0 h-[85vh] glass rounded-t-[3rem] z-[80] border-t border-white/10 flex flex-col max-w-4xl mx-auto overflow-hidden shadow-3xl">
               <div className="p-8 border-b border-white/5 flex justify-between items-center bg-slate-900/50">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center shadow-2xl"><Zap className="w-8 h-8 text-white" /></div>
                    <div>
                      <h3 className="text-2xl font-black italic uppercase tracking-tighter">Event Pulse AI</h3>
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-glow"></span>
                        <span className="text-[10px] text-slate-500 font-black tracking-widest uppercase">Telemetry Linked</span>
                      </div>
                    </div>
                  </div>
                  <button onClick={() => setChatOpen(false)} className="p-3 hover:bg-white/5 rounded-full"><X className="w-8 h-8 text-slate-500" /></button>
               </div>
               
               <div className="flex-1 overflow-y-auto p-10 space-y-8 scroll-smooth no-scrollbar">
                  {messages.map((msg, i) => (
                    <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                       <div className={`max-w-[80%] p-6 rounded-3xl text-sm md:text-base font-medium leading-relaxed tracking-tight ${msg.role === 'user' ? 'bg-blue-600 text-white rounded-tr-none shadow-xl shadow-blue-500/20' : 'glass border-white/10 text-slate-200 rounded-tl-none shadow-xl'}`}>
                          {msg.text}
                          {msg.role === 'ai' && (
                            <div className="mt-4 flex gap-2">
                               <button className="text-[10px] font-black uppercase text-blue-400 py-1.5 px-3 border border-blue-500/20 rounded-lg hover:bg-blue-500/10">Show Route</button>
                               <button className="text-[10px] font-black uppercase text-blue-400 py-1.5 px-3 border border-blue-500/20 rounded-lg hover:bg-blue-500/10">Facility Map</button>
                            </div>
                          )}
                       </div>
                    </div>
                  ))}
               </div>

               <form onSubmit={handleSendMessage} className="p-10 bg-slate-900/50 border-t border-white/5 backdrop-blur-3xl">
                  <div className="relative group">
                    <input type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Query operations node..." className="w-full bg-white/5 border border-white/10 rounded-[2rem] px-10 py-6 pr-24 text-base focus:outline-none focus:border-blue-500 transition-all font-medium placeholder:text-slate-700" />
                    <button type="submit" className="absolute right-4 top-4 w-14 h-14 bg-white text-slate-950 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all shadow-2xl group-hover:scale-105 active:scale-95"><Send className="w-6 h-6" /></button>
                  </div>
               </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default AttendeeDashboard;
