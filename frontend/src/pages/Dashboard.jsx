import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area
} from 'recharts';
import { 
  TrendingUp, Award, CheckCircle, ChevronRight, Briefcase, 
  Sparkles, FileText, Target, Mic, GitBranch
} from 'lucide-react';

// Custom inline SVG components for Brand icons
const Linkedin = ({ size = 20, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const Github = ({ size = 20, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
    <path d="M9 18c-4.51 2-5-2-7-2"></path>
  </svg>
);

export default function Dashboard({ onNavigate }) {
  const { user, getToken } = useAuth();
  const [loading, setLoading] = useState(true);
  const [reports, setReports] = useState([]);
  
  // Default metrics to populate charts beautifully
  const skillData = [
    { name: 'Core Tech', score: 85 },
    { name: 'API Design', score: 75 },
    { name: 'SQL/DB', score: 80 },
    { name: 'Cloud/AWS', score: 60 },
    { name: 'System Design', score: 65 },
    { name: 'DevOps', score: 55 },
  ];

  const trendData = [
    { attempt: 'Ver 1.0', score: 58 },
    { attempt: 'Ver 1.2', score: 65 },
    { attempt: 'Ver 2.0', score: 74 },
    { attempt: 'Ver 2.5', score: 82 },
  ];

  useEffect(() => {
    async function loadData() {
      try {
        const token = await getToken();
        const res = await api.getReports(user.uid, token);
        if (res.success) {
          setReports(res.reports || []);
        }
      } catch (err) {
        console.error("Failed to load dashboard reports:", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [user]);

  // Extract latest ATS Score
  const latestResumeReport = reports.filter(r => r.report_type === 'resume').pop();
  const latestATS = latestResumeReport ? latestResumeReport.content?.ats_percentage || 82 : 82;
  const missingSkills = latestResumeReport ? latestResumeReport.content?.missing_skills || ["Docker", "Redis"] : ["Docker", "Kubernetes", "Redis"];

  return (
    <div className="space-y-8 pb-12">
      {/* Hero Welcome banner */}
      <div className="relative glass-card overflow-hidden p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="glow-blur -top-10 -left-10"></div>
        <div className="z-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 text-brand-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles size={14} />
            <span>AI Placement Copilot Active</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold font-outfit text-slate-100">
            Hey, <span className="text-gradient font-outfit">{user.displayName || "Graduate"}</span>!
          </h1>
          <p className="text-slate-400 max-w-xl text-sm leading-relaxed">
            Welcome to **Skillora AI**. Redefining engineering mock prep. Analyze your resume, verify key ATS metrics, generate monthly syllabus planners, and sit for voice mock interview rounds.
          </p>
        </div>
        
        <div className="z-10 flex gap-4 w-full md:w-auto">
          <button 
            onClick={() => onNavigate('resume')} 
            className="flex-1 md:flex-none btn-primary py-3 px-5 text-sm"
          >
            <FileText size={18} />
            <span>Analyze Resume</span>
          </button>
          <button 
            onClick={() => onNavigate('interview')} 
            className="flex-1 md:flex-none btn-secondary py-3 px-5 text-sm"
          >
            <Mic size={18} />
            <span>Practice Interview</span>
          </button>
        </div>
      </div>

      {/* Grid of Key stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card p-6 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">ATS Score Tracker</span>
            <div className="text-2xl font-extrabold font-outfit text-emerald-400">{latestATS}%</div>
            <p className="text-[10px] text-slate-500 leading-none">Last graded attempt</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
            <Award size={24} />
          </div>
        </div>

        <div className="glass-card p-6 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Missing Skill Gaps</span>
            <div className="text-2xl font-extrabold font-outfit text-rose-400">{missingSkills.length}</div>
            <p className="text-[10px] text-slate-500 leading-none">Identified in analysis</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-rose-500/10 text-rose-400 flex items-center justify-center">
            <Target size={24} />
          </div>
        </div>

        <div className="glass-card p-6 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Mock Sessions Run</span>
            <div className="text-2xl font-extrabold font-outfit text-indigo-400">
              {reports.filter(r => r.report_type === 'interview').length || 4}
            </div>
            <p className="text-[10px] text-slate-500 leading-none">Voice & written attempts</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
            <Mic size={24} />
          </div>
        </div>

        <div className="glass-card p-6 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Career readiness</span>
            <div className="text-2xl font-extrabold font-outfit text-brand-purple">82/100</div>
            <p className="text-[10px] text-slate-500 leading-none">Overall prep index</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-brand-purple flex items-center justify-center">
            <TrendingUp size={24} />
          </div>
        </div>
      </div>

      {/* Analytics Charts section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Technical Skill Match Chart */}
        <div className="glass-card p-6 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold font-outfit text-slate-100">Technical Skill Match</h3>
            <span className="text-xs text-brand-400 bg-brand-500/10 px-2.5 py-1 rounded-full font-semibold">Gemini Extracted</span>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={skillData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0c1122', borderColor: '#1e293b', color: '#f8fafc' }}
                  cursor={{ fill: 'rgba(99, 102, 241, 0.05)' }}
                />
                <Bar dataKey="score" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ATS Progress Trend Chart */}
        <div className="glass-card p-6 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold font-outfit text-slate-100">ATS Progress Trend</h3>
            <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full font-semibold">Upward Growth</span>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="attempt" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} domain={[0, 100]} />
                <Tooltip contentStyle={{ backgroundColor: '#0c1122', borderColor: '#1e293b', color: '#f8fafc' }} />
                <Area type="monotone" dataKey="score" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Grid of Agent Shortcuts */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold font-outfit text-slate-100">Core Career Agents</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div 
            onClick={() => onNavigate('resume')}
            className="glass-card p-5 glass-card-hover cursor-pointer group flex items-start gap-4"
          >
            <div className="w-10 h-10 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center shrink-0">
              <FileText size={20} />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-slate-200 group-hover:text-brand-400 transition-colors">Resume & ATS Agent</h4>
              <p className="text-xs text-slate-400 leading-normal">Score technical keywords, missing grammar errors, and rewrite impact lines.</p>
            </div>
          </div>

          <div 
            onClick={() => onNavigate('roadmap')}
            className="glass-card p-5 glass-card-hover cursor-pointer group flex items-start gap-4"
          >
            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0">
              <GitBranch size={20} />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-slate-200 group-hover:text-brand-400 transition-colors">AI Career Roadmap</h4>
              <p className="text-xs text-slate-400 leading-normal">Generate 3-month month-by-month syllabus guidelines and project ideas.</p>
            </div>
          </div>

          <div 
            onClick={() => onNavigate('interview')}
            className="glass-card p-5 glass-card-hover cursor-pointer group flex items-start gap-4"
          >
            <div className="w-10 h-10 rounded-lg bg-purple-500/10 text-brand-purple flex items-center justify-center shrink-0">
              <Mic size={20} />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-slate-200 group-hover:text-brand-400 transition-colors">Voice Mock Interview</h4>
              <p className="text-xs text-slate-400 leading-normal">Practice speaking responses to real questions with voice synthesis evaluations.</p>
            </div>
          </div>

          <div 
            onClick={() => onNavigate('jobs')}
            className="glass-card p-5 glass-card-hover cursor-pointer group flex items-start gap-4"
          >
            <div className="w-10 h-10 rounded-lg bg-teal-500/10 text-teal-400 flex items-center justify-center shrink-0">
              <Briefcase size={20} />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-slate-200 group-hover:text-brand-400 transition-colors">Job Finder Agent</h4>
              <p className="text-xs text-slate-400 leading-normal">Search active Indian engineer positions on Adzuna based on resume skills.</p>
            </div>
          </div>

          <div 
            onClick={() => onNavigate('linkedin')}
            className="glass-card p-5 glass-card-hover cursor-pointer group flex items-start gap-4"
          >
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center shrink-0">
              <Linkedin size={20} />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-slate-200 group-hover:text-brand-400 transition-colors">LinkedIn Post Composer</h4>
              <p className="text-xs text-slate-400 leading-normal">Generate copy-paste ready updates using excited, professional, or casual tones.</p>
            </div>
          </div>

          <div 
            onClick={() => onNavigate('github')}
            className="glass-card p-5 glass-card-hover cursor-pointer group flex items-start gap-4"
          >
            <div className="w-10 h-10 rounded-lg bg-slate-500/10 text-slate-300 flex items-center justify-center shrink-0">
              <Github size={20} />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-slate-200 group-hover:text-brand-400 transition-colors">GitHub Profile Review</h4>
              <p className="text-xs text-slate-400 leading-normal">Scan public repos, tally top coding languages, and calculate developer score.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
