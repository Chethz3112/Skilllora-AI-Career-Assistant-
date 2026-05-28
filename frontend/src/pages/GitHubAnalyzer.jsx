import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { 
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { 
  GitFork, Star, Users, Folder, ShieldAlert, 
  RefreshCw, Sparkles, Award, Zap, Code
} from 'lucide-react';

// Custom inline SVG component for Github
const Github = ({ size = 20, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
    <path d="M9 18c-4.51 2-5-2-7-2"></path>
  </svg>
);

export default function GitHubAnalyzer() {
  const { getToken } = useAuth();
  
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const handleAnalyze = async () => {
    if (!username.trim()) {
      setError("Please input a valid GitHub username.");
      return;
    }
    
    setLoading(true);
    setError('');
    setResult(null);
    
    try {
      const token = await getToken();
      const res = await api.analyzeGitHub(username.trim(), token);
      if (res.success) {
        setResult(res.result);
      }
    } catch (err) {
      setError(err.message || "Failed running GitHub profile scan.");
    } finally {
      setLoading(false);
    }
  };

  // Pie chart colors
  const COLORS = ['#6366f1', '#8b5cf6', '#10b981', '#f59e0b', '#3b82f6'];

  return (
    <div className="space-y-8">
      <div className="page-header">
        <h2 className="text-3xl font-extrabold font-outfit text-gradient">GitHub Profile Analyzer</h2>
        <p className="text-slate-400 text-sm">
          Scan any public GitHub account to aggregate repository stars, forks, language distributions, and evaluate an automated Developer Score.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left input card */}
        <div className="lg:col-span-4">
          <div className="glass-card p-6 space-y-5">
            <h3 className="text-lg font-bold font-outfit text-slate-200 border-b border-slate-800 pb-3 flex items-center gap-2">
              <Github size={18} className="text-brand-400" />
              <span>Username Scan</span>
            </h3>
            
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">GitHub Username</label>
              <div className="relative">
                <Github size={18} className="absolute left-4 top-3.5 text-slate-500" />
                <input 
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g. torvalds"
                  className="w-full bg-dark-700/50 border border-slate-800 rounded-xl py-3 pl-12 pr-4 text-sm text-slate-200 focus:outline-none focus:border-brand-500 transition-colors"
                />
              </div>
            </div>

            {error && (
              <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-300 text-xs flex items-center gap-2">
                <ShieldAlert size={16} />
                <span>{error}</span>
              </div>
            )}

            <button 
              onClick={handleAnalyze}
              disabled={loading}
              className="w-full btn-primary py-3.5"
            >
              {loading ? (
                <>
                  <RefreshCw size={18} className="animate-spin" />
                  <span>Scanning Account...</span>
                </>
              ) : (
                <>
                  <Sparkles size={18} />
                  <span>Analyze Portfolio</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right dashboard report */}
        <div className="lg:col-span-8">
          {!result ? (
            <div className="glass-card p-12 text-center flex flex-col items-center justify-center h-full min-h-[350px]">
              <div className="w-16 h-16 bg-slate-800/50 text-slate-400 rounded-2xl flex items-center justify-center mb-4">
                <Github size={32} />
              </div>
              <h4 className="text-lg font-bold font-outfit text-slate-200">No Profile Scanned</h4>
              <p className="text-xs text-slate-500 max-w-sm mt-2 leading-relaxed">
                Add any public GitHub username on the left, and let the agent parse repositories, language weight indicators, and star ratings.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Account summary header card */}
              <div className="glass-card p-6 flex flex-col sm:flex-row items-center gap-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 filter blur-xl rounded-full"></div>
                
                <img 
                  src={result.avatar_url || "https://github.com/identicons/git.png"} 
                  alt={result.name}
                  className="w-20 h-20 rounded-2xl border-2 border-slate-800 shadow-xl shrink-0" 
                />
                
                <div className="space-y-2 text-center sm:text-left">
                  <h3 className="text-xl font-bold font-outfit text-slate-100">{result.name}</h3>
                  <p className="text-xs text-brand-400 font-semibold">@{result.username}</p>
                  <p className="text-xs text-slate-400 max-w-md leading-relaxed">{result.bio}</p>
                  
                  <div className="flex flex-wrap justify-center sm:justify-start gap-4 pt-1.5 text-slate-500">
                    <div className="flex items-center gap-1 text-[11px]">
                      <Folder size={14} />
                      <span>{result.public_repos} Repos</span>
                    </div>
                    <div className="flex items-center gap-1 text-[11px]">
                      <Star size={14} className="text-amber-500" />
                      <span>{result.total_stars} Stars</span>
                    </div>
                    <div className="flex items-center gap-1 text-[11px]">
                      <GitFork size={14} className="text-indigo-400" />
                      <span>{result.total_forks} Forks</span>
                    </div>
                    <div className="flex items-center gap-1 text-[11px]">
                      <Users size={14} />
                      <span>{result.followers} Followers</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Languages donut + Score grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Language donut */}
                <div className="glass-card p-6 space-y-4">
                  <h4 className="text-sm font-bold font-outfit text-slate-200 border-b border-slate-800 pb-2">Language Frequencies</h4>
                  <div className="h-48 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={result.languages.map(l => ({ name: l.language, value: l.percentage }))}
                          cx="50%"
                          cy="50%"
                          innerRadius={50}
                          outerRadius={70}
                          paddingAngle={3}
                          dataKey="value"
                        >
                          {result.languages.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip contentStyle={{ backgroundColor: '#0c1122', borderColor: '#1e293b', color: '#f8fafc' }} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-2 justify-center pt-2">
                    {result.languages.map((l, index) => (
                      <div key={index} className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-400">
                        <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                        <span>{l.language}: {l.percentage}%</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Dev Score gauge */}
                <div className="glass-card p-6 space-y-4 flex flex-col justify-between">
                  <div>
                    <h4 className="text-sm font-bold font-outfit text-slate-200 border-b border-slate-800 pb-2">Overall Developer Score</h4>
                    <p className="text-[10px] text-slate-500 leading-normal pt-1.5">
                      Score is automatically computed based on stars counts, followers, gists details, and language distributions.
                    </p>
                  </div>
                  
                  <div className="text-center py-4 relative flex flex-col items-center justify-center">
                    <div className="relative inline-flex items-center justify-center w-28 h-28 rounded-full border-4 border-slate-800 bg-dark-700/20">
                      <Zap size={22} className="absolute -top-1.5 text-yellow-400" />
                      <span className="text-3xl font-black text-brand-purple font-outfit">{result.dev_score}</span>
                    </div>
                    <span className="text-[10px] uppercase font-extrabold tracking-widest text-slate-400 mt-3 block">
                      Placement Grade: {result.dev_score > 80 ? 'Tier A (Elite)' : 'Tier B (Solid)'}
                    </span>
                  </div>
                </div>
              </div>

              {/* AI profile tips */}
              <div className="glass-card p-6 space-y-4">
                <h4 className="text-md font-bold font-outfit text-slate-200 border-b border-slate-800 pb-2 flex items-center gap-2">
                  <Award size={18} className="text-indigo-400 animate-pulse" />
                  <span>Gemini Profile Recommendations</span>
                </h4>
                
                <div className="space-y-3 pt-1">
                  {result.suggestions.map((s, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3.5 bg-dark-700/20 border border-slate-800 rounded-xl text-xs text-slate-300 leading-relaxed font-sans font-normal">
                      <Code size={16} className="text-indigo-400 shrink-0 mt-0.5" />
                      <span>{s}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
