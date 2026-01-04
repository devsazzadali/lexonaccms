
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppContext } from '../store';
import { User, Mail, Lock, Phone, MapPin, ArrowRight } from 'lucide-react';

const Register: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', phone: '', address: ''
  });
  const { registerUser } = useAppContext();
  const navigate = useNavigate();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    registerUser(formData);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 flex items-center justify-center">
      <div className="w-full max-w-md animate-in fade-in slide-in-from-bottom-8 duration-700">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold gradient-text mb-4">রেজিস্ট্রেশন</h1>
          <p className="text-slate-400">নতুন অ্যাকাউন্ট তৈরি করুন</p>
        </div>

        <form onSubmit={handleRegister} className="glass p-8 rounded-[2rem] space-y-4 shadow-2xl">
          <div className="space-y-4">
            <div className="relative group">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input type="text" placeholder="পুরো নাম" className="w-full bg-slate-900 border border-white/10 rounded-2xl pl-12 pr-4 py-4" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
            </div>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input type="email" placeholder="ইমেইল" className="w-full bg-slate-900 border border-white/10 rounded-2xl pl-12 pr-4 py-4" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required />
            </div>
            <div className="relative group">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input type="text" placeholder="ফোন নম্বর" className="w-full bg-slate-900 border border-white/10 rounded-2xl pl-12 pr-4 py-4" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} required />
            </div>
            <div className="relative group">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input type="text" placeholder="ঠিকানা" className="w-full bg-slate-900 border border-white/10 rounded-2xl pl-12 pr-4 py-4" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} required />
            </div>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input type="password" placeholder="পাসওয়ার্ড" className="w-full bg-slate-900 border border-white/10 rounded-2xl pl-12 pr-4 py-4" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} required />
            </div>
          </div>

          <button type="submit" className="w-full gradient-bg py-4 rounded-2xl font-bold flex items-center justify-center gap-2 mt-4">
            রেজিস্ট্রেশন করুন <ArrowRight className="w-5 h-5" />
          </button>

          <div className="text-center pt-2">
             <Link to="/login" className="text-sm text-slate-500 hover:text-sky-400 transition-colors">
               ইতিমধ্যে অ্যাকাউন্ট আছে? <span className="font-bold text-sky-500">লগইন করুন</span>
             </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
