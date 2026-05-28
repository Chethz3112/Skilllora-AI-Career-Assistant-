import React, { useState } from 'react';
import { useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import ResumeAnalyzer from './pages/ResumeAnalyzer';
import CareerRoadmap from './pages/CareerRoadmap';
import MockInterview from './pages/MockInterview';
import JobRecommend from './pages/JobRecommend';
import LinkedInGen from './pages/LinkedInGen';
import GitHubAnalyzer from './pages/GitHubAnalyzer';
import Settings from './pages/Settings';

// Icons
import { 
  Briefcase, FileText, Target, Mic, GitBranch, 
  Settings as SettingsIcon, LogOut, Sparkles, Menu, X, LayoutDashboard,
  ShieldCheck, HelpCircle, Award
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

export default function App() {
  const { user, logout } = useAuth();
  
  const [isAuthSignUp, setIsAuthSignUp] = useState(false);
  const [activePage, setActivePage] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // If user is not authenticated, show Auth views
  if (!user) {
    return isAuthSignUp ? (
      <Signup onToggleAuth={() => setIsAuthSignUp(false)} />
    ) : (
      <Login onToggleAuth={() => setIsAuthSignUp(true)} />
    );
  }

  // Sidebar link definition
  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'resume', label: 'Resume & ATS', icon: FileText },
    { id: 'roadmap', label: 'AI Roadmap', icon: GitBranch },
    { id: 'interview', label: 'Mock Interview', icon: Mic },
    { id: 'jobs', label: 'Job Recommendation', icon: Briefcase },
    { id: 'linkedin', label: 'LinkedIn Generator', icon: Linkedin },
    { id: 'github', label: 'GitHub Analyzer', icon: Github },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
  ];

  return (
    <div className="min-h-screen bg-dark-900 flex text-slate-100 font-sans antialiased overflow-x-hidden relative">
      {/* Background radial glowing gradients */}
      <div className="glow-blur -top-40 -left-40"></div>
      <div className="glow-blur top-1/2 left-1/3 opacity-30"></div>
      
      {/* ── SIDEBAR (DESKTOP) ─────────────────────────────────────────── */}
      <aside className="hidden lg:flex w-72 shrink-0 flex-col justify-between border-r border-slate-800/80 bg-dark-800/40 backdrop-blur-lg p-6 min-h-screen z-20">
        <div className="space-y-8">
          {/* Brand header */}
          <div className="flex items-center gap-3 px-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-brand-600 to-brand-purple flex items-center justify-center shadow-lg shadow-brand-500/20">
              <Sparkles size={20} className="text-white" />
            </div>
            <div>
              <span className="font-extrabold font-outfit text-xl tracking-wide text-gradient leading-none block">Skillora AI</span>
              <span className="text-[9px] uppercase tracking-widest text-slate-500 font-bold block mt-1">Career Assistant</span>
            </div>
          </div>

          {/* Navigation link group */}
          <nav className="space-y-1.5">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActivePage(item.id)}
                  className={`w-full py-3 px-4 rounded-xl flex items-center gap-3 text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${isActive ? 'bg-brand-600 text-white shadow-lg shadow-brand-500/20 font-bold scale-[1.01]' : 'text-slate-400 hover:text-slate-200 hover:bg-dark-700/30'}`}
                >
                  <Icon size={16} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer profile card */}
        <div className="space-y-4 pt-6 border-t border-slate-800/80">
          <div className="flex items-center gap-3.5 px-1.5">
            <img 
              src={user.photoURL} 
              alt={user.displayName}
              className="w-10 h-10 rounded-xl border border-slate-700 shadow-md shrink-0" 
            />
            <div className="space-y-0.5 truncate">
              <h5 className="font-bold text-slate-200 text-xs font-outfit truncate">{user.displayName}</h5>
              <p className="text-[10px] text-slate-500 truncate">{user.email}</p>
            </div>
          </div>

          <button
            onClick={logout}
            className="w-full py-2.5 px-4 rounded-xl border border-slate-800/80 text-xs font-bold uppercase tracking-wider text-rose-400 hover:bg-rose-500/10 hover:border-rose-500/20 flex items-center justify-center gap-2 transition-all"
          >
            <LogOut size={14} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* ── SIDEBAR (MOBILE DRAWER) ───────────────────────────────────── */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          {/* Overlay mask */}
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)}></div>
          
          <aside className="relative w-72 max-w-xs bg-dark-800 border-r border-slate-800 p-6 flex flex-col justify-between h-full shadow-2xl">
            <button 
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-6 right-6 p-1.5 rounded-lg border border-slate-800 text-slate-400"
            >
              <X size={16} />
            </button>

            <div className="space-y-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-brand-600 to-brand-purple flex items-center justify-center">
                  <Sparkles size={20} className="text-white" />
                </div>
                <div>
                  <span className="font-extrabold font-outfit text-xl text-gradient">Skillora AI</span>
                  <span className="text-[9px] uppercase tracking-widest text-slate-500 block">Career Assistant</span>
                </div>
              </div>

              <nav className="space-y-1.5">
                {sidebarItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activePage === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => { setActivePage(item.id); setMobileMenuOpen(false); }}
                      className={`w-full py-3 px-4 rounded-xl flex items-center gap-3 text-xs font-semibold uppercase tracking-wider transition-all ${isActive ? 'bg-brand-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
                    >
                      <Icon size={16} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="space-y-4 pt-6 border-t border-slate-800">
              <div className="flex items-center gap-3 px-1">
                <img src={user.photoURL} alt={user.displayName} className="w-10 h-10 rounded-xl border border-slate-700 shadow" />
                <div className="truncate">
                  <h5 className="font-bold text-slate-200 text-xs font-outfit truncate">{user.displayName}</h5>
                  <p className="text-[10px] text-slate-500 truncate">{user.email}</p>
                </div>
              </div>
              <button
                onClick={logout}
                className="w-full py-2.5 rounded-xl border border-slate-800 text-xs font-bold text-rose-400 hover:bg-rose-500/10 flex items-center justify-center gap-2"
              >
                <LogOut size={14} />
                <span>Sign Out</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* ── MAIN CONTENT CONTAINER ────────────────────────────────────── */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar navigation panel */}
        <header className="h-16 shrink-0 border-b border-slate-800/80 bg-dark-800/20 backdrop-blur-md px-6 flex justify-between items-center z-10 relative">
          <button 
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-2 rounded-xl border border-slate-800 text-slate-400"
          >
            <Menu size={18} />
          </button>
          
          <div className="hidden lg:flex items-center gap-1.5 text-xs text-slate-400">
            <span>Engineering Placements Prep</span>
            <span>/</span>
            <span className="text-slate-200 font-semibold capitalize">{activePage.replace('-', ' ')}</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-bold uppercase tracking-wider">
              <ShieldCheck size={12} />
              <span>Sandbox Secure</span>
            </div>
            <span className="text-[10px] uppercase font-extrabold tracking-widest text-slate-500 border border-slate-800 px-3 py-1 rounded-full">
              🇮🇳 Indian Freshers Program
            </span>
          </div>
        </header>

        {/* Dynamic page container */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 max-w-6xl w-full mx-auto relative z-10">
          {activePage === 'dashboard' && <Dashboard onNavigate={(page) => setActivePage(page)} />}
          {activePage === 'resume' && <ResumeAnalyzer />}
          {activePage === 'roadmap' && <CareerRoadmap />}
          {activePage === 'interview' && <MockInterview />}
          {activePage === 'jobs' && <JobRecommend />}
          {activePage === 'linkedin' && <LinkedInGen />}
          {activePage === 'github' && <GitHubAnalyzer />}
          {activePage === 'settings' && <Settings />}
        </main>
      </div>
    </div>
  );
}
