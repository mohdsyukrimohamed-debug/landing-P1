/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Zap, 
  Shield, 
  Cpu, 
  Globe, 
  Rocket, 
  Mail, 
  User, 
  Phone, 
  ArrowRight, 
  Menu, 
  X, 
  ChevronRight,
  Plus,
  Sparkles,
  Layers
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between glass px-6 py-3 rounded-full">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-tr from-fuchsia-500 to-cyan-400 rounded-lg rotate-12">
            <Sparkles className="text-white w-5 h-5 m-auto" />
          </div>
          <span className="text-xl font-bold tracking-tighter text-white">LUMINAL.</span>
        </div>

        <div className="hidden md:flex gap-8 text-sm font-medium opacity-70">
          <a href="#features" className="hover:text-primary transition-colors">Features</a>
          <a href="#benefits" className="hover:text-primary transition-colors">Benefits</a>
          <a href="#join" className="hover:text-primary transition-colors">Launch Access</a>
        </div>

        <div className="hidden md:block">
          <a 
            href="#join" 
            className="px-6 py-2 bg-white text-dark rounded-full font-bold text-sm hover:bg-primary hover:text-white transition-all transform hover:scale-105"
          >
            Join Early
          </a>
        </div>

        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-20 left-6 right-6 glass p-6 rounded-3xl"
          >
            <div className="flex flex-col gap-4">
              <a href="#features" className="text-lg font-medium px-4 py-2 hover:bg-white/5 rounded-xl" onClick={() => setIsOpen(false)}>Features</a>
              <a href="#benefits" className="text-lg font-medium px-4 py-2 hover:bg-white/5 rounded-xl" onClick={() => setIsOpen(false)}>Benefits</a>
              <a href="#join" className="bg-primary text-white text-center py-3 rounded-xl font-bold" onClick={() => setIsOpen(false)}>Join Early</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const FeatureCard = ({ icon: Icon, title, description, color, delay }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className="glass p-8 rounded-[2rem] group hover:bg-white/[0.08] transition-all cursor-default"
  >
    <div className={`w-14 h-14 rounded-2xl ${color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
      <Icon className="text-white w-7 h-7" />
    </div>
    <h3 className="text-2xl font-bold mb-3">{title}</h3>
    <p className="text-slate-400 leading-relaxed">{description}</p>
  </motion.div>
);

const BentoSection = () => (
  <section id="features" className="py-24 px-6 max-w-7xl mx-auto">
    <div className="text-center mb-16">
      <motion.span 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="inline-block px-3 py-1 mb-6 text-[10px] font-bold tracking-[0.2em] uppercase border border-fuchsia-500/40 text-fuchsia-400 bg-fuchsia-500/5 rounded-full"
      >
        Core Capabilities
      </motion.span>
      <motion.h2 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-4xl md:text-5xl font-black tracking-tight mt-4"
      >
        Engineered for <span className="text-gradient">Next-Gen</span> Creativity
      </motion.h2>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="md:col-span-8 glass p-10 rounded-[2.5rem] relative overflow-hidden h-[400px]"
      >
        <div className="relative z-10 max-w-md">
          <h3 className="text-3xl font-bold mb-4">AI-Powered Synthesis</h3>
          <p className="text-slate-400 text-lg mb-8">
            Experience the world's most advanced creative engine. Luminal analyzes your intent and synthesizes production-ready assets in seconds.
          </p>
          <button className="flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all">
            See how it works <ArrowRight size={20} />
          </button>
        </div>
        <div className="absolute right-[-10%] bottom-[-10%] w-[60%] h-[120%] opacity-40">
          <img 
            src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=1000" 
            alt="AI Visual" 
            className="w-full h-full object-cover rounded-full rotate-12"
            referrerPolicy="no-referrer"
          />
        </div>
      </motion.div>

      <div className="md:col-span-4 grid gap-6">
        <FeatureCard 
          icon={Layers} 
          title="Multi-Layer Logic" 
          description="Context-aware systems that understand complex workflows." 
          color="bg-secondary" 
          delay={0.1}
        />
        <FeatureCard 
          icon={Shield} 
          title="Enterprise Grade" 
          description="Secure by design, private by default. Your data stays yours." 
          color="bg-accent" 
          delay={0.2}
        />
      </div>

      <FeatureCard 
        icon={Zap} 
        title="Instant Feedback" 
        description="Zero latency infrastructure for seamless live collaboration." 
        color="bg-primary" 
        delay={0.3}
        className="md:col-span-4"
      />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="md:col-span-8 glass p-10 rounded-[2.5rem] flex items-center bg-gradient-to-br from-primary/10 to-transparent"
      >
        <div className="flex-1">
          <h3 className="text-3xl font-bold mb-4">Global Network</h3>
          <p className="text-slate-400 text-lg">
            Deployed across 40+ regions worldwide for sub-10ms response times. No matter where your team is, Luminal is right there with them.
          </p>
        </div>
        <div className="flex-1 hidden md:flex justify-center">
          <div className="relative">
            <Globe className="w-32 h-32 text-secondary animate-pulse" />
            <div className="absolute inset-0 bg-secondary/20 blur-3xl rounded-full"></div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

const LeadForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '', contact: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
    }, 1500);
  };

  if (status === 'success') {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-12"
      >
        <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <Zap className="text-white w-10 h-10 fill-current" />
        </div>
        <h3 className="text-3xl font-bold mb-4">You're on the list!</h3>
        <p className="text-slate-400">Welcome to the future of creativity. We'll be in touch soon.</p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-1.5">
        <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 ml-1">Full Name</label>
        <div className="relative">
          <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
          <input 
            required
            type="text" 
            placeholder="Full Name" 
            className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm outline-none focus:border-fuchsia-500/50 transition-colors text-white"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
          />
        </div>
      </div>
      <div className="space-y-1.5">
        <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 ml-1">Email Address</label>
        <div className="relative">
          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
          <input 
            required
            type="email" 
            placeholder="Email Address" 
            className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm outline-none focus:border-fuchsia-500/50 transition-colors text-white"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
        </div>
      </div>
      <div className="space-y-1.5">
        <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 ml-1">Contact Number</label>
        <div className="relative">
          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
          <input 
            required
            type="tel" 
            placeholder="Contact Number" 
            className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm outline-none focus:border-fuchsia-500/50 transition-colors text-white"
            value={formData.contact}
            onChange={(e) => setFormData({...formData, contact: e.target.value})}
          />
        </div>
      </div>
      <button 
        disabled={status === 'loading'}
        className="w-full btn-gradient py-5 rounded-2xl font-bold text-sm tracking-widest uppercase mt-4 disabled:opacity-50 flex items-center justify-center gap-2"
      >
        {status === 'loading' ? 'Processing...' : (
          <>Claim Invitation <ArrowRight size={18} /></>
        )}
      </button>
      <p className="text-center text-xs text-slate-500 mt-4">
        Privacy first. We never share your data.
      </p>
    </form>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-dark">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 px-6 overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-gradient-to-br from-fuchsia-600/30 to-cyan-500/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-gradient-to-tr from-blue-600/20 to-purple-500/10 rounded-full blur-[100px]"></div>
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block px-3 py-1 mb-6 text-[10px] font-bold tracking-[0.2em] uppercase border border-fuchsia-500/40 text-fuchsia-400 bg-fuchsia-500/5 rounded-full">
              Coming Spring 2024
            </div>
            <h1 className="text-6xl md:text-[84px] font-black leading-[0.9] mb-8 tracking-tight">
              THINK <span className="text-gradient">BEYOND</span> <br />
              THE EDGE.
            </h1>
            <p className="text-xl md:text-2xl text-slate-400 mb-10 leading-relaxed max-w-xl">
              Meet the first spatial computing suite designed for deep work. Seamless integration, neural-fast response times, and a stunning interface.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#join" className="px-8 py-4 btn-gradient text-white rounded-2xl font-bold text-lg flex items-center gap-2 tracking-widest uppercase">
                Claim Invitation <Zap size={20} className="fill-current" />
              </a>
              <button className="px-8 py-4 glass text-white rounded-2xl font-bold text-lg hover:bg-white/10 transition-colors">
                View Roadmap
              </button>
            </div>
            
            <div className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-3">
                {[1,2,3].map(i => (
                  <div key={i} className={`w-10 h-10 rounded-full border-2 border-dark flex items-center justify-center text-[10px] font-bold ${i === 1 ? 'bg-slate-800' : i === 2 ? 'bg-fuchsia-900' : 'bg-cyan-900'}`}>
                    {i === 1 ? 'JD' : i === 2 ? 'MK' : 'SL'}
                  </div>
                ))}
              </div>
              <div className="text-xs text-slate-500">
                <span className="text-white font-bold">Trusted</span> by leads from Apple, Stripe, and Vercel.
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden glass p-4 group">
              <img 
                src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=2000" 
                alt="Product Preview" 
                className="w-full h-full object-cover rounded-[2rem] group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent"></div>
              
              {/* Floating UI Elements */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/4 -left-8 glass p-4 rounded-2xl shadow-2xl"
              >
                <Cpu className="text-secondary w-8 h-8" />
              </motion.div>
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-1/4 -right-8 glass p-4 rounded-2xl shadow-2xl"
              >
                <Rocket className="text-primary w-8 h-8" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Bento Features */}
      <BentoSection />

      {/* Benefits / Split Section */}
      <section id="benefits" className="py-24 bg-white/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1">
            <img 
              src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=1000" 
              alt="Technology" 
              className="rounded-[3rem] shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-5xl font-black mb-8 leading-tight">Better, <span className="text-gradient">Faster,</span> <br />Together.</h2>
            <div className="space-y-8">
              {[
                { title: "Smart Asset Management", desc: "Our neural engine organizes every asset you create, making it instantly searchable via natural language." },
                { title: "Collaborative Real-time Canvas", desc: "Work with your team in high-fidelity with zero latency. See changes as they happen, pixel-perfect." },
                { title: "One-Click Deployment", desc: "Go from concept to production in seconds. Integrated pipelines for web, mobile, and print." }
              ].map((item, i) => (
                <div key={i} className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-primary border border-white/10">
                    {i + 1}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                    <p className="text-slate-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA / Contact Section */}
      <section id="join" className="py-32 px-6 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/5 blur-[120px] rounded-full"></div>
        
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="glass-dark p-10 md:p-14 rounded-[40px] shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 blur-3xl"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 relative z-10">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold mb-4">Secure early access.</h2>
                <p className="text-slate-400 text-lg mb-8 italic">
                  Join 4,500+ professionals on the waitlist.
                </p>
                <div className="space-y-12">
                  <div className="space-y-2">
                    <div className="text-cyan-400 font-bold text-2xl tracking-tight">01 / Neural Link</div>
                    <p className="text-xs text-slate-500 uppercase tracking-widest leading-relaxed">Latency-free syncing across all devices.</p>
                  </div>
                  <div className="space-y-2">
                    <div className="text-fuchsia-400 font-bold text-2xl tracking-tight">02 / Core OS</div>
                    <p className="text-xs text-slate-500 uppercase tracking-widest leading-relaxed">Encryption by default, private by design.</p>
                  </div>
                </div>
              </div>

              <div>
                <LeadForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 z-10 relative">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gradient-to-tr from-fuchsia-500 to-cyan-400 rounded-lg rotate-12"></div>
            <span className="font-display font-bold text-lg tracking-tighter">LUMINAL.</span>
          </div>
          <p className="text-slate-500 text-sm italic">
            © 2026 Aurora Spatial Computing. All rights reserved.
          </p>
          <div className="flex gap-6 text-slate-500 text-xs font-bold uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Vision</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
          </div>
        </div>
        <div className="absolute bottom-0 right-0 p-4 pointer-events-none overflow-hidden">
          <span className="text-[140px] font-black text-white/[0.02] leading-none select-none translate-y-12">2026</span>
        </div>
      </footer>
    </div>
  );
}
