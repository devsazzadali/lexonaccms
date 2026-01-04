
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppContext } from '../store';
import { Lock, Mail, ArrowRight, ShieldAlert, UserPlus } from 'lucide-react';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAppContext();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
        const success = login(email, password);
        if (success) {
            navigate('/dashboard');
        } else {
            setError('ইউজারনেম অথবা পাসওয়ার্ড ভুল! আবার চেষ্টা করুন।');
        }
        setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 flex items-center justify-center relative overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sky-500/10 blur-[120px] rounded-full -z-10"></div>
      
      <div className="w-full max-w-md animate-in fade-in slide-in-from-bottom-8 duration-700">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold gradient-text mb-4 tracking-tighter">লগইন</h1>
          <p className="text-slate-400">আপনার অ্যাকাউন্টে প্রবেশ করুন</p>
        </div>

        <form onSubmit={handleLogin} className="glass p-8 rounded-[2rem] space-y-6 shadow-2xl relative">
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-2xl flex items-center gap-3 text-red-400 text-sm">
              <ShieldAlert className="w-5 h-5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300 ml-1">ইউজারনেম / ইমেইল</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-sky-400 transition-colors" />
                <input 
                  type="text" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin"
                  className="w-full bg-slate-900/50 border border-white/10 rounded-2xl pl-12 pr-4 py-4 focus:outline-none focus:border-sky-500 transition-all placeholder:text-slate-700"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300 ml-1">পাসওয়ার্ড</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-sky-400 transition-colors" />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="admin"
                  className="w-full bg-slate-900/50 border border-white/10 rounded-2xl pl-12 pr-4 py-4 focus:outline-none focus:border-sky-500 transition-all placeholder:text-slate-700"
                  required
                />
              </div>
            </div>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full gradient-bg py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-xl shadow-sky-500/20 hover:scale-[1.02] transition-all disabled:opacity-50"
          >
            {loading ? 'লগইন হচ্ছে...' : (
              <>লগইন করুন <ArrowRight className="w-5 h-5" /></>
            )}
          </button>

          <div className="text-center pt-2">
             <Link to="/register" className="text-sm text-slate-500 hover:text-sky-400 transition-colors flex items-center justify-center gap-2">
               অ্যাকাউন্ট নেই? <span className="font-bold text-sky-500 flex items-center gap-1">রেজিস্ট্রেশন করুন <UserPlus className="w-4 h-4" /></span>
             </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
