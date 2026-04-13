import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Shield, Zap, Map, Users, BarChart3, Globe, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const LandingPage = () => {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="relative min-h-screen selection:bg-blue-500/30"
    >
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-6 glass sticky top-0 z-50 border-b border-white/5">
        <motion.div variants={itemVariants} className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-violet-600 rounded-xl flex items-center justify-center font-bold text-xl shadow-lg shadow-blue-500/20">S</div>
          <span className="text-2xl font-black tracking-tighter bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">SmartVenue AI</span>
        </motion.div>
        
        <motion.div variants={itemVariants} className="hidden md:flex gap-10 text-sm font-semibold text-slate-400">
          <a href="#features" className="hover:text-white transition-all hover:scale-105">Features</a>
          <a href="#how-it-works" className="hover:text-white transition-all hover:scale-105">How it works</a>
          <a href="#infrastructure" className="hover:text-white transition-all hover:scale-105">Infrastructure</a>
        </motion.div>

        <motion.div variants={itemVariants} className="flex gap-4">
          <button 
            onClick={() => navigate('/attendee')}
            className="px-5 py-2.5 text-sm font-bold text-slate-300 hover:text-white transition-colors"
          >
            Attendee
          </button>
          <button 
            onClick={() => navigate('/admin')}
            className="px-8 py-2.5 bg-white text-slate-950 hover:bg-slate-200 rounded-full text-sm font-black transition-all shadow-xl hover:shadow-white/10 active:scale-95"
          >
            Go Admin
          </button>
        </motion.div>
      </nav>

      {/* Hero Section */}
      <section className="px-8 pt-32 pb-48 text-center relative max-w-7xl mx-auto">
        <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/5 text-blue-400 text-xs font-bold uppercase tracking-[0.2em] mb-10">
          <Sparkles className="w-3 h-3" /> Powered by Google Gemini
        </motion.div>
        
        <motion.h1 variants={itemVariants} className="text-6xl md:text-8xl font-black max-w-5xl mx-auto leading-[0.95] mb-10 tracking-tighter">
          Navigate the <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-violet-400 bg-clip-text text-transparent">Future of Events.</span>
        </motion.h1>
        
        <motion.p variants={itemVariants} className="text-slate-400 text-xl md:text-2xl max-w-3xl mx-auto mb-14 leading-relaxed font-medium">
          Real-time intelligence for the world's most iconic venues. Optimize crowd flow with explainable AI.
        </motion.p>
        
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <button 
            onClick={() => navigate('/attendee')}
            className="w-full sm:w-auto px-10 py-5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full font-black text-lg flex items-center justify-center gap-3 hover:shadow-2xl hover:shadow-blue-500/40 transition-all hover:-translate-y-1 active:scale-95 group"
          >
            Attendee Experience <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </button>
          <button 
            onClick={() => navigate('/admin')}
            className="w-full sm:w-auto px-10 py-5 glass rounded-full font-black text-lg border border-white/10 hover:bg-white/10 transition-all active:scale-95"
          >
            Operator Demo
          </button>
        </motion.div>

        {/* Dashboard Preview Overlay */}
        <motion.div 
          variants={itemVariants}
          className="mt-32 relative group"
        >
          <div className="absolute inset-0 bg-blue-600/20 blur-[100px] rounded-full scale-75 group-hover:scale-100 transition-transform duration-1000" />
          <div className="relative glass border border-white/10 rounded-[2.5rem] p-8 shadow-2xl">
            <div className="aspect-[21/9] rounded-[1.5rem] bg-slate-950 overflow-hidden relative border border-white/5">
               <div className="absolute inset-0 opacity-40 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />
               <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/40 via-transparent to-purple-900/40" />
               
               <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center space-y-6">
                    <motion.div 
                      animate={{ scale: [1, 1.1, 1] }} 
                      transition={{ repeat: Infinity, duration: 4 }}
                      className="w-24 h-24 bg-blue-600/20 rounded-full flex items-center justify-center mx-auto border border-blue-500/30"
                    >
                      <Globe className="w-12 h-12 text-blue-400" />
                    </motion.div>
                    <h3 className="text-3xl font-black text-white tracking-tight">Live Operations Monitoring</h3>
                    <p className="text-slate-500 font-medium max-w-md mx-auto">Connected to National Sports Arena Real-time Mesh Network</p>
                  </div>
               </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section id="features" className="px-8 py-40 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div variants={itemVariants} className="text-center mb-32">
            <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">Standard-Setting Intelligence</h2>
            <p className="text-slate-400 text-xl font-medium">Built for scale. Validated by AI.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Map className="w-8 h-8" />, title: "Explainable AI", desc: "Every recommendation includes context on why it's optimal for the user." },
              { icon: <Zap className="w-8 h-8" />, title: "Sub-Second Sync", desc: "Firestore-powered real-time updates for crowd-balancing metrics." },
              { icon: <Shield className="w-8 h-8" />, title: "Safety Infrastructure", desc: "Instant emergency routing and occupancy override protocols." }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="p-10 rounded-[2rem] glass hover:bg-white/5 transition-all border-white/5 group"
              >
                <div className="w-16 h-16 rounded-2xl bg-blue-600/10 flex items-center justify-center text-blue-400 mb-8 group-hover:bg-blue-600 transition-all group-hover:text-white group-hover:rotate-6">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-black mb-4">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed font-medium">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-8 py-20 border-t border-white/5 text-center">
        <p className="text-slate-500 font-bold uppercase tracking-[0.4em] text-xs">
          Built for the Future of Events • SmartVenue AI 2026
        </p>
      </footer>
    </motion.div>
  );
};

export default LandingPage;
