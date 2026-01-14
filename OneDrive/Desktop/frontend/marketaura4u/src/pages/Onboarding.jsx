import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { onboarding } from "../api";
import toast from 'react-hot-toast';

export function OnboardingPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    companyName: "",
    industry: "",
    uvp: "",
    targetAudience: "",
    brandTone: "Professional",
    platforms: []
  });

  const next = () => setStep(2);
  const back = () => setStep(1);

  const togglePlatform = (id) => {
    setForm(prev => ({
      ...prev,
      platforms: prev.platforms.includes(id) 
        ? prev.platforms.filter(p => p !== id) 
        : [...prev.platforms, id]
    }));
  };

  const submit = async () => {
    setLoading(true);
    try {
      // Map frontend state to the exact keys your backend 'req.body' expects
      const payload = {
        companyName: form.companyName,
        industry: form.industry,
        brandTone: form.brandTone, 
        uvp: form.uvp,
        targetAudience: form.targetAudience,
        platforms: form.platforms
      };

      const res = await onboarding(payload);
      
      // Use optional chaining to handle different response structures
      if (res.status === 200 || res.data?.success) {
        const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
        
        // Update local storage with the full user object returned by backend
        localStorage.setItem("user", JSON.stringify({ 
          ...storedUser, 
          ...res.data.user,
          onboardingCompleted: true 
        }));

        toast.success("Onboarding successful!");
        navigate("/dashboard");
      }
    } catch (err) {
      console.error("Submit error:", err);
      toast.error(err.response?.data?.message || "Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6 font-sans text-slate-900">
      <div className="w-full max-w-2xl bg-white rounded-lg shadow-xl overflow-hidden border border-slate-200">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center relative">
          <div className="text-center w-full">
            <h1 className="text-2xl font-bold text-slate-800">Welcome to Aura</h1>
            <p className="text-slate-500 text-sm mt-1">Set up your brand profile.</p>
          </div>
        </div>

        <div className="px-10 py-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-slate-600">Step {step} of 2</span>
          </div>
          <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 transition-all duration-500" style={{ width: `${(step / 2) * 100}%` }}></div>
          </div>
        </div>

        <div className="px-10 pb-10 min-h-87.5">
          {step === 1 ? (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-slate-800">1. Business Identity</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Company Name</label>
                  <input value={form.companyName} onChange={(e)=>setForm({...form, companyName: e.target.value})} className="w-full px-4 py-3 border border-slate-200 rounded-lg outline-none focus:border-blue-500" placeholder="Name" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Industry</label>
                  <input value={form.industry} onChange={(e)=>setForm({...form, industry: e.target.value})} className="w-full px-4 py-3 border border-slate-200 rounded-lg outline-none focus:border-blue-500" placeholder="Industry" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">UVP</label>
                  <input value={form.uvp} onChange={(e)=>setForm({...form, uvp: e.target.value})} className="w-full px-4 py-3 border border-slate-200 rounded-lg outline-none focus:border-blue-500" placeholder="Value Proposition" />
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-slate-800">2. Strategy & Voice</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Target Audience</label>
                  <input value={form.targetAudience} onChange={(e)=>setForm({...form, targetAudience: e.target.value})} className="w-full px-4 py-3 border border-slate-200 rounded-lg outline-none focus:border-blue-500" placeholder="Target Audience" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Brand Tone</label>
                  <div className="grid grid-cols-2 gap-3">
                    {["Professional", "Witty", "Urgent", "Visionary"].map(tone => (
                      <button key={tone} type="button" onClick={() => setForm({...form, brandTone: tone})} className={`p-3 rounded-lg border-2 font-bold transition-all text-sm ${form.brandTone === tone ? "border-blue-500 bg-blue-50 text-blue-600" : "border-slate-100 text-slate-500"}`}>
                        {tone}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Platforms</label>
                  <div className="flex flex-wrap gap-2">
                    {['twitter', 'linkedin', 'instagram', 'email', 'blog'].map(p => (
                      <button key={p} type="button" onClick={() => togglePlatform(p)} className={`px-4 py-2 rounded-full border text-xs font-bold capitalize transition-all ${form.platforms.includes(p) ? "bg-blue-600 text-white border-blue-600" : "bg-white text-slate-400 border-slate-200"}`}>
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="p-6 bg-slate-50 flex justify-between items-center border-t border-slate-100">
          <button type="button" onClick={back} disabled={step === 1} className={`px-6 py-2 font-bold text-slate-400 ${step === 1 ? 'invisible' : 'visible'}`}>← Back</button>
          <button type="button" onClick={step === 2 ? submit : next} disabled={loading || (step === 1 && !form.companyName)} className="bg-blue-500 text-white px-8 py-3 rounded-lg font-bold shadow-lg shadow-blue-200 active:scale-95 transition-all">
            {loading ? "Syncing..." : step === 2 ? "Complete Setup" : "Next →"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default OnboardingPage;