import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Target, Fingerprint, Share2, TrendingUp, Check,
  LayoutDashboard, Zap, MessageSquare, User, Bell,
  Sparkles, ArrowUpRight
} from "lucide-react";

const LandingPage = () => {
  const navigate = useNavigate();

  const features = [
    { title: "AI Strategy", desc: "Generate data-backed content clusters and keyword maps in seconds.", icon: <Target /> },
    { title: "Content Ops", desc: "Streamline creation with AI that learns your brand's unique voice DNA.", icon: <Fingerprint /> },
    { title: "Multi-Channel", desc: "One click to optimize and schedule for every social platform.", icon: <Share2 /> },
    { title: "Real-time ROI", desc: "Track engagement and conversion metrics with predictive AI insights.", icon: <TrendingUp /> },
  ];

  const pricing = [
    { name: "Starter", price: "₹3,999", features: ["5 AI Campaigns/mo", "Basic Analytics", "Email Support", "1 User License"] },
    { name: "Pro", price: "₹10,499", popular: true, features: ["Unlimited Campaigns", "Predictive ROI Engine", "Priority Support", "5 User Licenses", "Custom Brand Voice"] },
    { name: "Enterprise", price: "Custom", features: ["Dedicated Account Manager", "API Access", "SSO & Security", "Unlimited Users", "Custom AI Models"] },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 overflow-x-hidden">
      {/* HERO */}
      <main className="max-w-7xl mx-auto px-6 pt-32 pb-16 grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
        <div>
          <div className="inline-block px-4 py-1.5 mb-4 rounded-full bg-blue-50 border border-blue-100">
            <span className="text-blue-600 text-[10px] font-black uppercase tracking-[0.2em]">
              Enterprise AI Marketing
            </span>
          </div>

          <h1 className="text-7xl font-black leading-[1.05] mb-6 tracking-tighter">
            Transform Your <br />
            <span className="text-blue-600">Marketing</span> <br />
            with AI
          </h1>

          <p className="text-lg text-slate-500 mb-8 max-w-lg font-medium">
            Aura is the B2B SaaS AI-powered Content Operations Platform designed
            to streamline your content workflows.
          </p>

          <div className="flex gap-5 flex-wrap">
            <button
              onClick={() => navigate("/auth")}
              className="bg-blue-600 text-white px-10 py-5 rounded-2xl font-bold text-lg shadow-2xl shadow-blue-200 hover:bg-blue-700 active:scale-95"
            >
              Get Started Free
            </button>
            <button className="border-2 border-slate-100 px-10 py-5 rounded-2xl font-bold text-lg text-slate-600 hover:bg-blue-50/30">
              See Features
            </button>
          </div>
        </div>

        {/* MOBILE DASHBOARD */}
        <div className="relative flex justify-center lg:justify-end lg:pr-12">
          <div className="w-80 h-160 bg-slate-900 rounded-[3.5rem] p-3 border-4 border-slate-800 shadow-[0_0_0_2px_#1e293b,0_25px_50px_-12px_rgba(0,0,0,0.5)]">
            <div className="bg-slate-50 h-full rounded-[2.8rem] overflow-hidden flex flex-col">
              <div className="bg-white px-6 pt-10 pb-4 flex justify-between items-center">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Welcome back</p>
                  <h2 className="text-lg font-black">Alex Rivera</h2>
                </div>
                <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center">
                  <Bell size={18} />
                </div>
              </div>

              <div className="p-5 flex-1 space-y-4 overflow-y-auto">
                <div className="bg-blue-600 rounded-3xl p-5 text-white">
                  <p className="text-[10px] uppercase font-black opacity-80">Efficiency Score</p>
                  <div className="flex items-center gap-3">
                    <span className="text-3xl font-black italic">98.4</span>
                    <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full flex items-center gap-1">
                      +4.2% <ArrowUpRight size={10} />
                    </span>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-2xl border">
                  <p className="text-[10px] font-bold uppercase text-slate-400 mb-2">
                    Active Campaigns
                  </p>
                  <div className="space-y-2 text-sm font-semibold">
                    <div className="flex justify-between">
                      <span>LinkedIn Ads</span>
                      <span className="text-green-600">+18%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Email Funnel</span>
                      <span className="text-blue-600">+11%</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-2xl text-center border">
                    <p className="text-[10px] uppercase text-slate-400 font-bold">Avg. CTR</p>
                    <p className="text-xl font-black text-blue-600">14.2%</p>
                  </div>
                  <div className="bg-white p-4 rounded-2xl text-center border">
                    <p className="text-[10px] uppercase text-slate-400 font-bold">AI Saved</p>
                    <p className="text-xl font-black text-indigo-600">24h</p>
                  </div>
                </div>
              </div>

              <div className="bg-white border-t px-8 py-5 flex justify-between items-center">
                <LayoutDashboard size={20} className="text-blue-600" />
                <Zap size={20} className="text-slate-300" />
                <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center -mt-8 text-white">
                  <Sparkles size={20} />
                </div>
                <MessageSquare size={20} className="text-slate-300" />
                <User size={20} className="text-slate-300" />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* TRUSTED BY */}
      <section className="bg-slate-50 py-20 border-y border-slate-100 text-center">
        <p className="text-slate-400 font-bold uppercase tracking-[0.3em] text-[10px] mb-12">
          Trusted by the world's most innovative teams
        </p>
        <div className="flex flex-wrap justify-center gap-16 text-2xl font-black text-slate-500 opacity-50">
          <span>FORBES</span>
          <span>TECHCRUNCH</span>
          <span>WIRED</span>
          <span>THE VERGE</span>
        </div>
      </section>

      {/* WORKFLOW */}
      <section className="max-w-7xl mx-auto px-6 py-32">
        <h2 className="text-5xl font-black tracking-tighter mb-20 italic">
          How Aura Transforms <br />
          <span className="text-blue-600">Your Workflow</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div key={i} className="rounded-[2.5rem] bg-white border p-8 text-center">
              <div className="text-blue-600 mb-6">
                {React.cloneElement(f.icon, { size: 80 })}
              </div>
              <h3 className="text-2xl font-black mb-3">{f.title}</h3>
              <p className="text-slate-500 text-sm font-semibold">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section className="bg-slate-900 py-32 text-white text-center">
        <h2 className="text-5xl font-black italic mb-20">
          Simple, Transparent <span className="text-blue-400">Pricing</span>
        </h2>

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
          {pricing.map((plan, i) => (
            <div key={i} className="bg-slate-800 border border-slate-700 p-8 rounded-[3rem] text-left">
              <p className="uppercase text-xs text-slate-400 font-bold">{plan.name}</p>
              <h3 className="text-5xl font-black italic mb-8">{plan.price}</h3>
              {plan.features.map((f, idx) => (
                <div key={idx} className="flex items-center gap-3 text-sm mb-3">
                  <Check className="w-4 h-4 text-blue-400" />
                  {f}
                </div>
              ))}
              <button
                onClick={() => navigate("/auth")}
                className="w-full mt-8 py-4 bg-blue-600 rounded-2xl font-black"
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between gap-8 text-sm text-slate-500">
          <p className="font-black text-slate-800">Aura © {new Date().getFullYear()}</p>
          <div className="flex gap-6 font-semibold">
            <span>Privacy Policy</span>
            <span>Terms</span>
            <span>Security</span>
            <span>Contact</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
