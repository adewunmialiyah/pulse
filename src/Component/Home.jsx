import React, { useEffect, useRef, useState } from 'react';
import { ShieldAlert, QrCode, Activity, ShieldCheck, ArrowRight, Layers, Shield, User, Stethoscope } from 'lucide-react';


function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}

function Reveal({ as: Tag = 'div', className = '', delay = 0, children }) {
  const [ref, visible] = useReveal();
  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? 'reveal-visible' : ''} ${className}`}
      style={{ transitionDelay: visible ? `${delay}ms` : '0ms' }}
    >
      {children}
    </Tag>
  );
}

function LandingPage() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
   
    const t = requestAnimationFrame(() => setLoaded(true));
    return () => cancelAnimationFrame(t);
  }, []);

  return (
    <div className="bg-white text-slate-800 font-sans antialiased selection:bg-sky-100">
      <style>{`
        /* Font import MUST be the first rule in the stylesheet, or the browser drops it. */
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600;700;800&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');

        h1, h2, h3, h4 { font-family: 'Space Grotesk', sans-serif; }
        .mono { font-family: 'IBM Plex Mono', monospace; letter-spacing: 0.06em; }
        .font-sans { font-family: 'IBM Plex Sans', sans-serif; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes glowPulse {
          0%, 100% { opacity: 0.55; transform: scale(1); }
          50% { opacity: 0.9; transform: scale(1.08); }
        }
        @keyframes ringPulse {
          0% { box-shadow: 0 0 0 0 rgba(56, 189, 248, 0.35); }
          70% { box-shadow: 0 0 0 10px rgba(56, 189, 248, 0); }
          100% { box-shadow: 0 0 0 0 rgba(56, 189, 248, 0); }
        }

        .hero-item {
          opacity: 0;
          transform: translateY(16px);
        }
        .hero-loaded .hero-item {
          animation: fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .hero-loaded .hero-item-1 { animation-delay: 0.05s; }
        .hero-loaded .hero-item-2 { animation-delay: 0.15s; }
        .hero-loaded .hero-item-3 { animation-delay: 0.28s; }
        .hero-loaded .hero-item-4 { animation-delay: 0.4s; }

        .preview-card {
          animation: float 5s ease-in-out infinite;
        }
        .preview-card:hover {
          animation-play-state: paused;
        }
        .preview-glow {
          animation: glowPulse 4s ease-in-out infinite;
        }
        .preview-badge {
          animation: ringPulse 2.4s ease-out infinite;
        }

        .reveal {
          opacity: 0;
          transform: translateY(22px);
          transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .reveal-visible {
          opacity: 1;
          transform: translateY(0);
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-item, .reveal {
            animation: none !important;
            transition: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
          .preview-card, .preview-glow, .preview-badge {
            animation: none !important;
          }
        }
      `}</style>

      <section className={`text-center px-6 pt-20 pb-16 max-w-3xl mx-auto ${loaded ? 'hero-loaded' : ''}`}>
        <div className="hero-item hero-item-1 inline-flex items-center gap-1.5 bg-sky-50 text-[#144644] text-xs font-semibold px-3 py-1.5 rounded-full mb-6 border border-sky-100">
          <Activity size={14} className="text-sky-500 stroke-[2.5]" />
          Built for Caleb University Students
        </div>

        <h1 className="hero-item hero-item-2 text-4xl md:text-5xl font-black text-[#144644] tracking-tight mb-6 leading-[1.15]">
          Your campus health record, <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#144644] to-sky-500">
            always with you.
          </span>
        </h1>

        <p className="hero-item hero-item-3 text-base md:text-lg text-slate-500 max-w-xl mx-auto mb-8 leading-relaxed">
          One unified student ID that securely connects your allergies, conditions, and history.
          No paper cards, zero friction, and no repeating your story at the clinic.
        </p>

        <div className="hero-item hero-item-4 flex flex-col sm:flex-center sm:flex-row justify-center gap-3.5">
          <button className="bg-[#144644] text-white font-semibold px-7 py-3.5 rounded-xl text-sm shadow-lg shadow-teal-900/10 hover:bg-[#1f5d59] hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2 group">
            Create your health ID
            <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
          </button>
          <button className="bg-white text-slate-600 font-medium px-7 py-3.5 rounded-xl text-sm border border-slate-200 hover:bg-slate-50 hover:-translate-y-0.5 active:translate-y-0 transition-all">
            See how it works
          </button>
        </div>
      </section>

      <Reveal className="px-6 max-w-4xl mx-auto mb-16">
        <div className="relative rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/50 bg-gradient-to-br from-sky-50/50 via-white to-teal-50/30 p-8 md:p-12 overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-md space-y-4 text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-sky-600 block">Live Preview Context</span>
            <h3 className="text-2xl font-bold text-[#144644] tracking-tight">Personalized Interface</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              The platform dynamic engine cross-references real-time environmental data with individual medical constraints—serving high-humidity alerts instantly to students handling conditions like asthma.
            </p>
          </div>

          <div className="preview-card w-full md:w-64 h-44 bg-white rounded-2xl border border-slate-100 shadow-md p-5 flex flex-col justify-between relative overflow-hidden group hover:scale-[1.02] transition-transform">
            <div className="flex justify-between items-start">
              <span className="p-2 bg-sky-50 rounded-xl text-sky-600"><QrCode size={20} /></span>
              <span className="preview-badge bg-rose-50 text-rose-600 font-bold tracking-wider text-[10px] uppercase px-2 py-0.5 rounded-full flex items-center gap-1">
                <ShieldAlert size={10} /> Emergency
              </span>
            </div>
            <div>
              <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">Profile Active</p>
              <h4 className="font-bold text-sm text-[#144644]">Digital Medical Profile</h4>
            </div>
            <div className="preview-glow absolute -bottom-6 -right-6 w-24 h-24 bg-gradient-to-tr from-sky-100 to-transparent rounded-full blur-xl pointer-events-none"></div>
          </div>
        </div>
      </Reveal>

      <Reveal className="px-6 py-12 border-t border-slate-100 max-w-3xl mx-auto">
        <p className="text-xs tracking-widest text-slate-400 font-bold uppercase mb-4">
          THE PROBLEM
        </p>
        <p className="text-base md:text-lg text-slate-600 leading-relaxed font-normal">
          Every unexpected campus clinic visit presents the same roadblocks: lost paper documentation,
          repeated medical validation, and fragmented diagnostic continuity. During an unexpected medical emergency,
          unnecessary administrative friction directly impacts the speed of critical patient care.
        </p>
      </Reveal>

      <Reveal className="px-6 py-14 border-t border-slate-100 max-w-4xl mx-auto">
        <p className="text-xs tracking-widest text-slate-400 font-bold uppercase mb-8">
          HOW IT WORKS
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Reveal delay={0} className="space-y-2">
            <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 font-bold text-sm flex items-center justify-center border border-sky-100">1</div>
            <h4 className="font-bold text-base text-[#144644]">Sign Up</h4>
            <p className="text-sm text-slate-500 leading-relaxed">
              Create your encrypted profile with your official student parameters securely linked.
            </p>
          </Reveal>
          <Reveal delay={100} className="space-y-2">
            <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 font-bold text-sm flex items-center justify-center border border-sky-100">2</div>
            <h4 className="font-bold text-base text-[#144644]">Build Your Profile</h4>
            <p className="text-sm text-slate-500 leading-relaxed">
              Consolidate explicit medical indices, key allergies, conditions, and direct points of contact once.
            </p>
          </Reveal>
          <Reveal delay={200} className="space-y-2">
            <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 font-bold text-sm flex items-center justify-center border border-sky-100">3</div>
            <h4 className="font-bold text-base text-[#144644]">Scan at the Clinic</h4>
            <p className="text-sm text-slate-500 leading-relaxed">
              Authorized clinical personnel get instantaneous access to your vital status dashboard instantly.
            </p>
          </Reveal>
        </div>
      </Reveal>

      <section className="grid grid-cols-1 md:grid-cols-3 px-6 py-14 max-w-4xl mx-auto gap-6 bg-white">
        <Reveal delay={0} className="w-full border border-slate-200 rounded-xl overflow-hidden hover:border-slate-400 hover:-translate-y-1 hover:shadow-md transition-all">
          <div className="p-5 flex items-center gap-3 border-b border-slate-100 bg-[#144644] ">
            <Shield size={20} className="text-slate-400" />
            <p className="font-bold text-white text-base">Admin</p>
          </div>
          <div className="p-6">
            <ul className="space-y-3 text-sm text-slate-600 font-medium">
              <li className="flex items-center gap-2">➔ Accounts & Billing</li>
              <li className="flex items-center gap-2">➔ Department Management</li>
              <li className="flex items-center gap-2">➔ System Audit Logs</li>
              <li className="flex items-center gap-2">➔ Inventory & Pharmacy</li>
            </ul>
          </div>
        </Reveal>

        <Reveal delay={100} className="w-full border border-slate-200 rounded-xl overflow-hidden hover:border-slate-400 hover:-translate-y-1 hover:shadow-md transition-all">
          <div className="p-5 flex items-center gap-3 border-b border-slate-100 bg-sky-600">
            <Stethoscope size={20} className="text-slate-400" />
            <p className="font-bold text-white text-base">Doctor</p>
          </div>
          <div className="p-6">
            <ul className="space-y-3 text-sm text-slate-600 font-medium">
              <li className="flex items-center gap-2">➔ Real-time Smart Queue</li>
              <li className="flex items-center gap-2">➔ Patient Records & History</li>
              <li className="flex items-center  gap-2">➔ Prescription Management</li>
              <li className="flex items-center gap-2">➔ Lab Reports Review</li>
            </ul>
          </div>
        </Reveal>

        <Reveal delay={200} className="w-full border border-slate-200 rounded-xl overflow-hidden hover:border-slate-400 hover:-translate-y-1 hover:shadow-md transition-all">
          <div className="p-5 flex items-center gap-3 border-b border-slate-100 bg-rose-300">
            <User size={20} className="text-slate-400" />
            <p className="font-bold text-white text-base">Patient</p>
          </div>
          <div className="p-6">
            <ul className="space-y-3 text-sm text-slate-600 font-medium">
              <li className="flex items-center gap-2">➔ Digital Medical ID QR</li>
              <li className="flex items-center gap-2">➔ Online Appointment Booking</li>
              <li className="flex items-center gap-2">➔ Smart Medication Reminders</li>
              <li className="flex items-center gap-2">➔ Lab Reports Download</li>
            </ul>
          </div>
        </Reveal>
      </section>

      <Reveal className="px-6 py-14 border-t border-slate-100 max-w-4xl mx-auto">
        <p className="text-xs tracking-widest text-slate-400 font-bold uppercase mb-8">
          CORE UTILITY SUITE
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <Reveal delay={0} className="border border-slate-100 rounded-2xl p-6 bg-white hover:border-sky-200 hover:-translate-y-1 transition-all shadow-sm shadow-slate-100/30">
            <div className="p-2.5 bg-sky-50 text-sky-600 rounded-xl w-fit mb-4"><QrCode size={20} /></div>
            <h4 className="font-bold text-base text-[#144644] mb-1">Digital Medical ID</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Leverages your primary student token code directly at point-of-care. Clean execution without physical card overhead.
            </p>
          </Reveal>
          <Reveal delay={100} className="border border-slate-100 rounded-2xl p-6 bg-white hover:border-sky-200 hover:-translate-y-1 transition-all shadow-sm shadow-slate-100/30">
            <div className="p-2.5 bg-rose-50 text-rose-600 rounded-xl w-fit mb-4"><ShieldAlert size={20} /></div>
            <h4 className="font-bold text-base text-[#144644] mb-1">Emergency Mode</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              One-click baseline deployment renders instantaneous response tracking data if a student becomes incapacitated.
            </p>
          </Reveal>
          <Reveal delay={200} className="border border-slate-100 rounded-2xl p-6 bg-white hover:border-sky-200 hover:-translate-y-1 transition-all shadow-sm shadow-slate-100/30">
            <div className="p-2.5 bg-teal-50 text-[#2f7b6e] rounded-xl w-fit mb-4"><Layers size={20} /></div>
            <h4 className="font-bold text-base text-[#144644] mb-1">Health Timeline</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Aggregates sequential historic diagnostic consultations, vaccines, and laboratory results automatically.
            </p>
          </Reveal>
        </div>
      </Reveal>

      <Reveal className="px-6 py-8 border-t border-slate-100 max-w-4xl mx-auto">
        <div className="bg-slate-50 rounded-xl px-5 py-4 flex items-center gap-3 border border-slate-100">
          <ShieldCheck className="text-emerald-600 flex-shrink-0" size={18} />
          <p className="text-xs text-slate-500 font-medium">
            Data Architecture Integrity: Individual records are securely isolated and encrypted. System accessibility layer endpoints require absolute clinic staff authorization protocols.
          </p>
        </div>
      </Reveal>

      <Reveal className="px-6 py-10 border-t border-slate-100 max-w-4xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h4 className="font-bold text-lg text-[#144644] tracking-tight">Ready to transition your records?</h4>
          <p className="text-xs text-slate-400">Initialize your digital deployment template setup completely free.</p>
        </div>
        <button className="bg-[#144644] text-white font-semibold px-6 py-3 rounded-xl text-xs uppercase tracking-wider hover:bg-[#1f5d59] hover:-translate-y-0.5 active:translate-y-0 transition-all text-center">
          Sign up free
        </button>
      </Reveal>

      <footer className="px-6 py-8 border-t border-slate-100 max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
        <p className="font-medium">Pulse ID • Innovation League 2026 • Digital Inclusion Track</p>
        <div className="flex gap-4 font-semibold text-slate-500">
          <a href="#github" className="hover:text-[#144644] transition-colors">GitHub</a>
          <a href="#contact" className="hover:text-[#144644] transition-colors">Contact Support</a>
        </div>
      </footer>

    </div>
  );
}

export default LandingPage;