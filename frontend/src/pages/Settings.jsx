import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Settings as SettingsIcon, ShieldCheck, HelpCircle, Key, 
  Trash2, ShieldAlert, Check, RefreshCw
} from 'lucide-react';

export default function Settings() {
  const { user } = useAuth();
  
  const [testingConnection, setTestingConnection] = useState(false);
  const [testResult, setTestResult] = useState(null);
  
  const handleTestConnection = async () => {
    setTestingConnection(true);
    setTestResult(null);
    try {
      const res = await fetch("http://127.0.0.1:8000/health");
      if (res.ok) {
        const data = await res.json();
        setTestResult({
          status: 'success',
          message: `Connected successfully! Server is healthy and running ${data.app}.`
        });
      } else {
        throw new Error("Server health route failed.");
      }
    } catch (err) {
      setTestResult({
        status: 'error',
        message: "Failed to connect to backend server. Make sure FastAPI is running on http://127.0.0.1:8000."
      });
    } finally {
      setTestingConnection(false);
    }
  };

  const handleClearHistory = () => {
    localStorage.clear();
    alert("Local Storage and cached mock sessions cleared successfully!");
    window.location.reload();
  };

  return (
    <div className="space-y-8">
      <div className="page-header">
        <h2 className="text-3xl font-extrabold font-outfit text-gradient">System Settings</h2>
        <p className="text-slate-400 text-sm">
          Test local backend configurations, clear browser cache settings, and view user credential nodes.
        </p>
      </div>

      <div className="max-w-3xl space-y-6">
        {/* User Card */}
        <div className="glass-card p-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img 
              src={user.photoURL} 
              alt={user.displayName}
              className="w-12 h-12 rounded-xl border border-slate-700 shadow-md shrink-0" 
            />
            <div className="space-y-1">
              <h4 className="font-bold text-slate-200 text-sm font-outfit">{user.displayName}</h4>
              <p className="text-xs text-slate-500">{user.email}</p>
            </div>
          </div>
          
          <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400">
            {user.isMock ? 'Mock Session Account' : 'Firebase Verified'}
          </span>
        </div>

        {/* Server Connection Card */}
        <div className="glass-card p-6 space-y-4">
          <h3 className="text-md font-bold font-outfit text-slate-200 border-b border-slate-800 pb-2 flex items-center gap-2">
            <SettingsIcon size={18} className="text-brand-400" />
            <span>FastAPI Server Status</span>
          </h3>

          <p className="text-xs text-slate-400 leading-relaxed font-sans font-normal">
            **Skillora AI** relies on a dual-engine FastAPI backend to process resume text, fetch Adzuna jobs, and evaluate speech transcripts. Click below to verify the active server link.
          </p>

          {testResult && (
            <div className={`p-4 rounded-xl border text-xs flex items-start gap-2.5 leading-relaxed font-sans ${testResult.status === 'success' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300' : 'bg-rose-500/10 border-rose-500/20 text-rose-300'}`}>
              {testResult.status === 'success' ? <Check size={16} className="shrink-0 mt-0.5" /> : <ShieldAlert size={16} className="shrink-0 mt-0.5" />}
              <span>{testResult.message}</span>
            </div>
          )}

          <button 
            onClick={handleTestConnection}
            disabled={testingConnection}
            className="btn-secondary py-2.5 text-xs font-semibold flex items-center justify-center gap-1.5 hover:border-brand-500/50 hover:text-brand-400"
          >
            {testingConnection ? <RefreshCw size={14} className="animate-spin" /> : <Key size={14} />}
            <span>Test Backend Connection</span>
          </button>
        </div>

        {/* Storage Reset Card */}
        <div className="glass-card p-6 space-y-4">
          <h3 className="text-md font-bold font-outfit text-slate-200 border-b border-slate-800 pb-2 flex items-center gap-2">
            <Trash2 size={18} className="text-rose-500" />
            <span>Developer Sandbox Logs</span>
          </h3>

          <p className="text-xs text-slate-400 leading-relaxed font-sans font-normal">
            Wipe your mock browser logs, clear active auth credentials, and reload a fresh dashboard session.
          </p>

          <button 
            onClick={handleClearHistory}
            className="btn-danger py-2.5 text-xs font-semibold flex items-center justify-center gap-1.5"
          >
            <Trash2 size={14} />
            <span>Clear Sandbox History</span>
          </button>
        </div>
      </div>
    </div>
  );
}
