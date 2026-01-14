import { generateContent } from '../api'; 
import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { 
  FileText, Calendar, Zap, BarChart3, 
  Upload, Search, Eye, Edit2, 
  Trash2, Globe, Cloud, TrendingUp, 
  Users, MessageSquare, DollarSign,
  LogOut, Instagram, Twitter, 
  AlertCircle, Copy, Activity, Layers
} from 'lucide-react';

// ============================================================
// 1. MERGED CONTENT HUB (Orchestrator + Asset Management)
// ============================================================
const ContentHub = () => {
  // --- STATE FROM ORCHESTRATOR ---
  const [isGenerating, setIsGenerating] = useState(false);
  const [userPrompt, setUserPrompt] = useState("");
  const [generatedContent, setGeneratedContent] = useState(null);
  const [imagee, setImagee] = useState("");
  const [editingId, setEditingId] = useState(null);

  // --- DATA FROM OLD CONTENT HUB ---
  const contentItems = [
    { title: 'Q3 Earnings Webinar', date: '2024-03-15', status: 'Processed', type: 'Video' },
    { title: 'AI in Marketing Report', date: '2024-03-10', status: 'Draft', type: 'Doc' },
    { title: 'Product Launch Transcript', date: '2024-03-08', status: 'Published', type: 'Transcript' },
  ];

  const channels = [
    { id: 'insta', name: 'Instagram', icon: <Instagram size={20} className="text-pink-600" /> },
    { id: 'twitter', name: 'Twitter', icon: <Twitter size={20} className="text-sky-500" /> },
    { id: 'blog', name: 'Blog Post', icon: <FileText size={20} className="text-blue-500" /> },
    { id: 'email', name: 'Email', icon: <MessageSquare size={20} className="text-orange-500" /> },
  ];

  // --- ORCHESTRATION LOGIC ---
  const handleOrchestrate = async () => {
    if (!userPrompt) return toast.error("Enter a topic!");
    
    setImagee("");
    setGeneratedContent(null);
    setIsGenerating(true);

    try {
      const res = await generateContent({ prompt: userPrompt });
      const jobData = res.data?.job?.generatedContent;
      
      if (!jobData) throw new Error("AI data missing");

      const cleanText = (val, type) => {
        if (!val) return "No content generated";
        if (type === "twitter") {
           if (Array.isArray(val)) return val[0]?.text || "No tweet text";
           if (typeof val === 'object') return val.text || JSON.stringify(val);
           return String(val);
        }
        if (type === "insta" && typeof val === "object") return val.caption || "No caption generated";
        if (type === "blog" && typeof val === "object") return `${val.title?.toUpperCase() || 'BLOG POST'}\n\n${val.description || ''}\n\n${val.content || val.body || ''}`;
        if (type === "email" && typeof val === "object") return `SUBJECT: ${val.subject || 'No Subject'}\n\n${val.body || ''}`;
        return String(val);
      };

      setGeneratedContent({
        blog: cleanText(jobData.blog, "blog"),
        twitter: cleanText(jobData.twitter, "twitter"),
        insta: cleanText(jobData.instagram, "insta"),
        email: cleanText(jobData.email, "email"),
      });

      // LOREMFLICKR IMAGE LOGIC
      const keyword = encodeURIComponent(userPrompt.split(' ')[0]);
      const timestamp = new Date().getTime();
      const directImageUrl = `https://loremflickr.com/1080/1080/${keyword}?random=${timestamp}`;
      setImagee(directImageUrl);

      toast.success("Content Generated!");
    } catch (err) {
      console.error("Error:", err);
      toast.error("Generation Failed.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleContentChange = (id, newText) => {
    setGeneratedContent(prev => ({ ...prev, [id]: newText }));
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-500 text-black">
      
      {/* --- SECTION A: CREATION (ORCHESTRATOR) --- */}
      <section>
        <div className="flex items-center gap-2 mb-6">
          <Zap className="text-yellow-500" size={24} />
          <h2 className="text-xl font-black text-slate-900 uppercase tracking-tighter">AI Content Studio</h2>
        </div>
        
        <div className="bg-white border flex flex-col md:flex-row gap-6 border-slate-100 rounded-3xl p-8 shadow-sm mb-8">
  {/* LEFT SIDE: INPUT & UPLOAD */}
  <div className="flex-1 flex flex-col gap-4">
    <textarea
      value={userPrompt}
      onChange={(e) => setUserPrompt(e.target.value)}
      placeholder="What do you want to create content about today? (e.g., 'Launch of our new eco-friendly sneakers')"
      className="w-full p-5 bg-slate-50 border border-slate-100 rounded-2xl text-sm min-h-[120px] outline-none focus:border-blue-500 transition-all resize-none"
    />
    
    {/* IMAGE UPLOAD AREA */}
    <div className="relative group cursor-pointer">
      <input 
        type="file" 
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
        // eslint-disable-next-line no-unused-vars
        onChange={(e) => toast.success("Image staged for custom build")}
        accept="image/*"
      />
      <div className="flex items-center justify-center gap-3 p-4 bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl group-hover:bg-blue-50 group-hover:border-blue-200 transition-all">
        <Cloud className="text-slate-400 group-hover:text-blue-500" size={20} />
        <span className="text-xs font-bold text-slate-500 group-hover:text-blue-600">
          Drop reference images here to guide the build
        </span>
      </div>
    </div>
  </div>

  {/* RIGHT SIDE: ACTION BUTTONS */}
  <div className="md:w-64 flex flex-col gap-3 justify-center">
    <button
      onClick={handleOrchestrate}
      disabled={isGenerating}
      className="w-full py-4 bg-blue-600 text-white rounded-2xl font-black text-sm active:scale-95 disabled:opacity-50 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-200"
    >
      {isGenerating ? (
        <span className="animate-pulse">Thinking...</span>
      ) : (
        <>
          <Zap size={18} /> AI Generation
        </>
      )}
    </button>

    <button
      onClick={() => toast.info("Custom Editor Opened")}
      disabled={isGenerating}
      className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-sm active:scale-95 disabled:opacity-50 transition-all flex items-center justify-center gap-2 shadow-lg shadow-slate-200"
    >
      <Edit2 size={18} /> Custom Build
    </button>
    
    <p className="text-[10px] text-slate-400 font-bold text-center uppercase tracking-widest mt-2">
      Choose your workflow
    </p>
  </div>
</div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {channels.map((ch) => (
            <div key={ch.id} className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm flex flex-col group hover:shadow-md transition-all">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-50 rounded-lg">{ch.icon}</div>
                  <h4 className="font-bold text-slate-900 text-sm">{ch.name}</h4>
                </div>
                <div className="flex gap-1">
                  <button onClick={() => setEditingId(editingId === ch.id ? null : ch.id)} className="p-2 text-slate-400 hover:text-blue-600 transition-all"><Edit2 size={14} /></button>
                  <button onClick={() => { navigator.clipboard.writeText(generatedContent?.[ch.id]); toast.success("Copied!"); }} className="p-2 text-slate-400 hover:text-blue-600 transition-all"><Copy size={14} /></button>
                </div>
              </div>

              {(ch.id === 'insta' || ch.id === 'twitter') && (imagee || isGenerating) && (
                <div className="mb-4 rounded-2xl overflow-hidden h-48 border border-slate-100 bg-slate-50 relative flex items-center justify-center">
                  {isGenerating || !imagee ? (
                    <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <img 
                      src={imagee} 
                      alt={ch.name} 
                      className="w-full h-full object-cover animate-in fade-in" 
                      onError={(e) => { e.target.style.display = 'none'; }} 
                    />
                  )}
                </div>
              )}

              <div className="flex-1 min-h-40 bg-slate-50 rounded-2xl p-5 border border-slate-100 relative overflow-y-auto">
                {isGenerating ? (
                    <div className="absolute inset-0 flex items-center justify-center bg-slate-50/80">
                      <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                    </div>
                ) : (
                  editingId === ch.id ? (
                    <textarea
                      value={generatedContent?.[ch.id] || ""}
                      onChange={(e) => handleContentChange(ch.id, e.target.value)}
                      className="w-full h-full bg-transparent text-xs text-slate-600 focus:outline-none resize-none font-medium"
                      autoFocus
                    />
                  ) : (
                    <div className="text-xs text-slate-600 leading-relaxed whitespace-pre-wrap font-medium">
                      {generatedContent?.[ch.id] || "Content ready to generate..."}
                    </div>
                  )
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- SECTION B: MANAGEMENT (OLD CONTENT HUB) --- */}
      <section className="pt-8 border-t border-slate-200">
        <div className="flex items-center gap-2 mb-6">
          <Layers className="text-blue-600" size={24} />
          <h2 className="text-xl font-black text-slate-900 uppercase tracking-tighter">Asset Library</h2>
        </div>

        <div className="bg-white border border-slate-100 rounded-3xl p-8 shadow-sm mb-8">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1 border-2 border-dashed border-slate-100 rounded-2xl p-8 flex flex-col items-center justify-center hover:bg-slate-50 transition-all cursor-pointer text-slate-400">
              <Cloud className="mb-4 text-blue-300" size={40} />
              <p className="text-sm font-semibold text-center">Drag files here to upload context</p>
            </div>
            <div className="md:w-64">
              <button className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 mb-3 hover:bg-slate-800 transition-all">
                <Upload size={18} /> Upload Source
              </button>
              <p className="text-[10px] text-slate-400 font-bold text-center uppercase">PDF, DOCX, MP4</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {contentItems.map((item, i) => (
            <div key={i} className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-blue-50 rounded-lg text-blue-600"><FileText size={20} /></div>
                <span className={`text-[10px] font-black px-2 py-1 rounded uppercase ${item.status === 'Published' ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-500'}`}>{item.status}</span>
              </div>
              <h4 className="font-bold text-slate-900 mb-1 truncate">{item.title}</h4>
              <p className="text-xs text-slate-400 mb-4">{item.date}</p>
              <div className="flex gap-4 pt-4 border-t border-slate-50">
                  <button className="text-xs font-bold text-slate-400 hover:text-blue-600 flex items-center gap-1"><Eye size={14}/> Preview</button>
                  <button className="text-xs font-bold text-slate-400 hover:text-red-600 flex items-center gap-1"><Trash2 size={14}/> Remove</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

// ============================================================
// 2. MERGED PERFORMANCE (Stats + Content Autopsy)
// ============================================================
const Performance = () => (
  <div className="space-y-8 animate-in fade-in duration-500 text-black">
    
    {/* --- SECTION 1: KEY METRICS --- */}
    <section>
        <div className="flex items-center gap-2 mb-6">
          <Activity className="text-emerald-500" size={24} />
          <h2 className="text-xl font-black text-slate-900 uppercase tracking-tighter">Live Performance</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {[
            { label: 'Conversion', val: '4.7%', change: '+0.8%', icon: <TrendingUp size={16}/> },
            { label: 'Reach', val: '1.2M', change: '+12%', icon: <Users size={16}/> },
            { label: 'Engagement', val: '78.5', change: '-2.1', icon: <MessageSquare size={16}/> },
            { label: 'ROI', val: '$1.8M', change: 'Neutral', icon: <DollarSign size={16}/> },
        ].map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <div className="flex items-center gap-2 mb-4 text-slate-400">{stat.icon} <span className="text-[10px] font-black uppercase tracking-widest">{stat.label}</span></div>
            <div className="flex items-end justify-between">
                <h4 className="text-2xl font-black text-slate-900">{stat.val}</h4>
                <span className={`text-[10px] font-bold px-2 py-1 rounded-md ${stat.change.includes('+') ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-500'}`}>{stat.change}</span>
            </div>
            </div>
        ))}
        </div>
        <div className="bg-white border border-slate-100 rounded-3xl p-8 shadow-sm">
        <h3 className="text-sm font-bold mb-6 text-slate-500 uppercase tracking-wide">Engagement Trend (7 Days)</h3>
        <div className="h-64 flex items-end justify-between gap-4">
            {[60, 80, 45, 90, 70, 85, 95].map((h, i) => (
                <div key={i} className="flex-1 bg-blue-500/5 rounded-t-xl relative group cursor-pointer hover:bg-blue-500/10 transition-all">
                <div style={{ height: `${h}%` }} className="absolute bottom-0 w-full bg-blue-600 rounded-t-xl group-hover:bg-blue-500 transition-all" />
                </div>
            ))}
        </div>
        </div>
    </section>

    {/* --- SECTION 2: AUTOPSY / DIAGNOSTICS (Refined) --- */}
    <section className="pt-8 border-t border-slate-200">
      <div className="flex items-center gap-2 mb-6">
          <Search className="text-purple-500" size={24} />
          <h2 className="text-xl font-black text-slate-900 uppercase tracking-tighter">AI Diagnostics & Root Cause</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Diagnostic Inputs */}
        <div className="lg:col-span-1 space-y-4">
            <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm">
                <h3 className="text-xs font-black uppercase text-slate-400 mb-3">Analyze Success</h3>
                <input type="text" placeholder="Paste successful content URL..." className="w-full p-3 bg-emerald-50/50 border border-emerald-100 rounded-xl text-xs mb-2 outline-none focus:border-emerald-500 text-emerald-700 placeholder-emerald-300" />
            </div>
            <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm">
                <h3 className="text-xs font-black uppercase text-slate-400 mb-3">Analyze Failure</h3>
                <input type="text" placeholder="Paste failed content URL..." className="w-full p-3 bg-red-50/50 border border-red-100 rounded-xl text-xs mb-4 outline-none focus:border-red-500 text-red-700 placeholder-red-300" />
                <button className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold text-xs hover:bg-blue-600 transition-all">Run Comparative Analysis</button>
            </div>
        </div>

        {/* Diagnostic Output Area */}
        <div className="lg:col-span-2">
            <div className="bg-white border border-slate-100 rounded-3xl p-8 shadow-sm h-full">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="font-bold text-slate-900">AI Diagnostic Report</h3>
                    <span className="bg-blue-100 text-blue-600 text-[10px] font-black px-2 py-1 rounded uppercase">Live</span>
                </div>
                
                <div className="space-y-4">
                    <div className="p-4 bg-slate-50 rounded-2xl flex gap-4 items-start">
                        <AlertCircle className="text-blue-500 shrink-0 mt-1" size={18} />
                        <div>
                            <h4 className="text-sm font-bold text-slate-900">Pattern Detected</h4>
                            <p className="text-xs text-slate-500 leading-relaxed mt-1">Your successful content consistently uses <span className="font-bold text-slate-700">"Hook-Question"</span> structures in the first 3 seconds of video, whereas failed content uses <span className="font-bold text-slate-700">"Brand-Intro"</span> structures.</p>
                        </div>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-2xl flex gap-4 items-start">
                        <Activity className="text-emerald-500 shrink-0 mt-1" size={18} />
                        <div>
                            <h4 className="text-sm font-bold text-slate-900">Recommendation</h4>
                            <p className="text-xs text-slate-500 leading-relaxed mt-1">Shift the tone of next week's campaign to be 20% more casual. The algorithm is currently favoring "Authentic/Raw" voice over "Corporate/Polished".</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  </div>
);

// ============================================================
// 3. CAMPAIGN COMPONENT (Unchanged)
// ============================================================
const Campaign = () => {
  const [duration, setDuration] = useState(14);
  const [selectedDay, setSelectedDay] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [campaigns, setCampaigns] = useState([
    { id: 1, name: "Summer Launch", status: "Active", progress: 65, reach: "12.4k", duration: "14 Days" },
    { id: 2, name: "Holiday Blitz", status: "Active", progress: 20, reach: "4.1k", duration: "7 Days" }
  ]);

  const addCampaign = () => {
    if (campaigns.length >= 3) {
      toast.error("Maximum 3 active campaigns allowed.");
      return;
    }
    setShowAddModal(true);
  };

  return (
    <div className="space-y-10 animate-in zoom-in-95 duration-500 text-black pb-20">
      
      {/* --- SECTION 1: ROADMAP PLANNER --- */}
      <section className="bg-white border border-slate-100 rounded-[40px] p-10 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-indigo-600" />
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
          <div>
            <h3 className="text-2xl font-black tracking-tighter text-slate-900 uppercase">Campaign Roadmap</h3>
            <p className="text-sm text-slate-500 font-medium">Strategic distribution: <span className="text-blue-600">2 Posts per Week</span> rule applied</p>
          </div>
          
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="flex-1 md:w-48">
              <label className="text-[10px] font-black uppercase text-slate-400 mb-1.5 block ml-1">Timeline Range</label>
              <input 
                type="range" min="2" max="30" value={duration} 
                onChange={(e) => setDuration(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between mt-1 px-1 text-[10px] font-bold text-slate-400">
                <span>2d</span>
                <span className="text-blue-600">{duration} Days</span>
                <span>30d</span>
              </div>
            </div>
            <button onClick={addCampaign} className="bg-slate-900 text-white p-4 rounded-2xl hover:bg-blue-600 transition-all shadow-xl active:scale-95">
              <Plus size={20} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
          {Array.from({ length: duration }).map((_, i) => {
            const isPostDay = (i % 7 === 1 || i % 7 === 4); // Logic for 2 posts per week
            return (
              <div 
                key={i} 
                onClick={() => setSelectedDay(i + 1)}
                className={`group relative min-h-[120px] rounded-[32px] p-5 transition-all cursor-pointer border-2
                  ${selectedDay === i + 1 
                    ? 'border-blue-600 bg-blue-50/40 shadow-inner' 
                    : 'border-slate-50 bg-slate-50/40 hover:border-slate-200 hover:bg-white hover:shadow-md'}`}
              >
                <div className="flex justify-between items-center mb-4">
                  <span className={`text-[10px] font-black tracking-widest ${selectedDay === i + 1 ? 'text-blue-600' : 'text-slate-400'}`}>
                    D{i + 1}
                  </span>
                  {isPostDay && <div className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />}
                </div>
                
                {isPostDay ? (
                  <div className="space-y-2">
                    <div className="flex gap-1.5">
                       <Instagram size={12} className="text-pink-500" />
                       <Twitter size={12} className="text-sky-400" />
                    </div>
                    <p className="text-[10px] font-bold text-slate-700 leading-tight">Multi-Channel Release</p>
                  </div>
                ) : (
                  <p className="text-[10px] font-bold text-slate-300 italic">Shadow Period</p>
                )}

                {/* Hover Quick Action */}
                <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                   <Edit2 size={12} className="text-slate-400 hover:text-blue-600" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* --- SECTION 2: CAMPAIGN DASHBOARD --- */}
      <section>
        <div className="flex items-center justify-between mb-6 px-4">
          <h3 className="text-lg font-black text-slate-900 uppercase tracking-tighter flex items-center gap-2">
            <Activity size={20} className="text-blue-600" /> Active Campaigns
          </h3>
          <span className="text-[10px] font-black text-slate-400 uppercase">{campaigns.length}/3 Slots Used</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {campaigns.map((camp) => (
            <div key={camp.id} className="bg-white border border-slate-100 rounded-[35px] p-8 shadow-sm group hover:border-blue-100 transition-all">
               <div className="flex justify-between items-start mb-6">
                  <div>
                    <h4 className="font-black text-slate-900 truncate">{camp.name}</h4>
                    <div className="flex items-center gap-2 mt-1">
                       <div className="w-2 h-2 rounded-full bg-emerald-500" />
                       <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{camp.status}</span>
                    </div>
                  </div>
                  <button className="text-slate-300 hover:text-red-500 transition-colors"><Trash2 size={16}/></button>
               </div>

               <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-400">
                    <span>Progress</span>
                    <span className="text-slate-900">{camp.progress}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-50 rounded-full overflow-hidden">
                    <div style={{ width: `${camp.progress}%` }} className="h-full bg-blue-600 rounded-full transition-all duration-1000" />
                  </div>
               </div>

               <div className="grid grid-cols-2 gap-4 border-t border-slate-50 pt-6">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Est. Reach</p>
                    <p className="text-sm font-black text-slate-900">{camp.reach}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Duration</p>
                    <p className="text-sm font-black text-slate-900">{camp.duration}</p>
                  </div>
               </div>
            </div>
          ))}
          
          {campaigns.length < 3 && (
            <button 
              onClick={addCampaign}
              className="border-2 border-dashed border-slate-100 rounded-[35px] flex flex-col items-center justify-center gap-3 min-h-[250px] text-slate-400 hover:border-blue-200 hover:bg-blue-50/30 transition-all"
            >
              <div className="p-4 bg-slate-50 rounded-2xl"><Plus size={24} /></div>
              <span className="text-xs font-black uppercase tracking-widest">Add New Campaign</span>
            </button>
          )}
        </div>
      </section>

      {/* --- ADD MODAL (CALENDERIFY STYLE) --- */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-6">
          <div className="bg-white w-full max-w-xl rounded-[40px] p-10 shadow-2xl animate-in fade-in zoom-in-95 duration-300">
            <div className="flex justify-between items-center mb-8">
               <h3 className="text-xl font-black uppercase tracking-tighter">Initiate New Campaign</h3>
               <button onClick={() => setShowAddModal(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors"><X size={20}/></button>
            </div>

            <div className="space-y-6">
               <div>
                  <label className="text-[10px] font-black uppercase text-slate-400 mb-2 block ml-1">Campaign Title</label>
                  <input type="text" placeholder="e.g. Brand Refresh 2024" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-blue-600 font-bold" />
               </div>

               <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-black uppercase text-slate-400 mb-2 block ml-1">Start Date</label>
                    <div className="flex items-center gap-3 p-4 bg-slate-50 border border-slate-100 rounded-2xl cursor-pointer hover:border-blue-600 transition-colors">
                       <Calendar size={16} className="text-blue-600" />
                       <span className="text-sm font-bold text-slate-600 italic">Use Calenderify...</span>
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase text-slate-400 mb-2 block ml-1">Optimization</label>
                    <select className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none font-bold text-sm">
                       <option>High Engagement</option>
                       <option>Maximum Reach</option>
                       <option>Link Clicks</option>
                    </select>
                  </div>
               </div>

               <div className="p-6 bg-blue-50 rounded-[30px] flex gap-4 items-center">
                  <div className="bg-white p-3 rounded-xl text-blue-600 shadow-sm"><Clock size={20}/></div>
                  <p className="text-xs font-bold text-blue-900 leading-tight">AI will auto-sync with your Calenderify schedules for peak performance times.</p>
               </div>

               <button className="w-full py-5 bg-blue-600 text-white rounded-3xl font-black uppercase tracking-widest shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all mt-4">
                 ⚡ Deploy Strategy
               </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================
// MAIN DASHBOARD SHELL
// ============================================================
const Dashboard = () => {
  // Default to the new combined Content Hub
  const [activeTab, setActiveTab] = useState('Content Hub');
  const user = JSON.parse(localStorage.getItem('user')) || { email: 'user@aura.ai' };
  const userName = user.email ? user.email.split('@')[0] : 'User';

  // Simplified Sidebar
  const sidebarLinks = [
    { name: 'Content Hub', icon: <FileText size={18} /> },
    { name: 'Campaign', icon: <Calendar size={18} /> },
    { name: 'Performance', icon: <BarChart3 size={18} /> },
  ];

  const renderActiveTab = () => {
    switch(activeTab) {
      case 'Content Hub': return <ContentHub />;
      case 'Campaign': return <Campaign />;
      case 'Performance': return <Performance />; // Now includes Autopsy
      default: return <ContentHub />;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#F9FBFC] font-sans text-slate-900">
      <aside className="w-64 bg-white border-r border-slate-100 flex flex-col fixed h-full z-20">
        <div className="p-6">
          <div className="flex items-center gap-2 text-blue-600 font-black text-2xl tracking-tighter mb-10 px-4 uppercase">marketaura4U</div>
          <nav className="space-y-1">
            {sidebarLinks.map((link) => (
              <button key={link.name} onClick={() => setActiveTab(link.name)} className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-bold transition-all ${activeTab === link.name ? 'bg-slate-900 text-white shadow-lg shadow-slate-200' : 'text-slate-500 hover:bg-slate-50'}`}>{link.icon} {link.name}</button>
            ))}
          </nav>
        </div>
        <div className="mt-auto p-4 border-t border-slate-50">
          <div className="p-4 bg-slate-50 rounded-3xl space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-black text-xs uppercase">{userName.substring(0, 2)}</div>
              <div className="overflow-hidden">
                <p className="text-sm font-black text-slate-900 truncate capitalize">{userName}</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase">Pro Member</p>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-2">
              <button onClick={() => { localStorage.clear(); window.location.href = '/auth'; }} className="flex items-center justify-center gap-2 p-2 bg-white border border-slate-100 rounded-xl text-red-500 hover:bg-red-50 transition-all font-bold"><LogOut size={14} /><span className="text-[10px] uppercase tracking-wider">Exit</span></button>
            </div>
          </div>
        </div>
      </aside>
      <main className="flex-1 ml-64 p-8">
        <header className="flex justify-between items-center mb-12">
          <h2 className="text-2xl font-black">{activeTab}</h2>
          <div className="text-sm font-bold text-slate-600 capitalize">Welcome back</div>
        </header>
        {renderActiveTab()}
      </main>
    </div>
  );
};

export default Dashboard;