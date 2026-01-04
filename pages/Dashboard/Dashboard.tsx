
import React, { useState } from 'react';
import { useAppContext } from '../../store';
import { UserRole, OrderStatus } from '../../types';
import AdminDashboard from './AdminDashboard';
import { Navigate } from 'react-router-dom';
// Added Banknote to imports
import { LayoutDashboard, Download, History, User, Smartphone, Mail, LogOut, Image as ImageIcon, MapPin, Search, Package, CheckCircle, Clock, Truck, Banknote } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { user, orders, settings, updateUser, setUser } = useAppContext();
  const [activeTab, setActiveTab] = React.useState('overview');
  const [trackingId, setTrackingId] = useState('');
  const [trackedOrder, setTrackedOrder] = useState<any>(null);

  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    address: user?.address || '',
    avatar: user?.avatar || ''
  });

  if (!user) return <Navigate to="/login" replace />;

  const myOrders = user.role === UserRole.ADMIN ? orders : orders.filter(o => o.customerId === user.id);

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser(user.id, profileForm);
    alert('প্রোফাইল সফলভাবে আপডেট হয়েছে!');
  };

  const handleTrackOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const found = orders.find(o => o.id.includes(trackingId) || o.transactionId === trackingId);
    if (found) setTrackedOrder(found);
    else alert('অর্ডারটি পাওয়া যায়নি!');
  };

  const SidebarItem = ({ id, icon, label }: { id: string, icon: React.ReactNode, label: string }) => (
    <button onClick={() => setActiveTab(id)} className={`w-full flex items-center gap-3 px-6 py-4 text-sm font-bold transition-all ${activeTab === id ? 'bg-sky-500/10 text-sky-400 border-r-4 border-sky-500' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}>
      {/* Use React.isValidElement to ensure safe cloning with custom className */}
      {React.isValidElement(icon) ? React.cloneElement(icon as React.ReactElement<any>, { className: 'w-5 h-5' }) : icon}
      {label}
    </button>
  );

  return (
    <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
      {/* User Sidebar */}
      <div className="w-full lg:w-64 glass rounded-[2.5rem] overflow-hidden h-fit sticky top-32 shrink-0 border-white/10 shadow-2xl">
        <div className="p-8 text-center border-b border-white/5 bg-white/5">
          <div className="relative w-24 h-24 mx-auto mb-4 group">
            <img src={profileForm.avatar || user.avatar} className="w-full h-full rounded-full border-4 border-sky-500/20 object-cover shadow-inner" alt="" />
            <label className="absolute bottom-0 right-0 bg-sky-500 p-2 rounded-full cursor-pointer hover:scale-110 transition-transform shadow-lg border-2 border-slate-900">
                <ImageIcon className="w-3.5 h-3.5 text-white" />
                <input type="file" className="hidden" accept="image/*" onChange={(e) => {
                   const f = e.target.files?.[0];
                   if(f) setProfileForm({...profileForm, avatar: URL.createObjectURL(f)});
                }} />
            </label>
          </div>
          <h3 className="font-black text-lg truncate">{user.name}</h3>
          <p className="text-[10px] text-sky-400 uppercase font-black tracking-widest mt-1 bg-sky-500/10 inline-block px-3 py-1 rounded-full">{user.role}</p>
        </div>
        
        <div className="py-2">
          <SidebarItem id="overview" icon={<LayoutDashboard />} label="ওভারভিউ" />
          <SidebarItem id="orders" icon={<History />} label="অর্ডার হিস্টোরি" />
          <SidebarItem id="track" icon={<Search />} label="অর্ডার ট্র্যাকিং" />
          {user.role === UserRole.CUSTOMER && <SidebarItem id="profile" icon={<User />} label="প্রোফাইল সেটিংস" />}
          <button onClick={() => setUser(null)} className="w-full flex items-center gap-3 px-6 py-4 text-sm font-bold text-red-400 hover:bg-red-500/5 transition-all">
            <LogOut className="w-5 h-5" /> লগ আউট
          </button>
        </div>
      </div>

      <div className="flex-1">
        {activeTab === 'overview' && (
          user.role === UserRole.ADMIN ? <AdminDashboard /> : (
            <div className="space-y-8 animate-in fade-in duration-700">
               <h2 className="text-4xl font-black gradient-text">স্বাগতম, {user.name.split(' ')[0]}!</h2>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="glass p-10 rounded-[2.5rem] border-white/5 shadow-xl flex items-center gap-6">
                    <div className="p-4 bg-sky-500/10 rounded-3xl text-sky-400"><Package className="w-8 h-8"/></div>
                    <div><h3 className="text-slate-500 text-xs font-black uppercase tracking-widest">অর্ডার</h3><div className="text-4xl font-black">{myOrders.length}</div></div>
                  </div>
                  <div className="glass p-10 rounded-[2.5rem] border-white/5 shadow-xl flex items-center gap-6">
                    <div className="p-4 bg-green-500/10 rounded-3xl text-green-500"><Banknote className="w-8 h-8"/></div>
                    <div><h3 className="text-slate-500 text-xs font-black uppercase tracking-widest">কেনাকাটা</h3><div className="text-4xl font-black">৳{myOrders.reduce((a,b)=>a+b.amount,0)}</div></div>
                  </div>
               </div>
            </div>
          )
        )}

        {activeTab === 'track' && (
          <div className="max-w-3xl space-y-8 animate-in fade-in duration-500">
             <div className="glass p-10 rounded-[3rem] space-y-6 shadow-2xl border-sky-500/20">
                <h2 className="text-2xl font-black flex items-center gap-3"><Search className="text-sky-400"/> অর্ডার ট্র্যাক করুন</h2>
                <form onSubmit={handleTrackOrder} className="flex gap-4">
                   <input type="text" placeholder="অর্ডার আইডি অথবা TRX ID দিন..." className="flex-1 bg-slate-900 border border-white/10 rounded-2xl px-6 py-4 focus:border-sky-500 transition-all outline-none" value={trackingId} onChange={e => setTrackingId(e.target.value)} />
                   <button type="submit" className="gradient-bg px-8 py-4 rounded-2xl font-black shadow-xl shadow-sky-500/20">খুঁজুন</button>
                </form>
             </div>

             {trackedOrder && (
                <div className="glass p-10 rounded-[3rem] space-y-10 animate-in zoom-in-95 border-white/5 shadow-2xl relative overflow-hidden">
                   <div className="absolute top-0 right-0 p-8 opacity-5"><Package className="w-40 h-40" /></div>
                   <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                      <div>
                        <div className="text-[10px] font-black uppercase text-slate-500 tracking-widest mb-1">অর্ডার নম্বর</div>
                        <div className="text-2xl font-black text-sky-400">#{trackedOrder.id.substr(-8)}</div>
                      </div>
                      <div className={`px-5 py-2 rounded-full font-black text-[10px] uppercase tracking-widest ${trackedOrder.status === OrderStatus.APPROVED ? 'bg-green-500/20 text-green-500' : 'bg-amber-500/20 text-amber-500'}`}>
                         {trackedOrder.status}
                      </div>
                   </div>

                   <div className="relative flex justify-between">
                      <div className="absolute top-4 left-0 right-0 h-0.5 bg-white/5 -z-10"></div>
                      <div className="flex flex-col items-center gap-3">
                         <div className={`w-8 h-8 rounded-full flex items-center justify-center ${trackedOrder.status ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/30' : 'bg-slate-800 text-slate-500'}`}><Clock className="w-4 h-4"/></div>
                         <span className="text-[10px] font-black uppercase text-slate-400">অর্ডার প্লেসড</span>
                      </div>
                      <div className="flex flex-col items-center gap-3">
                         <div className={`w-8 h-8 rounded-full flex items-center justify-center ${[OrderStatus.APPROVED, OrderStatus.SHIPPED, OrderStatus.DELIVERED].includes(trackedOrder.status) ? 'bg-sky-500 text-white shadow-lg' : 'bg-slate-800 text-slate-500'}`}><CheckCircle className="w-4 h-4"/></div>
                         <span className="text-[10px] font-black uppercase text-slate-400">অনুমোদিত</span>
                      </div>
                      <div className="flex flex-col items-center gap-3">
                         <div className={`w-8 h-8 rounded-full flex items-center justify-center ${[OrderStatus.SHIPPED, OrderStatus.DELIVERED].includes(trackedOrder.status) ? 'bg-sky-500 text-white shadow-lg' : 'bg-slate-800 text-slate-500'}`}><Truck className="w-4 h-4"/></div>
                         <span className="text-[10px] font-black uppercase text-slate-400">শিপড হয়েছে</span>
                      </div>
                   </div>

                   <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-white/5">
                      <div className="space-y-4">
                         <h4 className="text-xs font-black uppercase text-slate-500">শিপিং তথ্য</h4>
                         <div className="space-y-1">
                            <div className="font-bold text-white">{trackedOrder.customerName}</div>
                            <div className="text-xs text-slate-400">{trackedOrder.customerAddress}</div>
                            <div className="text-xs text-sky-400 font-black">{trackedOrder.customerPhone}</div>
                         </div>
                      </div>
                      <div className="space-y-4">
                         <h4 className="text-xs font-black uppercase text-slate-500">লজিস্টিকস তথ্য</h4>
                         <div className="space-y-1">
                            <div className="font-bold text-white">কুরিয়ার: {trackedOrder.courierName || 'N/A'}</div>
                            <div className="text-[10px] font-mono text-slate-400">ট্র্যাকিং: {trackedOrder.courierTrackingId || 'অপেক্ষমান'}</div>
                         </div>
                      </div>
                   </div>
                </div>
             )}
          </div>
        )}

        {/* ORDER HISTORY Tab */}
        {activeTab === 'orders' && (
           <div className="space-y-6 animate-in fade-in duration-500">
             <h2 className="text-2xl font-black flex items-center gap-3"><History className="text-sky-400"/> অর্ডার হিস্টোরি</h2>
             <div className="glass rounded-[2.5rem] overflow-hidden overflow-x-auto shadow-2xl">
                <table className="w-full text-sm min-w-[500px]">
                   <thead className="bg-white/5 text-slate-400 text-left">
                     <tr><th className="px-8 py-5">প্রোডাক্ট</th><th className="px-8 py-5">স্ট্যাটাস</th><th className="px-8 py-5 text-right">অ্যাকশন</th></tr>
                   </thead>
                   <tbody className="divide-y divide-white/5">
                     {myOrders.map(o => (
                       <tr key={o.id} className="hover:bg-white/5 transition-colors">
                         <td className="px-8 py-5">
                            <div className="font-bold text-base">{o.productName}</div>
                            <div className="text-xs text-sky-400 font-black mt-1">৳{o.amount}</div>
                         </td>
                         <td className="px-8 py-5">
                            <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${[OrderStatus.APPROVED, OrderStatus.SHIPPED, OrderStatus.DELIVERED].includes(o.status) ? 'bg-green-500/10 text-green-500' : 'bg-amber-500/10 text-amber-500'}`}>
                              {o.status}
                            </span>
                         </td>
                         <td className="px-8 py-5 text-right">
                            <button onClick={() => { setTrackingId(o.id); setActiveTab('track'); handleTrackOrder(new Event('submit') as any); }} className="p-3 glass rounded-2xl hover:bg-sky-500/10 hover:text-sky-400 transition-all shadow-lg"><Search className="w-5 h-5"/></button>
                         </td>
                       </tr>
                     ))}
                   </tbody>
                </table>
             </div>
           </div>
        )}

        {activeTab === 'profile' && (
           <div className="max-w-2xl glass p-10 rounded-[2.5rem] space-y-8 animate-in slide-in-from-bottom-8 duration-700 border-white/10 shadow-2xl">
              <h2 className="text-3xl font-black gradient-text">প্রোফাইল সেটিংস</h2>
              <form onSubmit={handleUpdateProfile} className="space-y-6">
                <div className="space-y-2">
                   <label className="text-xs font-black uppercase text-slate-500 ml-1">পুরো নাম</label>
                   <input type="text" className="w-full bg-slate-900 border border-white/10 rounded-2xl px-5 py-4" value={profileForm.name} onChange={e => setProfileForm({...profileForm, name: e.target.value})} />
                </div>
                <div className="space-y-2">
                   <label className="text-xs font-black uppercase text-slate-500 ml-1">ফোন</label>
                   <input type="text" className="w-full bg-slate-900 border border-white/10 rounded-2xl px-5 py-4" value={profileForm.phone} onChange={e => setProfileForm({...profileForm, phone: e.target.value})} />
                </div>
                <div className="space-y-2">
                   <label className="text-xs font-black uppercase text-slate-500 ml-1">ঠিকানা</label>
                   <textarea className="w-full bg-slate-900 border border-white/10 rounded-2xl px-5 py-4 h-24" value={profileForm.address} onChange={e => setProfileForm({...profileForm, address: e.target.value})} />
                </div>
                <button type="submit" className="w-full gradient-bg py-5 rounded-2xl font-black text-xl shadow-2xl shadow-sky-500/30">পরিবর্তন সেভ করুন</button>
              </form>
           </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
