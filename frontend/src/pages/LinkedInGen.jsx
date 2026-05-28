import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { 
  Sparkles, Copy, Check, ShieldAlert, 
  RefreshCw, ClipboardCopy, Send
} from 'lucide-react';

// Custom inline SVG component for LinkedIn
const Linkedin = ({ size = 20, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

export default function LinkedInGen() {
  const { user, getToken } = useAuth();
  
  const [postType, setPostType] = useState('Project Launch');
  const [tone, setTone] = useState('Excited');
  const [details, setDetails] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [generatedPost, setGeneratedPost] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!details.trim()) {
      setError("Please add some project or internship details first.");
      return;
    }
    
    setLoading(true);
    setError('');
    setGeneratedPost('');
    setCopied(false);
    
    try {
      const token = await getToken();
      const res = await api.generateLinkedInPost(postType, details, tone, token);
      if (res.success) {
        setGeneratedPost(res.result);
      }
    } catch (err) {
      setError(err.message || "Failed to generate LinkedIn post.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!generatedPost) return;
    navigator.clipboard.writeText(generatedPost);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      <div className="page-header">
        <h2 className="text-3xl font-extrabold font-outfit text-gradient">LinkedIn Post Generator</h2>
        <p className="text-slate-400 text-sm">
          Optimize your personal brand. Generate copy-paste ready LinkedIn posts to broadcast internships, hackathons, or project releases.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Form controls */}
        <div className="lg:col-span-5">
          <div className="glass-card p-6 space-y-5">
            <h3 className="text-lg font-bold font-outfit text-slate-200 border-b border-slate-800 pb-3 flex items-center gap-2">
              <Linkedin size={18} className="text-brand-400" />
              <span>Composer Options</span>
            </h3>
            
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Announcement Type</label>
              <select 
                value={postType}
                onChange={(e) => setPostType(e.target.value)}
                className="w-full bg-dark-700/50 border border-slate-800 rounded-xl py-3 px-4 text-sm text-slate-200 focus:outline-none focus:border-brand-500 transition-colors"
              >
                <option>Project Launch</option>
                <option>Internship Offer</option>
                <option>Hackathon Win</option>
                <option>Placement / Job Joining</option>
                <option>Certification Completion</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Writing Tone</label>
              <select 
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                className="w-full bg-dark-700/50 border border-slate-800 rounded-xl py-3 px-4 text-sm text-slate-200 focus:outline-none focus:border-brand-500 transition-colors"
              >
                <option>Professional</option>
                <option>Casual</option>
                <option>Excited</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Post Details & Highlights</label>
              <textarea 
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="List technical frameworks used, problem statements solved, hackathon ranks, or key college milestones achieved..."
                className="w-full bg-dark-700/50 border border-slate-800 rounded-xl p-4 h-36 text-xs text-slate-200 focus:outline-none focus:border-brand-500 transition-colors resize-none leading-relaxed"
              ></textarea>
            </div>

            {error && (
              <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-300 text-xs flex items-center gap-2">
                <ShieldAlert size={16} />
                <span>{error}</span>
              </div>
            )}

            <button 
              onClick={handleGenerate}
              disabled={loading}
              className="w-full btn-primary py-3.5"
            >
              {loading ? (
                <>
                  <RefreshCw size={18} className="animate-spin" />
                  <span>AI Drafting Copy...</span>
                </>
              ) : (
                <>
                  <Send size={18} />
                  <span>Generate Brand Post</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Output results block */}
        <div className="lg:col-span-7">
          {!generatedPost ? (
            <div className="glass-card p-12 text-center flex flex-col items-center justify-center h-full min-h-[350px]">
              <div className="w-16 h-16 bg-slate-800/50 text-slate-400 rounded-2xl flex items-center justify-center mb-4">
                <Linkedin size={32} />
              </div>
              <h4 className="text-lg font-bold font-outfit text-slate-200">No Post Drafted</h4>
              <p className="text-xs text-slate-500 max-w-sm mt-2 leading-relaxed">
                Add project specifics, hackathon positions, or internship targets on the left side, and tap generate to get high-engagement copywriting pieces with optimized tags and spacing.
              </p>
            </div>
          ) : (
            <div className="glass-card p-6 space-y-5 relative flex flex-col justify-between h-full min-h-[350px]">
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <h4 className="text-sm font-bold text-slate-200 font-outfit">Sleek LinkedIn Copy</h4>
                  <button 
                    onClick={handleCopy}
                    className={`py-1.5 px-3 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${copied ? 'bg-emerald-600 text-white' : 'bg-brand-500/10 border border-brand-500/20 text-brand-400 hover:bg-brand-500/20'}`}
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copied ? "Copied!" : "Copy Post"}</span>
                  </button>
                </div>
                
                <div className="text-xs text-slate-300 font-sans leading-relaxed whitespace-pre-wrap select-all font-normal">
                  {generatedPost}
                </div>
              </div>
              
              <div className="p-3 bg-brand-500/5 border border-brand-500/10 rounded-xl text-[10px] text-brand-400 text-center leading-normal">
                🚀 Copy the post, open LinkedIn, and launch your updates to accelerate your tech networking!
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
