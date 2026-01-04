
import React, { useState } from 'react';
import { useAppContext } from '../../store';
import { OrderStatus, Product, UserRole, User as UserType, HomeSection, SectionBlock, Courier, ShippingArea, PaymentGateway, PaymentMethodType, Category, Order } from '../../types';
import { 
  Check, X, Package, Plus, Image as ImageIcon, 
  Tag, Save, Smartphone, MapPin, Mail, Palette, User, Trash2, Key, Hash,
  Users, Globe, Truck, FileText, Code, Edit, ArrowUp, ArrowDown, Star, LayoutDashboard,
  Facebook, ExternalLink, Copy, Layers, Type, MousePointer2, Settings, Shield, Info, Search, CreditCard, Banknote, Star as StarIcon, Eye, EyeOff, Send, ExternalLink as ExtLink, Zap, Trash, Laptop
} from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const { 
    orders, updateOrderStatus, products, categories, setCategories, addProduct, editProduct, deleteProduct, 
    addCategory, removeCategory, settings, updateSettings, user, users, deleteUser, updateAdminProfile 
  } = useAppContext();
  
  const [subTab, setSubTab] = useState<'orders' | 'products' | 'categories' | 'home' | 'users' | 'about' | 'design' | 'account' | 'seo' | 'shipping' | 'couriers' | 'payments' | 'site-details'>('orders');
  
  // Modal/UI States
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editingSection, setEditingSection] = useState<HomeSection | null>(null);
  const [isTransferring, setIsTransferring] = useState<string | null>(null);

  // Dynamic Form States
  const [siteForm, setSiteForm] = useState({ ...settings });
  const [seoForm, setSeoForm] = useState({ ...settings.seo });
  const [designForm, setDesignForm] = useState({ 
    primaryColorFrom: settings.primaryColorFrom, 
    primaryColorTo: settings.primaryColorTo,
    logoUrl: settings.logoUrl || '' 
  });
  const [aboutForm, setAboutForm] = useState({
    aboutTitle: settings.aboutTitle,
    aboutImage: settings.aboutImage,
    aboutContent: settings.aboutContent
  });

  const handleCourierTransfer = (order: Order, courierName: 'Steadfast' | 'Pathao') => {
    setIsTransferring(order.id);
    // Visual feedback for automation
    setTimeout(() => {
      const trackingId = `${courierName.substring(0,2).toUpperCase()}-${Math.floor(Math.random() * 900000 + 100000)}`;
      updateOrderStatus(order.id, OrderStatus.SHIPPED, { name: courierName, trackingId });
      setIsTransferring(null);
      alert(`${order.id} অর্ডারটি সফলভাবে ${courierName}-এ পাঠানো হয়েছে। ট্র্যাকিং: ${trackingId}`);
    }, 600);
  };

  const SidebarButton = ({ id, icon, label }: { id: any, icon: any, label: string }) => (
    <button 
      onClick={() => setSubTab(id)} 
      className={`w-full flex items-center gap-2.5 px-3 py-2 text-[12px] font-bold transition-all rounded-xl ${subTab === id ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/20' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
    >
      {React.cloneElement(icon as React.ReactElement<any>, { className: 'w-3.5 h-3.5' })} {label}
    </button>
  );

  return (
    <div className="flex flex-col lg:flex-row gap-4 animate-in fade-in duration-500 pb-20">
      {/* SIDEBAR */}
      <div className="w-full lg:w-56 glass rounded-[1.5rem] p-2 h-fit lg:sticky lg:top-32 space-y-0.5 shrink-0 border-white/5 shadow-2xl">
        <div className="text-[9px] font-black uppercase text-slate-500 mb-1.5 mt-2 ml-3 tracking-[0.2em]">মার্কেটপ্লেস</div>
        <SidebarButton id="orders" icon={<Package />} label="অর্ডারসমূহ" />
        <SidebarButton id="products" icon={<Tag />} label="প্রোডাক্টস" />
        <SidebarButton id="categories" icon={<Layers />} label="ক্যাটাগরি সমূহ" />
        <SidebarButton id="users" icon={<Users />} label="কাস্টমার লিস্ট" />
        
        <div className="text-[9px] font-black uppercase text-slate-500 my-1.5 mt-4 ml-3 tracking-[0.2em]">CMS & ডিজাইন</div>
        <SidebarButton id="site-details" icon={<Info />} label="সাইট ডিটেইলস" />
        <SidebarButton id="home" icon={<Globe />} label="হোম পেজ বিল্ডার" />
        <SidebarButton id="design" icon={<Palette />} label="থিম ও কালার" />
        <SidebarButton id="seo" icon={<Search />} label="SEO সেটিংস" />
        <SidebarButton id="about" icon={<FileText />} label="সম্পর্কে পেজ" />

        <div className="text-[9px] font-black uppercase text-slate-500 my-1.5 mt-4 ml-3 tracking-[0.2em]">পেমেন্ট ও ডেলিভারি</div>
        <SidebarButton id="payments" icon={<CreditCard />} label="পেমেন্ট গেটওয়ে" />
        <SidebarButton id="shipping" icon={<Truck />} label="ডেলিভারি এরিয়া" />
        <SidebarButton id="couriers" icon={<Shield />} label="কুরিয়ার API" />
        
        <div className="mt-4 border-t border-white/5 pt-2">
           <SidebarButton id="account" icon={<User />} label="অ্যাডমিন প্রোফাইল" />
        </div>
      </div>

      <div className="flex-1 space-y-4 overflow-hidden min-w-0">
        {/* 1. ORDER MANAGEMENT - COMPACT & LOW GAP */}
        {subTab === 'orders' && (
           <div className="space-y-3">
              <div className="flex justify-between items-center px-1">
                <h2 className="text-xl font-black gradient-text">অর্ডার ম্যানেজমেন্ট</h2>
                <div className="bg-sky-500/10 text-sky-400 px-3 py-1 rounded-full text-[9px] font-black">{orders.length} TOTAL</div>
              </div>
              
              <div className="glass rounded-[1.2rem] border border-white/5 shadow-xl overflow-hidden">
                 <div className="overflow-x-auto scrollbar-hide">
                   <table className="w-full text-left text-[11px] min-w-[850px]">
                      <thead className="bg-white/5 text-slate-500 uppercase font-black text-[8px] tracking-widest border-b border-white/5">
                         <tr>
                           <th className="px-3 py-2 w-16 text-center">ID</th>
                           <th className="px-3 py-2">গ্রাহক ও ঠিকানা</th>
                           <th className="px-3 py-2">পণ্য</th>
                           <th className="px-3 py-2">পেমেন্ট (TRX)</th>
                           <th className="px-3 py-2 text-center">স্ট্যাটাস</th>
                           <th className="px-3 py-2 text-right pr-6">অ্যাকশন</th>
                         </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                         {orders.length === 0 ? (
                           <tr><td colSpan={6} className="px-4 py-12 text-center text-slate-500 italic font-bold">কোনো অর্ডার পাওয়া যায়নি।</td></tr>
                         ) : orders.map(order => (
                            <tr key={order.id} className="hover:bg-white/5 transition-colors">
                               <td className="px-3 py-2 font-mono text-sky-400 font-bold text-center">#{order.id.substr(-5)}</td>
                               <td className="px-3 py-2">
                                  <div className="font-black text-white leading-none mb-0.5">{order.customerName}</div>
                                  <div className="text-[10px] text-slate-400">{order.customerPhone}</div>
                                  <div className="text-[9px] text-slate-500 truncate max-w-[150px]">{order.customerAddress}</div>
                               </td>
                               <td className="px-3 py-2">
                                  <div className="font-bold text-slate-300 truncate max-w-[120px]">{order.productName}</div>
                                  <div className="text-[9px] text-slate-500 uppercase">{order.shippingCost ? 'Physical' : 'Digital'}</div>
                               </td>
                               <td className="px-3 py-2">
                                  <div className="text-white font-black leading-none">৳{order.amount}</div>
                                  <div className="text-[9px] text-slate-500 font-mono mt-1">{order.transactionId}</div>
                               </td>
                               <td className="px-3 py-2 text-center">
                                  <span className={`inline-block px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest ${
                                    order.status === OrderStatus.APPROVED ? 'bg-green-500/10 text-green-500' : 
                                    order.status === OrderStatus.PENDING ? 'bg-amber-500/10 text-amber-500' : 
                                    order.status === OrderStatus.SHIPPED ? 'bg-blue-500/10 text-blue-500' : 'bg-red-500/10 text-red-500'
                                  }`}>
                                     {order.status}
                                  </span>
                               </td>
                               <td className="px-3 py-2 text-right pr-6">
                                  <div className="flex justify-end gap-1">
                                     {order.status === OrderStatus.PENDING && (
                                       <>
                                         <button onClick={() => updateOrderStatus(order.id, OrderStatus.APPROVED)} className="p-1.5 bg-green-500 text-white rounded-lg hover:scale-105 shadow-md"><Check className="w-3 h-3"/></button>
                                         <button onClick={() => updateOrderStatus(order.id, OrderStatus.REJECTED)} className="p-1.5 bg-red-500 text-white rounded-lg hover:scale-105 shadow-md"><X className="w-3 h-3"/></button>
                                       </>
                                     )}
                                     {order.status === OrderStatus.APPROVED && (
                                       <div className="flex gap-1">
                                          <button disabled={isTransferring === order.id} onClick={() => handleCourierTransfer(order, 'Steadfast')} className="px-2 py-1 bg-sky-500/10 text-sky-400 rounded-lg text-[8px] font-black uppercase hover:bg-sky-500 hover:text-white transition-all">Steadfast</button>
                                          <button disabled={isTransferring === order.id} onClick={() => handleCourierTransfer(order, 'Pathao')} className="px-2 py-1 bg-amber-500/10 text-amber-400 rounded-lg text-[8px] font-black uppercase hover:bg-amber-500 hover:text-white transition-all">Pathao</button>
                                       </div>
                                     )}
                                     {order.status === OrderStatus.SHIPPED && (
                                       <div className="text-[8px] font-black text-slate-500 leading-none">
                                          SENT VIA {order.courierName}<br/>
                                          <span className="text-sky-400 font-mono text-[7px]">{order.courierTrackingId}</span>
                                       </div>
                                     )}
                                  </div>
                               </td>
                            </tr>
                         ))}
                      </tbody>
                   </table>
                 </div>
              </div>
           </div>
        )}

        {/* 2. PRODUCTS - MULTI IMAGE SUPPORT */}
        {subTab === 'products' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center px-1">
              <h2 className="text-xl font-black gradient-text">পণ্য ব্যবস্থাপনা</h2>
              <button 
                onClick={() => setEditingProduct({ id: 'p-'+Date.now(), name: '', description: '', price: 0, category: categories[0]?.name || 'General', image: '', gallery: [], vendorId: 'u-admin', type: 'PHYSICAL_PRODUCT' })} 
                className="gradient-bg px-4 py-2 rounded-xl font-black text-xs shadow-lg flex items-center gap-2"
              >
                <Plus className="w-3.5 h-3.5"/> নতুন পণ্য
              </button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {products.map(p => (
                <div key={p.id} className="glass p-3 rounded-[1.2rem] border-white/5 group hover:border-sky-500/20 transition-all shadow-md">
                  <div className="relative h-28 rounded-xl overflow-hidden mb-2">
                    <img src={p.image} className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700" alt={p.name} />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <button onClick={() => setEditingProduct(p)} className="p-2 bg-sky-500 text-white rounded-lg"><Edit className="w-3.5 h-3.5"/></button>
                      <button onClick={() => { if(confirm('ডিলিট?')) deleteProduct(p.id); }} className="p-2 bg-red-500 text-white rounded-lg"><Trash2 className="w-3.5 h-3.5"/></button>
                    </div>
                  </div>
                  <div className="font-black text-xs truncate text-white leading-none mb-1.5">{p.name}</div>
                  <div className="flex justify-between items-center">
                    <span className="bg-white/5 px-2 py-0.5 rounded text-[8px] text-slate-500 font-black uppercase tracking-widest">{p.category}</span>
                    <span className="text-sky-400 font-black text-sm">৳{p.price}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* PRODUCT MODAL */}
            {editingProduct && (
              <div className="fixed inset-0 z-[500] bg-slate-950/98 flex items-center justify-center p-4 backdrop-blur-3xl animate-in zoom-in-95">
                <div className="glass w-full max-w-4xl rounded-[2.5rem] p-8 space-y-6 border-sky-500/20 max-h-[90vh] overflow-y-auto custom-scrollbar shadow-[0_0_100px_rgba(14,165,233,0.1)]">
                  <div className="flex justify-between items-center pb-4 border-b border-white/5">
                    <h3 className="text-2xl font-black gradient-text">পণ্য কনফিগারেশন</h3>
                    <button onClick={() => setEditingProduct(null)} className="p-2 glass rounded-full hover:bg-red-500/10 text-red-400"><X /></button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Image Section */}
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase text-slate-500 ml-1 flex items-center gap-1"><ImageIcon className="w-3 h-3"/> কভার ইমেজ URL</label>
                        <input type="text" className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-[10px] font-mono" value={editingProduct.image} onChange={e => setEditingProduct({...editingProduct, image: e.target.value})} placeholder="https://..." />
                      </div>
                      <div className="space-y-3">
                         <div className="flex justify-between items-center px-1">
                            <label className="text-[10px] font-black uppercase text-slate-500">গ্যালারি ইমেজেস ({editingProduct.gallery?.length || 0})</label>
                            <button onClick={() => setEditingProduct({...editingProduct, gallery: [...(editingProduct.gallery || []), '']})} className="text-[9px] font-black text-sky-400 bg-sky-500/10 px-2 py-1 rounded-lg border border-sky-500/20">+ ADD IMAGE</button>
                         </div>
                         <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1">
                            {editingProduct.gallery?.map((url, idx) => (
                               <div key={idx} className="flex gap-2 items-center bg-white/5 p-2 rounded-xl border border-white/5">
                                  <input type="text" className="flex-1 bg-transparent border-none text-[10px] font-mono outline-none" value={url} onChange={e => {
                                     const ng = [...editingProduct.gallery!]; ng[idx] = e.target.value; setEditingProduct({...editingProduct, gallery: ng});
                                  }} placeholder="https://..." />
                                  <button onClick={() => setEditingProduct({...editingProduct, gallery: editingProduct.gallery!.filter((_,i)=>i!==idx)})} className="text-red-500 hover:bg-red-500/10 p-1.5 rounded-lg"><Trash className="w-3 h-3"/></button>
                               </div>
                            ))}
                         </div>
                      </div>
                    </div>
                    {/* Info Section */}
                    <div className="space-y-4">
                       <div className="space-y-1">
                          <label className="text-[10px] font-black uppercase text-slate-500 ml-1">পণ্যের নাম</label>
                          <input type="text" className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs font-bold" value={editingProduct.name} onChange={e => setEditingProduct({...editingProduct, name: e.target.value})} />
                       </div>
                       <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1">
                             <label className="text-[10px] font-black uppercase text-slate-500 ml-1">মূল্য (৳)</label>
                             <input type="number" className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs font-black text-sky-400" value={editingProduct.price} onChange={e => setEditingProduct({...editingProduct, price: Number(e.target.value)})} />
                          </div>
                          <div className="space-y-1">
                             <label className="text-[10px] font-black uppercase text-slate-500 ml-1">ক্যাটাগরি</label>
                             <select className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs font-bold" value={editingProduct.category} onChange={e => setEditingProduct({...editingProduct, category: e.target.value})}>
                               {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                             </select>
                          </div>
                       </div>
                       <div className="space-y-1">
                          <label className="text-[10px] font-black uppercase text-slate-500 ml-1">বিস্তারিত বর্ণনা</label>
                          <textarea className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs h-32 leading-relaxed" value={editingProduct.description} onChange={e => setEditingProduct({...editingProduct, description: e.target.value})} placeholder="পণ্য সম্পর্কে বিস্তারিত লিখুন..." />
                       </div>
                       <div className="flex gap-3 pt-2">
                          <label className="flex items-center gap-2 text-[10px] font-black uppercase text-slate-400 cursor-pointer">
                             <input type="checkbox" checked={editingProduct.isTrending} onChange={e => setEditingProduct({...editingProduct, isTrending: e.target.checked})} className="w-4 h-4 rounded border-white/10 bg-slate-900 text-sky-500" />
                             <Zap className="w-3 h-3 text-amber-500"/> Trending
                          </label>
                       </div>
                    </div>
                  </div>
                  <div className="flex gap-4 pt-4 border-t border-white/5">
                    <button onClick={() => setEditingProduct(null)} className="flex-1 py-3.5 glass rounded-xl font-black text-xs text-slate-400 hover:bg-white/5 transition-all">বাতিল করুন</button>
                    <button onClick={() => {
                        const exists = products.find(p => p.id === editingProduct.id);
                        if (exists) editProduct(editingProduct.id, editingProduct);
                        else addProduct(editingProduct);
                        setEditingProduct(null);
                        alert('পণ্যটি সংরক্ষিত হয়েছে!');
                      }} className="flex-[2] gradient-bg py-3.5 rounded-xl font-black text-sm text-white shadow-2xl shadow-sky-500/30 hover:scale-[1.01] transition-all">সেভ করুন</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 3. CATEGORIES */}
        {subTab === 'categories' && (
           <div className="max-w-2xl space-y-4">
              <h2 className="text-xl font-black gradient-text">ক্যাটাগরি সমূহ</h2>
              <div className="glass p-5 rounded-[1.5rem] border-white/5 space-y-4">
                 <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                       <label className="text-[10px] font-black uppercase text-slate-500 ml-1">নাম</label>
                       <input id="cn" className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2 text-xs" placeholder="থিম / প্লাগইন..." />
                    </div>
                    <div className="space-y-1">
                       <label className="text-[10px] font-black uppercase text-slate-500 ml-1">ইমেজ URL</label>
                       <input id="ci" className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2 text-xs" placeholder="https://..." />
                    </div>
                 </div>
                 <button onClick={() => {
                   const n = document.getElementById('cn') as HTMLInputElement;
                   const i = document.getElementById('ci') as HTMLInputElement;
                   if(n.value && i.value) { addCategory({ id: 'c-'+Date.now(), name: n.value, image: i.value }); n.value=''; i.value=''; }
                 }} className="w-full gradient-bg py-2.5 rounded-xl text-xs font-black shadow-lg shadow-sky-500/10">ক্যাটাগরি যোগ করুন</button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                 {categories.map(c => (
                   <div key={c.id} className="relative group glass rounded-2xl overflow-hidden aspect-video border border-white/5 shadow-md">
                      <img src={c.image} className="w-full h-full object-cover opacity-30 group-hover:opacity-50 transition-all duration-700" alt={c.name} />
                      <div className="absolute inset-0 flex flex-col items-center justify-center p-2 text-center">
                        <span className="font-black text-[10px] text-white uppercase tracking-[0.1em] drop-shadow-lg">{c.name}</span>
                        <button onClick={() => { if(confirm('ডিলিট?')) removeCategory(c.id); }} className="mt-2 p-1.5 bg-red-500/10 text-red-500 rounded-lg opacity-0 group-hover:opacity-100 transition-all"><Trash className="w-3.5 h-3.5"/></button>
                      </div>
                   </div>
                 ))}
              </div>
           </div>
        )}

        {/* 4. CUSTOMER LIST */}
        {subTab === 'users' && (
           <div className="space-y-4">
              <h2 className="text-xl font-black gradient-text">কাস্টমার লিস্ট</h2>
              <div className="glass rounded-[1.2rem] border border-white/5 overflow-hidden shadow-xl">
                 <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs min-w-[600px]">
                       <thead className="bg-white/5 text-slate-500 uppercase font-black text-[8px] tracking-widest border-b border-white/5">
                          <tr><th className="px-5 py-3">নাম ও ছবি</th><th className="px-5 py-3">ইমেইল / ফোন</th><th className="px-5 py-3">ঠিকানা</th><th className="px-5 py-3 text-right">অ্যাকশন</th></tr>
                       </thead>
                       <tbody className="divide-y divide-white/5">
                          {users.filter(u => u.role !== UserRole.ADMIN).map(u => (
                             <tr key={u.id} className="hover:bg-white/5 transition-colors">
                                <td className="px-5 py-3 flex items-center gap-3">
                                   <img src={u.avatar} className="w-8 h-8 rounded-full border border-sky-500/20 object-cover" />
                                   <span className="font-bold text-slate-200">{u.name}</span>
                                </td>
                                <td className="px-5 py-3 text-slate-400 leading-tight">
                                   <div className="font-bold">{u.email}</div>
                                   <div className="text-sky-400 font-mono text-[10px]">{u.phone || 'N/A'}</div>
                                </td>
                                <td className="px-5 py-3 text-slate-500 italic max-w-[150px] truncate">{u.address || 'N/A'}</td>
                                <td className="px-5 py-3 text-right">
                                   <button onClick={() => { if(confirm('মুছে ফেলবেন?')) deleteUser(u.id); }} className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg transition-all"><Trash2 className="w-3.5 h-3.5"/></button>
                                </td>
                             </tr>
                          ))}
                       </tbody>
                    </table>
                 </div>
              </div>
           </div>
        )}

        {/* 5. SITE DETAILS */}
        {subTab === 'site-details' && (
           <div className="max-w-xl glass p-8 rounded-[2rem] border-white/10 shadow-xl space-y-6">
              <h2 className="text-xl font-black gradient-text">সাইট ডিটেইলস</h2>
              <div className="space-y-4">
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                       <label className="text-[10px] font-black text-slate-500 uppercase ml-1 tracking-widest">মার্কেটপ্লেস নাম</label>
                       <input className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs font-bold" value={siteForm.siteName} onChange={e => setSiteForm({...siteForm, siteName: e.target.value})} />
                    </div>
                    <div className="space-y-1">
                       <label className="text-[10px] font-black text-slate-500 uppercase ml-1 tracking-widest">হোয়াটসঅ্যাপ</label>
                       <input className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs font-bold" value={siteForm.whatsappNumber} onChange={e => setSiteForm({...siteForm, whatsappNumber: e.target.value})} />
                    </div>
                    <div className="space-y-1">
                       <label className="text-[10px] font-black text-slate-500 uppercase ml-1 tracking-widest">সাপোর্ট ইমেইল</label>
                       <input className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs font-bold" value={siteForm.email} onChange={e => setSiteForm({...siteForm, email: e.target.value})} />
                    </div>
                    <div className="space-y-1">
                       <label className="text-[10px] font-black text-slate-500 uppercase ml-1 tracking-widest">ফেসবুক লিঙ্ক</label>
                       <input className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs font-bold" value={siteForm.facebookUrl} onChange={e => setSiteForm({...siteForm, facebookUrl: e.target.value})} />
                    </div>
                 </div>
                 <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-500 uppercase ml-1 tracking-widest">অফিস লোকেশন (ঠিকানা)</label>
                    <input className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs font-bold" value={siteForm.location} onChange={e => setSiteForm({...siteForm, location: e.target.value})} />
                 </div>
                 <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-500 uppercase ml-1 tracking-widest">ফুটার ডেসক্রিপশন</label>
                    <textarea className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs h-20" value={siteForm.footerIntro} onChange={e => setSiteForm({...siteForm, footerIntro: e.target.value})} />
                 </div>
                 <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-500 uppercase ml-1 tracking-widest">কপিরাইট টেক্সট</label>
                    <input className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs font-bold" value={siteForm.copyrightText} onChange={e => setSiteForm({...siteForm, copyrightText: e.target.value})} />
                 </div>
                 <button onClick={() => { updateSettings(siteForm); alert('সাইট ডিটেইলস সেভ হয়েছে!'); }} className="w-full gradient-bg py-3.5 rounded-xl font-black text-xs shadow-xl shadow-sky-500/20 mt-4 transition-all active:scale-95">পরিবর্তন সেভ করুন</button>
              </div>
           </div>
        )}

        {/* 6. HOME PAGE BUILDER */}
        {subTab === 'home' && (
           <div className="space-y-4">
              <div className="flex justify-between items-center px-1">
                 <h2 className="text-xl font-black gradient-text">হোম বিল্ডার</h2>
                 <button onClick={() => {
                   const ns = [...settings.homeSections, { id: 's-'+Date.now(), type: 'custom_blocks' as const, title: 'নতুন সেকশন', blocks: [] }];
                   updateSettings({ homeSections: ns });
                 }} className="gradient-bg px-4 py-2 rounded-xl text-[10px] font-black">+ নতুন সেকশন</button>
              </div>
              <div className="grid grid-cols-1 gap-2.5">
                 {settings.homeSections.map((section, idx) => (
                   <div key={section.id} className="glass p-3.5 rounded-xl border border-white/5 flex items-center justify-between group hover:border-sky-500/20 transition-all">
                      <div className="flex items-center gap-3">
                         <div className="w-8 h-8 bg-sky-500/10 rounded-lg flex items-center justify-center font-black text-sky-500 text-xs">{idx + 1}</div>
                         <div>
                            <div className="font-bold text-xs text-slate-200">{section.title || 'Untitled Section'}</div>
                            <div className="text-[7px] uppercase font-black text-slate-600 tracking-widest">{section.type}</div>
                         </div>
                      </div>
                      <div className="flex gap-1.5">
                         <button onClick={() => setEditingSection(section)} className="p-1.5 bg-sky-500/10 text-sky-500 rounded-lg hover:bg-sky-500 hover:text-white transition-all"><Edit className="w-3.5 h-3.5"/></button>
                         <button onClick={() => { if(confirm('মুছে ফেলবেন?')) updateSettings({ homeSections: settings.homeSections.filter(s => s.id !== section.id) }); }} className="p-1.5 bg-red-500/10 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all"><Trash2 className="w-3.5 h-3.5"/></button>
                      </div>
                   </div>
                 ))}
              </div>

              {editingSection && (
                 <div className="fixed inset-0 z-[500] bg-slate-950/98 flex items-center justify-center p-4 backdrop-blur-3xl animate-in zoom-in-95">
                    <div className="glass w-full max-w-xl rounded-[2rem] p-8 space-y-6 border-sky-500/20 shadow-2xl">
                       <div className="flex justify-between items-center border-b border-white/5 pb-4">
                          <h3 className="text-xl font-black gradient-text uppercase tracking-widest">সেকশন সেটিংস</h3>
                          <button onClick={() => setEditingSection(null)} className="p-2 glass rounded-full hover:bg-red-500/10 text-red-400 transition-all"><X className="w-5 h-5"/></button>
                       </div>
                       <div className="space-y-4">
                          <div className="space-y-1">
                             <label className="text-[10px] font-black uppercase text-slate-500 ml-1">টাইটেল</label>
                             <input className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs font-bold" value={editingSection.title || ''} onChange={e => setEditingSection({...editingSection, title: e.target.value})} />
                          </div>
                          <div className="space-y-1">
                             <label className="text-[10px] font-black uppercase text-slate-500 ml-1">সাব-টাইটেল</label>
                             <input className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs" value={editingSection.subtitle || ''} onChange={e => setEditingSection({...editingSection, subtitle: e.target.value})} />
                          </div>
                          <div className="space-y-1">
                             <label className="text-[10px] font-black uppercase text-slate-500 ml-1">ইমেজ (Background URL)</label>
                             <input className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-[10px] font-mono" value={editingSection.image || ''} onChange={e => setEditingSection({...editingSection, image: e.target.value})} />
                          </div>
                          <button onClick={() => {
                             updateSettings({ homeSections: settings.homeSections.map(s => s.id === editingSection.id ? editingSection : s) });
                             setEditingSection(null);
                             alert('হোম সেকশন আপডেট সফল!');
                          }} className="w-full gradient-bg py-3.5 rounded-xl font-black text-xs shadow-lg mt-4 transition-all">সেকশন সেভ করুন</button>
                       </div>
                    </div>
                 </div>
              )}
           </div>
        )}

        {/* 7. THEME & DESIGN */}
        {subTab === 'design' && (
           <div className="max-w-xl glass p-8 rounded-[2rem] border-white/10 shadow-xl space-y-6">
              <h2 className="text-xl font-black gradient-text">থিম ও ডিজাইন</h2>
              <div className="grid grid-cols-2 gap-5">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase ml-1 tracking-widest">প্রাইমারি কালার (শুরু)</label>
                    <div className="flex items-center gap-3">
                       <input type="color" className="w-12 h-12 bg-slate-950 border border-white/10 rounded-xl cursor-pointer p-1" value={designForm.primaryColorFrom} onChange={e => setDesignForm({...designForm, primaryColorFrom: e.target.value})} />
                       <span className="text-[10px] font-mono font-bold text-sky-400">{designForm.primaryColorFrom}</span>
                    </div>
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase ml-1 tracking-widest">প্রাইমারি কালার (শেষ)</label>
                    <div className="flex items-center gap-3">
                       <input type="color" className="w-12 h-12 bg-slate-950 border border-white/10 rounded-xl cursor-pointer p-1" value={designForm.primaryColorTo} onChange={e => setDesignForm({...designForm, primaryColorTo: e.target.value})} />
                       <span className="text-[10px] font-mono font-bold text-sky-400">{designForm.primaryColorTo}</span>
                    </div>
                 </div>
              </div>
              <div className="space-y-1">
                 <label className="text-[10px] font-black text-slate-500 uppercase ml-1 tracking-widest">লোগো URL</label>
                 <div className="flex gap-3 items-center">
                    <input className="flex-1 bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-[10px] font-mono" value={designForm.logoUrl} onChange={e => setDesignForm({...designForm, logoUrl: e.target.value})} />
                    {designForm.logoUrl && <img src={designForm.logoUrl} className="h-10 w-auto object-contain bg-white/5 rounded-lg p-1" />}
                 </div>
              </div>
              <button onClick={() => { updateSettings(designForm); alert('থিম কালার আপডেট করা হয়েছে!'); }} className="w-full gradient-bg py-3.5 rounded-xl font-black text-xs shadow-xl mt-4 transition-all">থিম সেভ করুন</button>
           </div>
        )}

        {/* 8. SEO SETTINGS */}
        {subTab === 'seo' && (
           <div className="max-w-xl glass p-8 rounded-[2rem] border-white/10 shadow-xl space-y-6">
              <h2 className="text-xl font-black gradient-text">SEO সেটিংস</h2>
              <div className="space-y-4">
                 <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-500 uppercase ml-1 tracking-widest">মেটা টাইটেল (Title Tag)</label>
                    <input className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs font-bold" value={seoForm.title} onChange={e => setSeoForm({...seoForm, title: e.target.value})} />
                 </div>
                 <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-500 uppercase ml-1 tracking-widest">মেটা ডেসক্রিপশন</label>
                    <textarea className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs h-24 font-medium leading-relaxed" value={seoForm.description} onChange={e => setSeoForm({...seoForm, description: e.target.value})} />
                 </div>
                 <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-500 uppercase ml-1 tracking-widest">সার্চ কি-ওয়ার্ডস (Keywords)</label>
                    <input className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs" value={seoForm.keywords} onChange={e => setSeoForm({...seoForm, keywords: e.target.value})} placeholder="digital products, themes, bangladesh..." />
                 </div>
                 <button onClick={() => { updateSettings({ seo: seoForm }); alert('SEO কনফিগারেশন সংরক্ষিত!'); }} className="w-full gradient-bg py-3.5 rounded-xl font-black text-xs shadow-xl mt-4 transition-all">SEO সেভ করুন</button>
              </div>
           </div>
        )}

        {/* 9. ABOUT PAGE */}
        {subTab === 'about' && (
           <div className="max-w-2xl glass p-8 rounded-[2rem] border-white/10 shadow-xl space-y-6">
              <h2 className="text-xl font-black gradient-text">সম্পর্কে পেজ সেটিংস</h2>
              <div className="space-y-4">
                 <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-500 uppercase ml-1 tracking-widest">শিরোনাম</label>
                    <input className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs font-bold" value={aboutForm.aboutTitle} onChange={e => setAboutForm({...aboutForm, aboutTitle: e.target.value})} />
                 </div>
                 <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-500 uppercase ml-1 tracking-widest">ফিচারড ইমেজ URL</label>
                    <input className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-[10px] font-mono" value={aboutForm.aboutImage} onChange={e => setAboutForm({...aboutForm, aboutImage: e.target.value})} />
                 </div>
                 <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-500 uppercase ml-1 tracking-widest">ডিটেইল কন্টেন্ট (HTML সমর্থিত)</label>
                    <textarea className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs h-40 font-medium leading-relaxed" value={aboutForm.aboutContent} onChange={e => setAboutForm({...aboutForm, aboutContent: e.target.value})} placeholder="আপনার কোম্পানি সম্পর্কে বিস্তারিত লিখুন..." />
                 </div>
                 <button onClick={() => { updateSettings(aboutForm); alert('সম্পর্কে পেজ আপডেট সফল!'); }} className="w-full gradient-bg py-3.5 rounded-xl font-black text-xs shadow-xl mt-4 transition-all">আপডেট করুন</button>
              </div>
           </div>
        )}

        {/* 10. PAYMENTS */}
        {subTab === 'payments' && (
           <div className="space-y-4">
              <h2 className="text-xl font-black gradient-text">পেমেন্ট গেটওয়ে কনফিগারেশন</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 {settings.paymentGateways.map(pg => (
                   <div key={pg.id} className="glass p-5 rounded-2xl border-white/5 flex flex-col gap-3 shadow-md hover:border-sky-500/20 transition-all">
                      <div className="flex justify-between items-center">
                         <img src={pg.logo} className="h-8 object-contain" />
                         <span className={`text-[8px] font-black px-2.5 py-1 rounded-full border ${pg.isActive ? 'bg-green-500/10 text-green-500 border-green-500/20' : 'bg-red-500/10 text-red-500 border-red-500/20'}`}>{pg.isActive ? 'সক্রিয়' : 'বন্ধ'}</span>
                      </div>
                      <div className="space-y-1">
                        <div className="font-black text-sm text-slate-200">{pg.name} অ্যাকাউন্ট নম্বর</div>
                        <input className="w-full bg-slate-900 border border-white/10 rounded-lg px-3 py-1.5 text-xs font-mono font-bold text-sky-400" value={pg.accountNumber} onChange={e => {
                          const npg = settings.paymentGateways.map(g => g.id === pg.id ? {...g, accountNumber: e.target.value} : g);
                          updateSettings({ paymentGateways: npg });
                        }} />
                      </div>
                      <button onClick={() => {
                        const npg = settings.paymentGateways.map(g => g.id === pg.id ? {...g, isActive: !g.isActive} : g);
                        updateSettings({ paymentGateways: npg });
                      }} className="mt-2 text-[10px] font-black text-slate-500 hover:text-white uppercase tracking-widest text-center border border-white/10 py-1.5 rounded-lg hover:bg-white/5 transition-all">অ্যাকটিভ / অফ করুন</button>
                   </div>
                 ))}
              </div>
           </div>
        )}

        {/* 11. SHIPPING */}
        {subTab === 'shipping' && (
           <div className="max-w-md space-y-4">
              <h2 className="text-xl font-black gradient-text">শিপিং ও ডেলিভারি কস্ট</h2>
              <div className="glass p-5 rounded-2xl border border-white/5 space-y-3 shadow-xl">
                 {settings.shippingAreas.map(area => (
                   <div key={area.id} className="flex justify-between items-center bg-white/5 p-3.5 rounded-xl border border-white/5 group">
                      <div>
                        <span className="text-xs font-black text-slate-300 block">{area.name}</span>
                        <input className="bg-transparent border-none text-[10px] font-black text-sky-400 p-0 focus:ring-0 mt-1" type="number" value={area.cost} onChange={e => {
                           const ns = settings.shippingAreas.map(a => a.id === area.id ? {...a, cost: Number(e.target.value)} : a);
                           updateSettings({ shippingAreas: ns });
                        }} />
                      </div>
                      <Truck className="w-4 h-4 text-slate-700 group-hover:text-sky-500 transition-all"/>
                   </div>
                 ))}
                 <button className="w-full border-2 border-dashed border-white/5 rounded-xl py-3.5 text-[10px] font-black text-slate-600 hover:border-sky-500/20 hover:text-sky-500 transition-all">+ নতুন শিপিং এরিয়া এড করুন</button>
              </div>
           </div>
        )}

        {/* 12. COURIER API */}
        {subTab === 'couriers' && (
           <div className="max-w-xl glass p-8 rounded-[2rem] border-white/10 shadow-xl space-y-6">
              <h2 className="text-xl font-black gradient-text">কুরিয়ার API কনফিগারেশন</h2>
              <div className="space-y-4">
                {settings.couriers.map(c => (
                  <div key={c.id} className="p-5 bg-white/5 rounded-2xl border border-white/5 space-y-3 hover:border-sky-500/20 transition-all">
                      <div className="flex justify-between items-center">
                         <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-xl ${c.name.includes('Steadfast') ? 'bg-sky-500/10 text-sky-400' : 'bg-amber-500/10 text-amber-500'}`}><Shield className="w-4 h-4"/></div>
                            <span className="font-black text-xs text-white">{c.name}</span>
                         </div>
                         <div className="flex items-center gap-2">
                            <span className={`text-[8px] font-black uppercase ${c.isActive ? 'text-green-500' : 'text-red-500'}`}>{c.isActive ? 'SENSITIVE' : 'OFFLINE'}</span>
                            <div className={`w-2 h-2 rounded-full ${c.isActive ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
                         </div>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[9px] font-black text-slate-500 uppercase ml-1">API Key</label>
                        <input type="password" placeholder="Enter API Key" className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2 text-[10px] font-mono text-sky-400" value={c.apiKey} onChange={e => {
                          const ncs = settings.couriers.map(co => co.id === c.id ? {...co, apiKey: e.target.value} : co);
                          updateSettings({ couriers: ncs });
                        }} />
                      </div>
                      <button className="w-full text-[9px] font-black text-slate-600 hover:text-white uppercase tracking-widest text-center border border-white/5 py-2 rounded-lg transition-all" onClick={() => {
                        const ncs = settings.couriers.map(co => co.id === c.id ? {...co, isActive: !co.isActive} : co);
                        updateSettings({ couriers: ncs });
                      }}>{c.isActive ? 'ডি-অ্যাক্টিভেট করুন' : 'অ্যাক্টিভেট করুন'}</button>
                  </div>
                ))}
              </div>
           </div>
        )}

        {/* 13. ADMIN PROFILE */}
        {subTab === 'account' && (
           <div className="max-w-md glass p-10 rounded-[2.5rem] border-white/10 shadow-2xl text-center space-y-6">
              <h2 className="text-xl font-black gradient-text uppercase tracking-widest">অ্যাডমিন প্রোফাইল</h2>
              <div className="relative w-28 h-28 mx-auto mb-4 group">
                 <img src={user?.avatar} className="w-full h-full rounded-full border-4 border-sky-500/20 object-cover shadow-2xl transition-all group-hover:scale-105" alt="Admin" />
                 <label className="absolute bottom-0 right-0 p-2.5 bg-sky-500 rounded-full text-white shadow-xl cursor-pointer hover:scale-110 active:scale-95 transition-all"><ImageIcon className="w-4 h-4"/><input type="file" className="hidden" /></label>
              </div>
              <div className="space-y-4 text-left">
                 <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-slate-500 ml-1">অ্যাডমিন নাম</label>
                    <input className="w-full bg-slate-900 border border-white/10 rounded-xl px-5 py-3 text-xs font-bold text-white focus:border-sky-500 transition-all outline-none" value={user?.name} onChange={e => updateAdminProfile({ name: e.target.value })} />
                 </div>
                 <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-slate-500 ml-1">অ্যাডমিন ইমেইল (Login ID)</label>
                    <input className="w-full bg-slate-900 border border-white/10 rounded-xl px-5 py-3 text-xs font-bold text-slate-400" value={user?.email} readOnly />
                 </div>
                 <div className="space-y-1 pt-2">
                    <label className="text-[10px] font-black uppercase text-slate-500 ml-1">পাসওয়ার্ড পরিবর্তন করুন</label>
                    <input type="password" placeholder="নতুন পাসওয়ার্ড দিন" className="w-full bg-slate-900 border border-white/10 rounded-xl px-5 py-3 text-xs font-mono" />
                 </div>
                 <button onClick={() => alert('অ্যাডমিন প্রোফাইল আপডেট হয়েছে!')} className="w-full gradient-bg py-4 rounded-xl font-black text-xs shadow-xl shadow-sky-500/20 mt-4 transition-all active:scale-95">প্রোফাইল সেভ করুন</button>
              </div>
           </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
