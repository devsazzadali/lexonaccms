
import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { LogOut, Menu, X, ShoppingBag, User as UserIcon } from 'lucide-react';
import { useAppContext } from '../store';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, setUser, settings } = useAppContext();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    setUser(null);
    setIsOpen(false);
    navigate('/');
  };

  const isActive = (path: string) => location.pathname === path;

  const NavLink = ({ to, children }: { to: string, children?: React.ReactNode }) => (
    <Link 
      to={to} 
      onClick={() => setIsOpen(false)}
      className={`relative px-3 py-2 text-sm font-bold transition-all duration-300 ${isActive(to) ? 'text-sky-400' : 'text-slate-300 hover:text-sky-400'}`}
    >
      {children}
      {isActive(to) && <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-sky-400 rounded-full"></span>}
    </Link>
  );

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] px-4 py-4 md:py-6 pointer-events-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between pointer-events-auto">
        {/* Brand/Logo */}
        <Link to="/" className="flex items-center gap-3 glass px-5 py-3 rounded-2xl hover:scale-105 transition-transform shadow-xl">
          {settings.logoUrl ? (
            <img src={settings.logoUrl} alt={settings.siteName} className="h-6 w-auto object-contain" />
          ) : (
            <span className="text-xl font-black gradient-text tracking-tighter">
              {settings.siteName}
            </span>
          )}
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-1 glass px-4 py-2 rounded-full shadow-xl border-white/5">
          <NavLink to="/">হোম</NavLink>
          <NavLink to="/products">শপ</NavLink>
          <NavLink to="/about">আমাদের সম্পর্কে</NavLink>
        </div>

        {/* User/Auth Actions */}
        <div className="hidden lg:flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-3 glass px-3 py-2 rounded-2xl shadow-xl border-white/5">
               <Link to="/dashboard" className="flex items-center gap-2 px-2 py-1 rounded-xl hover:bg-white/5 transition-all">
                  <img src={user.avatar} className="w-8 h-8 rounded-full border border-sky-500/20 object-cover" alt="avatar" />
                  <span className="text-sm font-bold truncate max-w-[100px]">{user.name}</span>
               </Link>
               <div className="w-px h-6 bg-white/10 mx-1"></div>
               <button onClick={handleLogout} className="p-2 hover:bg-red-500/10 rounded-xl text-red-400 transition-all" title="লগ আউট">
                 <LogOut className="w-5 h-5" />
               </button>
            </div>
          ) : (
            <Link to="/login" className="gradient-bg px-8 py-3.5 text-sm font-black rounded-2xl hover:scale-105 transition-all shadow-xl shadow-sky-500/20 flex items-center gap-2">
              লগইন <UserIcon className="w-4 h-4" />
            </Link>
          )}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden p-3 glass rounded-2xl text-sky-400 hover:scale-110 transition-all" 
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="lg:hidden absolute top-24 left-4 right-4 glass rounded-[2.5rem] p-8 flex flex-col gap-6 shadow-2xl border-sky-500/20 animate-in slide-in-from-top-10 pointer-events-auto">
          <div className="flex flex-col gap-4">
            <Link to="/" onClick={() => setIsOpen(false)} className="text-2xl font-black text-slate-200 hover:text-sky-400">হোম</Link>
            <Link to="/products" onClick={() => setIsOpen(false)} className="text-2xl font-black text-slate-200 hover:text-sky-400">প্রোডাক্টস</Link>
            <Link to="/about" onClick={() => setIsOpen(false)} className="text-2xl font-black text-slate-200 hover:text-sky-400">আমাদের সম্পর্কে</Link>
          </div>
          
          <div className="h-px bg-white/5 my-2"></div>
          
          {user ? (
             <div className="space-y-4">
               <Link to="/dashboard" onClick={() => setIsOpen(false)} className="flex items-center gap-4 bg-white/5 p-4 rounded-3xl">
                  <img src={user.avatar} className="w-12 h-12 rounded-full border-2 border-sky-500/20" alt="avatar" />
                  <div>
                    <div className="font-black text-white">{user.name}</div>
                    <div className="text-xs text-slate-500">ড্যাশবোর্ড দেখুন</div>
                  </div>
               </Link>
               <button onClick={handleLogout} className="w-full py-4 text-center font-black text-red-400 border border-red-500/10 rounded-2xl hover:bg-red-500/5">
                 লগ আউট করুন
               </button>
             </div>
          ) : (
             <Link to="/login" className="gradient-bg text-center py-5 rounded-3xl font-black text-xl shadow-2xl" onClick={() => setIsOpen(false)}>
                লগইন করুন
             </Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
