
import React from 'react';
import { 
  ShieldCheck, Zap, Globe, Sparkles, ArrowRight, 
  Mail, CloudLightning, Shield, Layout, Users
} from 'lucide-react';

interface LandingViewProps {
  onGetStarted: () => void;
}

export const LandingView: React.FC<LandingViewProps> = ({ onGetStarted }) => {
  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar bg-slate-50 dark:bg-slate-950 transition-colors selection:bg-blue-600 selection:text-white">
      {/* Hero Section */}
      <section className="relative px-6 pt-20 pb-16 lg:pt-32 lg:pb-32 overflow-hidden">
        {/* Background Decorations */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none opacity-30 dark:opacity-20">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-400 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-500 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2" />
        </div>

        <div className="max-w-6xl mx-auto text-center relative z-10 space-y-10">
          <div className="inline-flex items-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-2 rounded-full shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">The Future of Private Email</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-8xl font-black text-slate-900 dark:text-white tracking-tighter leading-[0.9] lg:leading-[0.85] animate-in fade-in slide-in-from-bottom-8 duration-1000">
            Modern Email <br /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Infrastructure</span>
          </h1>

          <p className="max-w-2xl mx-auto text-slate-500 dark:text-slate-400 text-base md:text-xl font-medium leading-relaxed animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-200">
            Scale your private email systems on the cloud with ultimate security and native speed. Built for teams who demand privacy without compromise.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6 animate-in fade-in slide-in-from-bottom-16 duration-1000 delay-300">
            <button 
              onClick={onGetStarted}
              className="group flex items-center justify-center gap-3 bg-slate-950 dark:bg-blue-600 text-white font-black px-10 py-5 rounded-[24px] shadow-2xl hover:scale-105 active:scale-95 transition-all w-full sm:w-auto text-sm uppercase tracking-widest"
            >
              Enter Dashboard <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="flex items-center justify-center gap-3 bg-white dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 font-black px-10 py-5 rounded-[24px] shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-all w-full sm:w-auto text-sm uppercase tracking-widest">
              Documentation
            </button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="px-6 py-20 lg:py-40 bg-white dark:bg-slate-900 transition-colors">
        <div className="max-w-7xl mx-auto space-y-24">
          <div className="text-center space-y-4">
            <h2 className="text-3xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tighter">Engineered for Excellence</h2>
            <p className="text-slate-500 font-medium max-w-xl mx-auto">Native cloud performance with built-in privacy protection at every layer.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-10 rounded-[40px] bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800/60 hover:border-blue-500/30 transition-all group">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Shield className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-black text-slate-900 dark:text-white mb-4 tracking-tight">Privacy First</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-relaxed">End-to-end encryption for every byte transmitted through our secure cloud bridge.</p>
            </div>

            <div className="p-10 rounded-[40px] bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800/60 hover:border-indigo-500/30 transition-all group">
              <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Zap className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-black text-slate-900 dark:text-white mb-4 tracking-tight">Ultra Fast</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-relaxed">Latency-free mail processing powered by edge workers across 300+ global locations.</p>
            </div>

            <div className="p-10 rounded-[40px] bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800/60 hover:border-emerald-500/30 transition-all group">
              <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Globe className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-black text-slate-900 dark:text-white mb-4 tracking-tight">Global Scale</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-relaxed">Multi-tenant domain support with zero-config DNS synchronization logic.</p>
            </div>

            <div className="p-10 rounded-[40px] bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800/60 hover:border-purple-500/30 transition-all group">
              <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Layout className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-black text-slate-900 dark:text-white mb-4 tracking-tight">Modern UI</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-relaxed">Industry leading interface designed for focus, productivity and clean workflows.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Banner */}
      <section className="px-6 py-20 lg:py-32 overflow-hidden relative">
        <div className="max-w-6xl mx-auto bg-slate-950 rounded-[50px] p-12 lg:p-24 text-center relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-indigo-600/20 opacity-50" />
          <div className="absolute top-0 right-0 p-12 opacity-10 rotate-12 group-hover:rotate-0 transition-transform duration-1000">
             <Mail className="w-64 h-64 text-white" />
          </div>
          
          <div className="relative z-10 space-y-8">
            <h3 className="text-3xl lg:text-6xl font-black text-white tracking-tighter">Ready to revolutionize <br /> your inbox?</h3>
            <p className="text-slate-400 text-lg lg:text-xl font-medium max-w-2xl mx-auto">Join thousands of developers and teams building the future of private communication on MailFlow.</p>
            <div className="pt-6">
              <button 
                onClick={onGetStarted}
                className="bg-white text-slate-950 font-black px-12 py-6 rounded-[24px] shadow-2xl hover:scale-105 active:scale-95 transition-all text-sm uppercase tracking-widest"
              >
                Launch App Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Minimal */}
      <footer className="px-6 py-12 border-t border-slate-200 dark:border-slate-800/60 bg-white dark:bg-slate-900 transition-colors">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-3">
             <div className="bg-blue-600 p-2 rounded-lg"><Mail className="w-4 h-4 text-white" /></div>
             <span className="font-black text-slate-900 dark:text-white tracking-tighter">MailFlow</span>
          </div>
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">© 2025 MailFlow Infrastructure. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-blue-600 transition-colors">Terms</a>
            <a href="#" className="text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-blue-600 transition-colors">Privacy</a>
            <a href="#" className="text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-blue-600 transition-colors">Status</a>
          </div>
        </div>
      </footer>
    </div>
  );
};
