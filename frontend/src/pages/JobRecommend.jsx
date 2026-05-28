import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { 
  Briefcase, MapPin, DollarSign, ExternalLink, Sparkles, 
  Search, ShieldAlert, RefreshCw, Layers
} from 'lucide-react';

export default function JobRecommend() {
  const { user, getToken } = useAuth();
  
  const [skillsText, setSkillsText] = useState('React, Node.js, JavaScript, SQL');
  const [location, setLocation] = useState('India');
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    // Automatically load jobs on mount based on standard skills
    handleSearch();
  }, []);

  const handleSearch = async () => {
    setLoading(true);
    setError('');
    
    // Split skills string
    const skillsList = skillsText.split(',').map(s => s.trim()).filter(Boolean);
    
    try {
      const token = await getToken();
      const res = await api.recommendJobs(skillsList, location, token);
      if (res.success) {
        setJobs(res.jobs || []);
      }
    } catch (err) {
      setError(err.message || "Failed to fetch job recommendations.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="page-header">
        <h2 className="text-3xl font-extrabold font-outfit text-gradient">Real Job Recommendation System</h2>
        <p className="text-slate-400 text-sm">
          Map your technical resume skills to real-time software engineering vacancies in Zomato, Razorpay, CRED, and more.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Search criteria */}
        <div className="lg:col-span-4">
          <div className="glass-card p-6 space-y-5">
            <h3 className="text-lg font-bold font-outfit text-slate-200 border-b border-slate-800 pb-3 flex items-center gap-2">
              <Briefcase size={18} className="text-brand-400" />
              <span>Search Filters</span>
            </h3>
            
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Candidate Skills</label>
              <input 
                type="text"
                value={skillsText}
                onChange={(e) => setSkillsText(e.target.value)}
                placeholder="React, Node.js, SQL"
                className="w-full bg-dark-700/50 border border-slate-800 rounded-xl py-3 px-4 text-sm text-slate-200 focus:outline-none focus:border-brand-500 transition-colors"
              />
              <span className="text-[10px] text-slate-500 leading-none">Comma-separated skills checklist</span>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Location</label>
              <input 
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="India / Bengaluru"
                className="w-full bg-dark-700/50 border border-slate-800 rounded-xl py-3 px-4 text-sm text-slate-200 focus:outline-none focus:border-brand-500 transition-colors"
              />
            </div>

            {error && (
              <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-300 text-xs flex items-center gap-2">
                <ShieldAlert size={16} />
                <span>{error}</span>
              </div>
            )}

            <button 
              onClick={handleSearch}
              disabled={loading}
              className="w-full btn-primary py-3.5"
            >
              {loading ? (
                <>
                  <RefreshCw size={18} className="animate-spin" />
                  <span>AI Matching Jobs...</span>
                </>
              ) : (
                <>
                  <Search size={18} />
                  <span>Search Openings</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Active vacancy listings */}
        <div className="lg:col-span-8 space-y-6">
          {jobs.length === 0 ? (
            <div className="glass-card p-12 text-center flex flex-col items-center justify-center min-h-[350px]">
              <div className="w-16 h-16 bg-slate-800/50 text-slate-400 rounded-2xl flex items-center justify-center mb-4">
                <Briefcase size={32} />
              </div>
              <h4 className="text-lg font-bold font-outfit text-slate-200">No Jobs Found</h4>
              <p className="text-xs text-slate-500 max-w-sm mt-2 leading-relaxed">
                Click search to fetch active software engineer listings in India.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {jobs.map((job, idx) => (
                <div key={idx} className="glass-card p-5 glass-card-hover flex flex-col justify-between gap-4 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-brand-500/5 filter blur-xl rounded-full"></div>
                  
                  <div className="space-y-2">
                    <span className="text-[9px] uppercase font-extrabold px-2 py-0.5 rounded bg-brand-500/10 text-brand-400 inline-block">
                      {job.company}
                    </span>
                    <h4 className="font-bold text-slate-200 leading-snug text-sm font-outfit line-clamp-1">{job.title}</h4>
                    
                    <div className="space-y-1 pt-1">
                      <div className="flex items-center gap-1.5 text-xs text-slate-400">
                        <MapPin size={14} className="text-slate-500" />
                        <span>{job.location}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-slate-400">
                        <DollarSign size={14} className="text-slate-500" />
                        <span className="text-emerald-400 font-semibold">{job.salary}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 pt-2">
                    <div className="flex flex-wrap gap-1">
                      {job.required_skills.map((skill, sIdx) => (
                        <span key={sIdx} className="text-[9px] px-2 py-0.5 bg-slate-800 text-slate-400 rounded">
                          {skill}
                        </span>
                      ))}
                    </div>

                    <a 
                      href={job.apply_link} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="w-full btn-secondary py-2 text-xs tracking-wider flex items-center justify-center gap-1 hover:border-indigo-500/40 hover:text-indigo-400"
                    >
                      <span>Apply on Platform</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
