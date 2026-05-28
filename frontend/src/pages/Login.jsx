import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { LogIn, Key, Mail, ShieldAlert } from 'lucide-react';

export default function Login({ onToggleAuth }) {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
    } catch (err) {
      setError(err.message || "Failed to log in.");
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
          <p className="text-sm text-slate-400">AI-Powered Career Assistant Platform</p>
        </div>
        
        {error && (
          <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-300 text-xs flex items-center gap-2">
            <ShieldAlert size={16} />
            <span>{error}</span>
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-5">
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
            {loading ? "Authenticating..." : (
              <>
                <LogIn size={18} />
                <span>Log In & Enter Dashboard</span>
              </>
            )}
          </button>
        </form>
        
        <div className="mt-6 text-center text-xs text-slate-400 space-y-4">
          <p>
            Don't have an account?{' '}
            <button onClick={onToggleAuth} className="text-indigo-400 font-semibold hover:underline">
              Create free profile
            </button>
          </p>
          <div className="border-t border-slate-800/80 pt-4">
            <p className="text-[10px] text-slate-500 leading-normal">
              💡 **No configuration needed**: Enter any email/password to bypass auth instantly and play in local sandbox mode.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
