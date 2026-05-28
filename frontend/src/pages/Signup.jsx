import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { UserPlus, User, Mail, Key, ShieldCheck } from 'lucide-react';

export default function Signup({ onToggleAuth }) {
  const { signup } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await signup(email, password, name);
    } catch (err) {
      setError(err.message || "Failed to create account.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-900 flex items-center justify-center p-4 relative">
      <div className="glow-blur -top-10 -left-10"></div>
      <div className="glow-blur -bottom-10 -right-10"></div>
      
      <div className="w-full max-w-md glass-card p-8 z-10 relative">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold font-outfit text-gradient mb-2">Skillora AI</h1>
          <p className="text-sm text-slate-400">Join the AI-Powered Career Assistant Platform</p>
        </div>
        
        {error && (
          <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-300 text-xs flex items-center gap-2">
            <Mail size={16} />
            <span>{error}</span>
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Full Name</label>
            <div className="relative">
              <User size={18} className="absolute left-4 top-3.5 text-slate-500" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Rahul Sharma"
                className="w-full bg-dark-700/50 border border-slate-800 rounded-xl py-3 pl-12 pr-4 text-sm text-slate-200 focus:outline-none focus:border-brand-500 transition-colors"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Email Address</label>
            <div className="relative">
              <Mail size={18} className="absolute left-4 top-3.5 text-slate-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@college.edu"
                className="w-full bg-dark-700/50 border border-slate-800 rounded-xl py-3 pl-12 pr-4 text-sm text-slate-200 focus:outline-none focus:border-brand-500 transition-colors"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Password</label>
            <div className="relative">
              <Key size={18} className="absolute left-4 top-3.5 text-slate-500" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-dark-700/50 border border-slate-800 rounded-xl py-3 pl-12 pr-4 text-sm text-slate-200 focus:outline-none focus:border-brand-500 transition-colors"
              />
            </div>
          </div>
          
          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary py-3.5"
          >
            {loading ? "Creating Profile..." : (
              <>
                <UserPlus size={18} />
                <span>Create Free Profile</span>
              </>
            )}
          </button>
        </form>
        
        <div className="mt-6 text-center text-xs text-slate-400 space-y-4">
          <p>
            Already have an account?{' '}
            <button onClick={onToggleAuth} className="text-indigo-400 font-semibold hover:underline">
              Log in instead
            </button>
          </p>
          <div className="border-t border-slate-800/80 pt-4 flex items-center justify-center gap-1.5 text-[10px] text-emerald-400">
            <ShieldCheck size={14} />
            <span>Developer Mock Session Enabled</span>
          </div>
        </div>
      </div>
    </div>
  );
}
