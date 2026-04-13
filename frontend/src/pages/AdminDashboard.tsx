import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  Users, 
  AlertCircle, 
  ShieldCheck, 
  Map as MapIcon, 
  Activity, 
  Bell, 
  BrainCircuit,
  TrendingUp,
  Settings,
  ChevronRight,
  Zap,
  LayoutGrid
} from 'lucide-react';
import { venueService } from '../services/venueService';
import StatCard from '../components/StatCard';
import { motion, AnimatePresence } from 'framer-motion';

const AdminDashboard = () => {
  const [data, setData] = useState<any>(null);
  const [pulse, setPulse] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [alertText, setAlertText] = useState('');

  useEffect(() => {
    const fetchData = async () => {
       try {
         const state = await venueService.getVenueState('v1');
         setData(state);
         if (!pulse) {
           const pulseRes = await venueService.getAIPulse('v1', state);
           setPulse(pulseRes.summary);
         }
       } catch (err) {
         console.error('Fetch error:', err);
       } finally {
         setLoading(false);
       }
    };
    fetchData();
    const interval = setInterval(fetchData, 10000);
    return () => clearInterval(interval);
  }, [pulse]);

  const handleSendAlert = async () => {
    if (!alertText.trim()) return;
    try {
      await venueService.sendAlert('v1', { message: alertText, type: 'ADVISORY' });
      setAlertText('');
      alert('Alert successfully broadcasted.');
    } catch (err) {
      alert('Failed to send alert.');
    }
  };

  if (loading) return <div className="flex h-screen w-full items-center justify-center bg-slate-950 text-white font-black italic">TELEMETRY_SYNCING...</div>;

  return (
    <div className="flex h-screen bg-slate-950 text-slate-200 overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 bg-slate-950/50 backdrop-blur-3xl hidden lg:flex flex-col p-8">
        <div className="flex items-center gap-4 mb-16">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center font-black shadow-xl text-lg">SV</div>
          <span className="font-black text-xl tracking-tighter uppercase italic">Operations</span>
        </div>
        <nav className="flex-1 space-y-4">
          {[
            { icon: <Activity className="w-4 h-4" />, label: "Live Hub", active: true },
            { icon: <LayoutGrid className="w-4 h-4" />, label: "Mesh Net" },
            { icon: <Users className="w-4 h-4" />, label: "Crowd Ops" },
            { icon: <Bell className="w-4 h-4" />, label: "Advisories" },
            { icon: <Settings className="w-4 h-4" />, label: "Engine" }
          ].map((item, i) => (
            <button key={i} className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl text-sm font-bold transition-all ${item.active ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20' : 'text-slate-500 hover:bg-white/5'}`}>
              {item.icon} {item.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-12 bg-slate-950/20">
        <header className="flex justify-between items-center mb-12">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <h1 className="text-3xl font-black tracking-tighter uppercase italic">National Arena Hub</h1>
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.4em] mt-1">Real-time Telemetry Interface</p>
          </motion.div>
          <div className="flex gap-4">
             <div className="px-6 py-3 rounded-2xl glass border-blue-500/20 text-xs flex items-center gap-3">
                <TrendingUp className="w-5 h-5 text-green-400" />
                <div className="font-black text-white text-base leading-none">84.2K</div>
             </div>
          </div>
        </header>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <StatCard label="Entry Velocity" value="2.4k" subValue="Nodes/m" icon={<Activity className="w-5 h-5" />} color="blue" />
          <StatCard label="Response Target" value="8.4m" subValue="-0.8m Delta" icon={<BarChart3 className="w-5 h-5" />} color="green" />
          <StatCard label="Saturation" value="94%" subValue="Critical Node" icon={<Users className="w-5 h-5" />} color="red" />
          <StatCard label="Advisory Active" value="03" subValue="Global Broadcast" icon={<AlertCircle className="w-5 h-5" />} color="yellow" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-10">
            {/* AI Pulse */}
            <section className="p-10 rounded-[2.5rem] glass border-white/10 relative overflow-hidden">
               <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-purple-600 flex items-center justify-center shadow-xl shadow-purple-500/20">
                    <BrainCircuit className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-black uppercase tracking-tighter italic">AI Event Pulse</h2>
                    <p className="text-[9px] text-slate-500 font-black uppercase tracking-widest">Predictive Logic Enabled</p>
                  </div>
               </div>
               <div className="space-y-4">
                  {(pulse || "- Synchronizing mesh data...\n- Monitoring gate flow.").split('\n').map((line, i) => (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} key={i} className="p-4 rounded-2xl bg-slate-900/40 border border-white/5 flex gap-3 italic font-medium text-sm text-slate-300">
                      <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-purple-500" /> {line.replace(/^- /, '')}
                    </motion.div>
                  ))}
               </div>
            </section>

            {/* Zone Map */}
            <section className="p-10 rounded-[2.5rem] bg-slate-900/30 border border-white/5">
                <h2 className="text-xl font-black uppercase tracking-tighter italic mb-8">Sector Telemetry</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {(data?.zones || []).map((zone: any) => (
                    <div key={zone.id} className="p-6 rounded-[2rem] glass border-white/5 group">
                        <div className="flex justify-between items-center mb-6">
                           <span className="text-base font-black uppercase italic">{zone.name}</span>
                           <span className={`text-[10px] px-2 py-1 rounded-full font-black uppercase ${zone.status === 'CRITICAL' ? 'bg-red-500' : 'bg-green-500/10 text-green-400'}`}>
                             {zone.status}
                           </span>
                        </div>
                        <div className="h-3 bg-slate-950 rounded-full border border-white/5 overflow-hidden">
                           <motion.div initial={{ width: 0 }} animate={{ width: `${zone.occupancy * 100}%` }} className={`h-full ${zone.occupancy > 0.8 ? 'bg-red-500' : 'bg-blue-600'}`} />
                        </div>
                    </div>
                  ))}
                </div>
            </section>
          </div>

          <div className="space-y-10">
             {/* Alert Controls */}
             <section className="p-10 rounded-[2.5rem] glass border-yellow-500/20">
                <h2 className="text-lg font-black uppercase italic mb-6 flex items-center gap-2">
                  <Bell className="w-5 h-5 text-yellow-500" /> New Advisory
                </h2>
                <textarea value={alertText} onChange={(e) => setAlertText(e.target.value)} placeholder="Enter broadcast message..." className="w-full bg-slate-950 border border-white/10 rounded-2xl p-6 text-sm min-h-[150px] mb-6 focus:border-yellow-500/50" />
                <button onClick={handleSendAlert} className="w-full py-5 bg-yellow-500 text-slate-950 rounded-[1.5rem] font-black uppercase tracking-widest shadow-xl">Dispatch Broadcast</button>
             </section>

             {/* Gate Loads */}
             <section className="p-10 rounded-[2.5rem] bg-slate-900/50 border border-white/5">
                <h2 className="text-lg font-black uppercase italic mb-8">Gate Mesh</h2>
                <div className="space-y-6">
                  {(data?.gates || []).map((gate: any) => (
                    <div key={gate.id}>
                       <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">
                          <span>{gate.name}</span>
                          <span>{gate.waitTime}m</span>
                       </div>
                       <div className="h-1.5 bg-slate-950 rounded-full overflow-hidden">
                          <motion.div initial={{ width: 0 }} animate={{ width: `${gate.congestionScore * 100}%` }} className={`h-full ${gate.congestionScore > 0.8 ? 'bg-red-500' : 'bg-blue-500'}`} />
                       </div>
                    </div>
                  ))}
                </div>
             </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
