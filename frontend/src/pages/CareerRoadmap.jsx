import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { 
  GitBranch, Sparkles, CheckSquare, Award, BookOpen, 
  Terminal, ShieldAlert, RefreshCw, Layers
} from 'lucide-react';

export default function CareerRoadmap() {
  const { user, getToken } = useAuth();
  
  const [goal, setGoal] = useState('AI Engineer');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [roadmap, setRoadmap] = useState('');

  const handleGenerate = async () => {
    setLoading(true);
    setError('');
    
    try {
      const token = await getToken();
      const res = await api.generateRoadmap(goal, token);
      
      if (res.success) {
        setRoadmap(res.result);
        
        // Save to user history database
        await api.saveReport(
          user.uid,
          'roadmap',
          `AI Career Roadmap: ${goal}`,
          {
            career_goal: goal,
            roadmap_markdown: res.result
          },
          token
        );
      }
    } catch (err) {
      setError(err.message || "Failed to generate career roadmap.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="page-header">
        <h2 className="text-3xl font-extrabold font-outfit text-gradient">AI Career Roadmap</h2>
        <p className="text-slate-400 text-sm">
          Select your target engineering path and let the AI compile a personalized 3-month month-by-month syllabus roadmap.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left selector */}
        <div className="lg:col-span-4">
          <div className="glass-card p-6 space-y-5">
            <h3 className="text-lg font-bold font-outfit text-slate-200 border-b border-slate-800 pb-3 flex items-center gap-2">
              <GitBranch size={18} className="text-brand-400" />
              <span>Career Selection</span>
            </h3>
            
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Target Career Path</label>
              <select 
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                className="w-full bg-dark-700/50 border border-slate-800 rounded-xl py-3 px-4 text-sm text-slate-200 focus:outline-none focus:border-brand-500 transition-colors"
              >
                <option>AI Engineer</option>
                <option>Full Stack Developer</option>
                <option>Data Scientist</option>
                <option>DevOps Engineer</option>
                <option>Cloud Infrastructure Engineer</option>
                <option>Product Manager (Associate)</option>
              </select>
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
                  <span>AI Agent Formulating...</span>
                </>
              ) : (
                <>
                  <Sparkles size={18} />
                  <span>Generate Roadmap Plan</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right timeline display */}
        <div className="lg:col-span-8">
          {!roadmap ? (
            <div className="glass-card p-12 text-center flex flex-col items-center justify-center h-full min-h-[350px]">
              <div className="w-16 h-16 bg-slate-800/50 text-slate-400 rounded-2xl flex items-center justify-center mb-4">
                <GitBranch size={32} />
              </div>
              <h4 className="text-lg font-bold font-outfit text-slate-200">No Roadmap Compiled</h4>
              <p className="text-xs text-slate-500 max-w-sm mt-2 leading-relaxed">
                Choose your career path on the left (e.g. AI Engineer, Full Stack, Data Scientist), and let Skillora compile a tailored monthly plan containing learning milestones, project specifications, and specific certifications.
              </p>
            </div>
          ) : (
            <div className="glass-card p-8 space-y-6 relative">
              <div className="absolute top-0 right-0 w-44 h-44 bg-brand-500/10 filter blur-3xl rounded-full"></div>
              
              <div className="flex justify-between items-center border-b border-slate-800 pb-4 z-10 relative">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase tracking-wider text-brand-400 font-extrabold">Skillora Custom Syllabus</span>
                  <h3 className="text-2xl font-extrabold font-outfit text-slate-200 flex items-center gap-2">
                    <Layers size={20} className="text-brand-purple" />
                    <span>Chronological Preparation Timeline</span>
                  </h3>
                </div>
              </div>
              
              <div className="prose prose-invert prose-sm max-w-none text-slate-300 whitespace-pre-wrap leading-relaxed font-sans text-xs pt-2 z-10 relative">
                {roadmap}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
